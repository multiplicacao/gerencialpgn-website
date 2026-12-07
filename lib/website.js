const pool = require('../db');

// Registro do site na tabela `websites` do Big CRM (conta CRM_CONTA, padrão 10).
// Título, descrição e domínio vêm de lá, então mudar no painel reflete aqui em até 5 minutos.
// Com WEBSITE_ID definido usa esse registro; sem ele, o primeiro website ativo da conta.
const PADRAO = {
  id: null,
  nome: 'Gerencial PGN',
  titulo: 'Gerencial PGN',
  descricao: 'Cursos, consultoria e mentoria em planejamento e controle de obras e projetos, com foco no Oracle Primavera P6.',
  url: 'https://www.gerencialpgn.com.br',
};

const CACHE_MS = 5 * 60 * 1000;
let cache = null;
let expira = 0;

async function carregarWebsite(conta, id) {
  if (cache && Date.now() < expira) return cache;
  try {
    const [rows] = id
      ? await pool.query('SELECT id, nome, titulo, descricao, url_dominio FROM websites WHERE id = ? AND conta = ? LIMIT 1', [id, conta])
      : await pool.query('SELECT id, nome, titulo, descricao, url_dominio FROM websites WHERE conta = ? ORDER BY status DESC, id ASC LIMIT 1', [conta]);
    const w = rows[0] || {};
    cache = {
      id: w.id ? Number(w.id) : id,
      nome: PADRAO.nome,
      titulo: (w.titulo || '').trim() || PADRAO.titulo,
      descricao: (w.descricao || '').trim() || PADRAO.descricao,
      url: ((w.url_dominio || '').trim() || PADRAO.url).replace(/\/$/, ''),
    };
    if (cache.url && !/^https?:\/\//.test(cache.url)) cache.url = `https://${cache.url}`;
  } catch (err) {
    console.error('Erro ao carregar website do Big CRM:', err.message);
    // Sem banco, segue com o último valor bom (ou o padrão) e tenta de novo em 30 s.
    cache = cache || { ...PADRAO, id };
    expira = Date.now() + 30000;
    return cache;
  }
  expira = Date.now() + CACHE_MS;
  return cache;
}

// Disponibiliza `site` em todas as views.
function middlewareWebsite(req, res, next) {
  carregarWebsite(req.app.locals.conta, req.app.locals.websiteId)
    .then((site) => {
      res.locals.site = site;
      next();
    })
    .catch(next);
}

module.exports = { PADRAO, carregarWebsite, middlewareWebsite };
