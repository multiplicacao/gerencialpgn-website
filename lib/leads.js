const pool = require('../db');
const { CURSOS } = require('./conteudo/cursos');
const { MATERIAIS } = require('./conteudo/materiais');

// Formulários do site (contato, inscrição em curso, consultoria, mentoria, materiais e newsletter).
// Todo envio vira lead na conta do site no Big CRM (CRM_CONTA, padrão 10): reaproveita o lead pelo
// e-mail ou cria um novo, registra o pedido no histórico e, se LEAD_FUNIL e LEAD_ETAPA estiverem
// definidos, abre um negócio nesse funil. Tudo em uma transação.

// ---------------------------------------------------------------------------------------------
// Interesses aceitos (o servidor só aceita valores desta lista)
// ---------------------------------------------------------------------------------------------

const INTERESSES = [
  ...CURSOS.map((c) => ({ valor: `curso:${c.slug}`, rotulo: `Curso: ${c.titulo}`, grupo: 'Cursos' })),
  { valor: 'consultoria', rotulo: 'Consultoria em planejamento', grupo: 'Serviços' },
  { valor: 'mentoria', rotulo: 'Mentoria individual ou em grupo', grupo: 'Serviços' },
  { valor: 'in-company', rotulo: 'Treinamento in company', grupo: 'Serviços' },
  ...MATERIAIS.map((m) => ({ valor: `material:${m.slug}`, rotulo: `Material: ${m.titulo}`, grupo: 'Materiais' })),
  { valor: 'contato', rotulo: 'Outro assunto', grupo: 'Outros' },
];
const POR_VALOR = new Map(INTERESSES.map((i) => [i.valor, i]));

const PERFIS = ['Engenheiro(a)', 'Planejador(a)', 'Gestor(a) de obras ou projetos', 'Diretor(a) ou sócio(a)', 'Técnico(a) ou estudante', 'Outro'];

function rotuloInteresse(valor) {
  if (valor === 'newsletter') return 'Newsletter do blog';
  return (POR_VALOR.get(valor) || {}).rotulo || 'Contato pelo site';
}

// ---------------------------------------------------------------------------------------------
// Datas no horário de Brasília (o banco guarda datas sem fuso, no horário de Brasília)
// ---------------------------------------------------------------------------------------------

function agoraBrasilia() {
  return new Date().toLocaleString('sv-SE', { timeZone: 'America/Sao_Paulo' });
}

// ---------------------------------------------------------------------------------------------
// Validação
// ---------------------------------------------------------------------------------------------

// String aparada, sem caracteres de controle, truncada (sem deixar meio par surrogate no fim).
function texto(valor, max) {
  if (Array.isArray(valor)) valor = valor[0];
  if (typeof valor !== 'string') return '';
  return valor.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max).replace(/[\uD800-\uDBFF]$/, '');
}

const emailValido = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

function utms(b) {
  return {
    utm_source: texto(b.utm_source, 255),
    utm_medium: texto(b.utm_medium, 255),
    utm_campaign: texto(b.utm_campaign, 255),
    utm_content: texto(b.utm_content, 255),
  };
}

// Formulário completo (contato / inscrição / consultoria / mentoria / material).
function validarContato(corpo) {
  const b = corpo && typeof corpo === 'object' ? corpo : {};
  const interesse = texto(b.interesse, 80);
  const v = {
    nome: texto(b.nome, 120),
    email: texto(b.email, 160).toLowerCase(),
    whatsapp: texto(b.whatsapp, 30),
    empresa: texto(b.empresa, 160),
    perfil: PERFIS.includes(texto(b.perfil, 60)) ? texto(b.perfil, 60) : '',
    interesse: POR_VALOR.has(interesse) ? interesse : 'contato',
    mensagem: texto(b.mensagem, 2000),
    origem: texto(b.origem, 200).startsWith('/') ? texto(b.origem, 200) : '',
    consentimento: b.consentimento === 'sim',
    ...utms(b),
  };

  const erros = {};
  if (v.nome.length < 3) erros.nome = 'Informe seu nome completo.';
  if (!emailValido(v.email)) erros.email = 'Informe um e-mail válido.';
  const digitos = v.whatsapp.replace(/\D/g, '');
  if (digitos.length < 10 || digitos.length > 13) erros.whatsapp = 'Informe um WhatsApp com DDD.';
  if (!v.consentimento) erros.consentimento = 'Precisamos da sua autorização para entrar em contato.';
  return { valores: v, erros };
}

// Newsletter: só e-mail (e nome opcional).
function validarNewsletter(corpo) {
  const b = corpo && typeof corpo === 'object' ? corpo : {};
  const v = {
    nome: texto(b.nome, 120),
    email: texto(b.email, 160).toLowerCase(),
    whatsapp: '',
    empresa: '',
    perfil: '',
    interesse: 'newsletter',
    mensagem: '',
    origem: texto(b.origem, 200).startsWith('/') ? texto(b.origem, 200) : '',
    consentimento: true,
    ...utms(b),
  };
  const erros = {};
  if (!emailValido(v.email)) erros.email = 'Informe um e-mail válido.';
  return { valores: v, erros };
}

// ---------------------------------------------------------------------------------------------
// Gravação no Big CRM
// ---------------------------------------------------------------------------------------------

function resumoDoPedido(v) {
  return [
    `${rotuloInteresse(v.interesse)} – pedido pelo site Gerencial PGN`,
    '',
    v.nome ? `Nome: ${v.nome}` : null,
    `E-mail: ${v.email}`,
    v.whatsapp ? `WhatsApp: ${v.whatsapp}` : null,
    v.empresa ? `Empresa: ${v.empresa}` : null,
    v.perfil ? `Perfil: ${v.perfil}` : null,
    v.origem ? `Página: ${v.origem}` : null,
    v.mensagem ? '' : null,
    v.mensagem ? 'Mensagem:' : null,
    v.mensagem || null,
  ].filter((linha) => linha !== null).join('\n');
}

/**
 * Cria (ou reaproveita, pelo e-mail) o lead da conta e registra o pedido no histórico.
 * Com funil e etapa, abre também um negócio. Tudo numa transação.
 */
async function salvarLead(v, { conta, funil, etapa, origem }) {
  const agora = agoraBrasilia();
  const resumo = resumoDoPedido(v);
  const rotulo = rotuloInteresse(v.interesse);
  const pagina = v.origem || '/contato';
  const nome = v.nome || v.email.split('@')[0];

  const con = await pool.getConnection();
  try {
    await con.beginTransaction();

    const [existentes] = await con.query(
      'SELECT id FROM crm_leads WHERE conta = ? AND email = ? ORDER BY id DESC LIMIT 1',
      [conta, v.email]
    );
    let leadId = existentes[0] && existentes[0].id;

    if (leadId) {
      await con.query('INSERT INTO crm_leads_historico SET ?', [{
        lead: leadId, conta, tipo: 1, titulo: `Novo pedido – ${rotulo}`, descricao: resumo, data_cadastro: agora,
      }]);
    } else {
      const [r] = await con.query('INSERT INTO crm_leads SET ?', [{
        conta,
        data_cadastro: agora,
        nome,
        email: v.email,
        celular: v.whatsapp || null,
        cargo: v.perfil || null,
        empresa_nome: v.empresa || null,
        origem_sitesourcename: v.utm_source || origem,
        origem_placement: pagina,
        origem_campaignname: v.utm_campaign || null,
        origem_ad: v.utm_content || null,
        observacao: resumo,
      }]);
      leadId = r.insertId;
      await con.query('INSERT INTO crm_leads_historico SET ?', [{
        lead: leadId, conta, tipo: 0, titulo: 'Lead criado',
        descricao: `Lead cadastrado pelo formulário do site (${rotulo}, ${pagina})`, data_cadastro: agora,
      }]);
    }

    let negocioId = null;
    if (funil && etapa && v.interesse !== 'newsletter') {
      const [neg] = await con.query('INSERT INTO crm_negocios SET ?', [{
        lead: leadId,
        conta,
        cada_cadastro: agora,
        email: v.email,
        telefone: v.whatsapp || null,
        funil,
        funil_etapa: etapa,
        status: 0,
        titulo: `${rotulo} – ${v.empresa || nome}`,
        obsevacao: resumo,
        origem_sitesourcename: v.utm_source || origem,
        origem_placement: pagina,
        origem_campaignname: v.utm_campaign || null,
        origem_ad: v.utm_content || null,
      }]);
      negocioId = neg.insertId;
    }

    await con.commit();
    return { lead: leadId, negocio: negocioId };
  } catch (err) {
    await con.rollback().catch(() => {});
    throw err;
  } finally {
    con.release();
  }
}

module.exports = { INTERESSES, PERFIS, rotuloInteresse, validarContato, validarNewsletter, salvarLead };
