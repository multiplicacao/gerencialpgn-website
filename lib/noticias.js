const crypto = require('crypto');
const sanitizeHtml = require('sanitize-html');
const pool = require('../db');
const { urlMidia } = require('./midia');

// Blog: notícias cadastradas no painel do Big CRM (menu Notícias), tabela ferramenta_noticias.
// `filtro` = app.locals.blog → { conta, website, soPublicadas }:
//   conta        conta dona das notícias (BLOG_CONTA, padrão 10)
//   website      só as notícias desse website da conta (BLOG_WEBSITE, padrão 6) (ferramenta_noticias.website)
//   soPublicadas opcional: só as com "Publicar no Blog" marcado (ferramenta_noticias.publicar_blog = 1)
// O texto (`noticia`) vem do editor rico do painel como HTML já sanitizado; é sanitizado de novo aqui
// com a mesma lista de tags do painel (config/conteudo-rico.js). Notícias antigas em texto puro
// são convertidas em parágrafos, intertítulos e listas por heurística.

const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto',
  'setembro', 'outubro', 'novembro', 'dezembro'];

const COLUNAS_LISTA = 'n.id, n.titulo, n.subtitulo, n.foto, n.data_cadastro, n.categoria, c.nome AS categoria_nome, LEFT(n.noticia, 900) AS inicio, CHAR_LENGTH(n.noticia) AS tamanho';
const FROM = 'FROM ferramenta_noticias n LEFT JOIN ferramenta_noticias_categorias c ON c.id = n.categoria';

// Mesmas regras do painel (bigcrm-painel/config/conteudo-rico.js).
const TAGS_HTML = /<\/?(p|div|br|strong|b|em|i|u|s|h[1-6]|ul|ol|li|blockquote|span|hr)\b[^>]*>/i;
const OPCOES_SANITIZE = {
  allowedTags: ['p', 'div', 'br', 'strong', 'b', 'em', 'i', 'u', 's', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'blockquote', 'span', 'hr'],
  allowedAttributes: { '*': ['style'] },
  allowedStyles: { '*': { 'text-align': [/^(left|right|center|justify)$/] } },
  transformTags: { h1: 'h2', b: 'strong', i: 'em' },
};

function slugify(texto) {
  return String(texto || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/, '') || 'artigo';
}

// "2026-11-17 19:37:06" (dateStrings) → partes, sem passar por Date/fuso.
function partesData(valor) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(valor || ''));
  return m ? { ano: +m[1], mes: +m[2], dia: +m[3], iso: `${m[1]}-${m[2]}-${m[3]}` } : null;
}

function dataExtenso(valor) {
  const p = partesData(valor);
  return p ? `${p.dia} de ${MESES[p.mes - 1]} de ${p.ano}` : '';
}

function dataCurta(valor) {
  const p = partesData(valor);
  return p ? `${String(p.dia).padStart(2, '0')} ${MESES[p.mes - 1].slice(0, 3)} ${p.ano}` : '';
}

// Texto visível (sem tags) de um conteúdo que pode ser HTML.
function textoPuro(conteudo) {
  const s = String(conteudo || '');
  if (!TAGS_HTML.test(s)) return s;
  return sanitizeHtml(s.replace(/<\/(p|div|h[1-6]|li|blockquote)>/gi, ' </$1>').replace(/<br\s*\/?>/gi, ' '), { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function resumo(texto, max = 170) {
  const t = textoPuro(texto).replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  return t.slice(0, max).replace(/\s+\S*$/, '') + '…';
}

// ~200 palavras por minuto, ~6 caracteres por palavra (HTML conta um pouco a mais; desconta 15%).
function minutosLeitura(caracteres, html) {
  const efetivo = (Number(caracteres) || 0) * (html ? 0.85 : 1);
  return Math.max(1, Math.round(efetivo / 6 / 200));
}

function escapar(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Texto já escapado → links clicáveis para URLs http(s).
function linkificar(html) {
  return html.replace(/\bhttps?:\/\/[^\s<]+[^\s<.,;:!?)\]'"]/g, (url) =>
    `<a href="${url}" target="_blank" rel="noopener noreferrer nofollow">${url}</a>`);
}

// Texto puro antigo (textarea): parágrafos separados por linha em branco.
//  - linha curta sem pontuação final → intertítulo
//  - linhas iniciadas por "-", "•" ou "*" → lista
function htmlDeTextoPuro(texto) {
  const linhas = String(texto || '').replace(/\r\n?/g, '\n').split('\n');
  const blocos = [];
  let paragrafo = [];
  let lista = null;

  const fecharParagrafo = () => {
    if (paragrafo.length) blocos.push({ tipo: 'p', html: paragrafo.map((l) => linkificar(escapar(l))).join('<br>') });
    paragrafo = [];
  };
  const fecharLista = () => {
    if (lista) blocos.push({ tipo: 'ul', html: lista.map((l) => `<li>${linkificar(escapar(l))}</li>`).join('') });
    lista = null;
  };

  for (const bruta of linhas) {
    const linha = bruta.trim();
    if (!linha) {
      fecharParagrafo();
      fecharLista();
      continue;
    }
    const item = /^[-•*]\s+(.+)/.exec(linha);
    if (item) {
      fecharParagrafo();
      (lista = lista || []).push(item[1]);
      continue;
    }
    fecharLista();
    const ehTitulo = !paragrafo.length && linha.length <= 90 && !/[.,;:!?…]$/.test(linha) && linha.split(/\s+/).length <= 14;
    if (ehTitulo) {
      blocos.push({ tipo: 'h2', html: escapar(linha) });
      continue;
    }
    paragrafo.push(linha);
  }
  fecharParagrafo();
  fecharLista();

  // Um "título" isolado no fim ou seguido de outro título provavelmente era só uma frase curta.
  return blocos
    .map((b, i) => (b.tipo === 'h2' && (!blocos[i + 1] || blocos[i + 1].tipo === 'h2') ? { ...b, tipo: 'p' } : b))
    .map((b) => `<${b.tipo}>${b.html}</${b.tipo}>`)
    .join('\n');
}

// HTML seguro do corpo do artigo + índice (intertítulos h2 com âncora) para a lateral.
function conteudoArtigo(conteudo) {
  const bruto = String(conteudo || '');
  let html = TAGS_HTML.test(bruto) ? sanitizeHtml(bruto, OPCOES_SANITIZE) : htmlDeTextoPuro(bruto);
  // Parágrafos vazios do editor (<p><br></p>, <p>&nbsp;</p>) só abrem buracos no layout.
  html = html.replace(/<p>(\s|&nbsp;|<br\s*\/?>)*<\/p>/gi, '');

  const indice = [];
  const usados = new Set();
  html = html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (m, attrs, interno) => {
    const texto = textoPuro(interno).replace(/\s+/g, ' ').trim();
    if (!texto) return m;
    let id = slugify(texto);
    while (usados.has(id)) id += '-2';
    usados.add(id);
    indice.push({ id, texto });
    return `<h2${attrs} id="${id}">${interno}</h2>`;
  });
  return { html, indice };
}

function apresentar(row) {
  const id = Number(row.id);
  const slug = slugify(row.titulo);
  const html = TAGS_HTML.test(String(row.inicio || row.noticia || ''));
  return {
    id,
    titulo: row.titulo || 'Sem título',
    subtitulo: (row.subtitulo || '').trim(),
    foto: (row.foto || '').trim() ? urlMidia(row.foto.trim()) : null,
    categoria: row.categoria ? { id: Number(row.categoria), nome: row.categoria_nome || '' } : null,
    url: `/blog/${id}-${slug}`,
    slug,
    data: row.data_cadastro,
    dataIso: (partesData(row.data_cadastro) || {}).iso || '',
    dataExtenso: dataExtenso(row.data_cadastro),
    dataCurta: dataCurta(row.data_cadastro),
    resumo: resumo((row.subtitulo || '').trim() || row.inicio || row.noticia),
    leitura: minutosLeitura(row.tamanho ?? (row.noticia || '').length, html),
  };
}

// WHERE comum: conta + filtros opcionais do blog.
function filtroBase(filtro) {
  let sql = 'n.conta = ?';
  const params = [filtro.conta];
  if (filtro.website) {
    sql += ' AND n.website = ?';
    params.push(filtro.website);
  }
  if (filtro.soPublicadas) sql += ' AND n.publicar_blog = 1';
  return { sql, params };
}

function filtroBusca(busca) {
  if (!busca) return { sql: '', params: [] };
  const termo = `%${busca.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
  return { sql: ' AND (n.titulo LIKE ? OR n.subtitulo LIKE ? OR n.noticia LIKE ?)', params: [termo, termo, termo] };
}

async function listarNoticias(filtro, { busca = '', categoria = null, limite = 9, deslocamento = 0 } = {}) {
  const base = filtroBase(filtro);
  const b = filtroBusca(busca);
  let sql = base.sql + b.sql;
  const params = [...base.params, ...b.params];
  if (categoria) {
    sql += ' AND n.categoria = ?';
    params.push(categoria);
  }
  const [[rows], [[{ total }]]] = await Promise.all([
    pool.query(`SELECT ${COLUNAS_LISTA} ${FROM} WHERE ${sql} ORDER BY n.data_cadastro DESC, n.id DESC LIMIT ? OFFSET ?`, [...params, limite, deslocamento]),
    pool.query(`SELECT COUNT(*) AS total FROM ferramenta_noticias n WHERE ${sql}`, params),
  ]);
  return { noticias: rows.map(apresentar), total: Number(total) };
}

// Categorias da conta que têm ao menos uma notícia visível no blog (chips de filtro).
async function listarCategorias(filtro) {
  const base = filtroBase(filtro);
  const [rows] = await pool.query(
    `SELECT c.id, c.nome, COUNT(*) AS total, MAX(n.data_cadastro) AS ultima ${FROM} WHERE ${base.sql} AND c.id IS NOT NULL GROUP BY c.id, c.nome ORDER BY c.nome ASC`,
    base.params
  );
  return rows.map((r) => ({ id: Number(r.id), nome: r.nome, slug: `${r.id}-${slugify(r.nome)}`, total: Number(r.total), ultimaIso: (partesData(r.ultima) || {}).iso || null }));
}

async function buscarNoticia(filtro, id) {
  const base = filtroBase(filtro);
  const [rows] = await pool.query(
    `SELECT n.*, c.nome AS categoria_nome ${FROM} WHERE n.id = ? AND ${base.sql} LIMIT 1`,
    [id, ...base.params]
  );
  if (!rows.length) return null;
  const row = rows[0];
  const { html, indice } = conteudoArtigo(row.noticia);
  return { ...apresentar(row), html, indice, leitura: minutosLeitura((row.noticia || '').length, TAGS_HTML.test(row.noticia || '')) };
}

// Artigo anterior/próximo na ordem cronológica + relacionados (mesma categoria primeiro).
async function vizinhasERelacionadas(filtro, noticia) {
  const base = filtroBase(filtro);
  const cat = noticia.categoria ? noticia.categoria.id : 0;
  const [[anteriores], [proximas], [relacionadas]] = await Promise.all([
    pool.query(
      `SELECT ${COLUNAS_LISTA} ${FROM} WHERE ${base.sql} AND (n.data_cadastro < ? OR (n.data_cadastro = ? AND n.id < ?)) ORDER BY n.data_cadastro DESC, n.id DESC LIMIT 1`,
      [...base.params, noticia.data, noticia.data, noticia.id]
    ),
    pool.query(
      `SELECT ${COLUNAS_LISTA} ${FROM} WHERE ${base.sql} AND (n.data_cadastro > ? OR (n.data_cadastro = ? AND n.id > ?)) ORDER BY n.data_cadastro ASC, n.id ASC LIMIT 1`,
      [...base.params, noticia.data, noticia.data, noticia.id]
    ),
    pool.query(
      `SELECT ${COLUNAS_LISTA} ${FROM} WHERE ${base.sql} AND n.id <> ? ORDER BY (n.categoria <=> ?) DESC, n.data_cadastro DESC, n.id DESC LIMIT 3`,
      [...base.params, noticia.id, cat]
    ),
  ]);
  return {
    anterior: anteriores[0] ? apresentar(anteriores[0]) : null,
    proxima: proximas[0] ? apresentar(proximas[0]) : null,
    relacionadas: relacionadas.map(apresentar),
  };
}

// Últimas N para a home. Sem banco, devolve lista vazia (a home não pode cair por causa do blog).
async function ultimasNoticias(filtro, n = 3) {
  try {
    return (await listarNoticias(filtro, { limite: n })).noticias;
  } catch (err) {
    console.error('Erro ao buscar últimas notícias:', err.message);
    return [];
  }
}

async function todasParaSitemap(filtro) {
  const base = filtroBase(filtro);
  const [rows] = await pool.query(
    `SELECT n.id, n.titulo, n.subtitulo, n.data_cadastro, LEFT(n.noticia, 900) AS inicio ${FROM} WHERE ${base.sql} ORDER BY n.data_cadastro DESC, n.id DESC`,
    base.params
  );
  return rows.map(apresentar);
}

// Hash (MD5) do conteúdo de cada notícia: título, subtítulo, texto, foto e categoria. Calculado aqui, não
// no SQL (o servidor do Big CRM não oferece MD5()). A tabela não tem data de alteração; lib/sitemap-datas.js
// compara esses hashes para saber o que foi editado.
async function hashesParaSitemap(filtro) {
  const base = filtroBase(filtro);
  const [rows] = await pool.query(
    `SELECT n.id, n.data_cadastro, n.titulo, n.subtitulo, n.noticia, n.foto, n.categoria FROM ferramenta_noticias n WHERE ${base.sql}`,
    base.params
  );
  return rows.map((r) => ({
    id: Number(r.id),
    hash: crypto.createHash('md5').update([r.titulo, r.subtitulo, r.noticia, r.foto, r.categoria].map((v) => String(v ?? '')).join('\u0001')).digest('hex'),
    dataIso: (partesData(r.data_cadastro) || {}).iso || null,
  }));
}

module.exports = {
  listarNoticias, listarCategorias, buscarNoticia, vizinhasERelacionadas, ultimasNoticias, todasParaSitemap, hashesParaSitemap,
  slugify, conteudoArtigo, textoPuro,
};
