const net = require('net');
const express = require('express');
const leads = require('../lib/leads');
const { FAQ } = require('../lib/conteudo/site');

const router = express.Router();

// /contato (GET/POST) e /newsletter (POST): todos os formulários do site gravam lead na conta do
// site (CRM_CONTA, padrão 10). Os formulários embutidos nas páginas enviam via fetch e recebem JSON
// (Accept: application/json); sem JavaScript, o POST normal cai aqui e redireciona/renderiza.

const FUNIL = Number(process.env.LEAD_FUNIL) || null;
const ETAPA = Number(process.env.LEAD_ETAPA) || null;

const lerFormulario = express.urlencoded({ extended: false, limit: '20kb', parameterLimit: 40 });

// No máximo 8 envios por IP a cada hora (memória; zera ao reiniciar).
const LIMITE_POR_HORA = 8;
const envios = new Map();
setInterval(() => {
  const agora = Date.now();
  for (const [ip, j] of envios) if (agora - j.inicio >= 3600000) envios.delete(ip);
}, 600000).unref();

function excedeuLimite(ip) {
  if (!ip) return false;
  const agora = Date.now();
  const j = envios.get(ip);
  if (!j || agora - j.inicio >= 3600000) {
    envios.set(ip, { inicio: agora, n: 1 });
    return false;
  }
  j.n += 1;
  return j.n > LIMITE_POR_HORA;
}

function ipReal(req) {
  for (const c of [req.get('cf-connecting-ip'), (req.get('x-forwarded-for') || '').split(',')[0], req.socket.remoteAddress]) {
    const ip = (c || '').trim().replace(/^::ffff:(?=\d+\.)/, '');
    if (net.isIP(ip)) return ip;
  }
  return null;
}

const querJson = (req) => (req.get('accept') || '').includes('application/json');

function renderizarContato(res, extra = {}) {
  res.render('paginas/contato', {
    pagina: 'contato',
    titulo: 'Fale conosco',
    descricao: 'Fale com um especialista da Gerencial PGN sobre cursos, consultoria, mentoria e treinamentos in company em planejamento e Primavera P6.',
    canonical: '/contato',
    interesses: leads.INTERESSES,
    perfis: leads.PERFIS,
    faq: FAQ,
    valores: {},
    erros: {},
    erroGeral: null,
    ...extra,
  });
}

// Fluxo comum dos dois formulários.
async function processar(req, res, validar, { paginaErro }) {
  const json = querJson(req);
  // Campo-isca invisível: robôs costumam preencher. Finge sucesso sem gravar.
  if (req.body && req.body.site) return json ? res.json({ ok: true }) : res.redirect(303, '/contato/obrigado');

  const { valores, erros } = validar(req.body);
  if (Object.keys(erros).length) {
    if (json) return res.status(422).json({ ok: false, erros });
    return paginaErro(res.status(422), { valores, erros });
  }

  if (excedeuLimite(ipReal(req))) {
    const msg = 'Recebemos muitos envios deste endereço. Tente novamente mais tarde.';
    if (json) return res.status(429).json({ ok: false, erro: msg });
    return paginaErro(res.status(429), { valores, erroGeral: msg });
  }

  try {
    await leads.salvarLead(valores, { conta: req.app.locals.conta, funil: FUNIL, etapa: ETAPA, origem: res.locals.site.titulo });
  } catch (err) {
    console.error(`Erro ao gravar lead (${valores.interesse}):`, err.message);
    const msg = 'Não conseguimos registrar seu envio agora. Tente de novo em alguns minutos.';
    if (json) return res.status(503).json({ ok: false, erro: msg });
    return paginaErro(res.status(503), { valores, erroGeral: msg });
  }

  const primeiroNome = (valores.nome || '').split(/\s+/)[0];
  if (json) return res.json({ ok: true, nome: primeiroNome });
  res.redirect(303, `/contato/obrigado?nome=${encodeURIComponent(primeiroNome)}&assunto=${encodeURIComponent(valores.interesse)}`);
}

router.get('/contato', (req, res) => {
  const interesse = typeof req.query.interesse === 'string' ? req.query.interesse : '';
  const utm = Object.fromEntries(['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']
    .map((k) => [k, typeof req.query[k] === 'string' ? req.query[k].slice(0, 255) : '']));
  renderizarContato(res, { valores: { interesse, ...utm } });
});

router.post('/contato', lerFormulario, (req, res, next) => {
  processar(req, res, leads.validarContato, { paginaErro: renderizarContato }).catch(next);
});

router.post('/newsletter', lerFormulario, (req, res, next) => {
  processar(req, res, leads.validarNewsletter, {
    paginaErro: (r, extra) => renderizarContato(r, { ...extra, valores: { ...extra.valores, interesse: 'contato' } }),
  }).catch(next);
});

router.get('/contato/obrigado', (req, res) => {
  const limpo = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
  res.render('paginas/obrigado', {
    pagina: 'contato',
    titulo: 'Recebemos sua mensagem',
    canonical: '/contato',
    noindex: true,
    nome: limpo(req.query.nome, 40),
    assunto: leads.rotuloInteresse(limpo(req.query.assunto, 80)),
  });
});

module.exports = router;
