const { CURSOS } = require('./conteudo/cursos');
const { NICHOS } = require('./conteudo/nichos');
const { todasParaSitemap, listarCategorias } = require('./noticias');
const datas = require('./sitemap-datas');

// Sitemaps montados a cada requisição, sem lista manual de páginas:
//  - Páginas fixas: descobertas nas rotas GET do Express (sem parâmetros). Uma rota nova
//    (router.get('/nova-pagina')) entra no sitemap sozinha; para ficar de fora, ponha em EXCLUIDAS.
//  - Páginas com parâmetro (/cursos/:slug, /blog/:idSlug): cada uma precisa de uma fonte em FONTES,
//    que lista as URLs reais. Rota com parâmetro sem fonte e fora de IGNORADAS gera aviso no console.
//  - Artigos do blog: lidos do banco (ferramenta_noticias) a cada acesso, então um artigo novo no
//    painel aparece no sitemap na hora (respeitado o Cache-Control da resposta).
//  - lastmod: data da última alteração detectada por hash do conteúdo (lib/sitemap-datas.js), para
//    páginas, cursos e artigos editados. Home, /blog e /mapa-do-site também seguem o artigo mais recente.

// Rotas GET sem parâmetro que não são páginas indexáveis.
const EXCLUIDAS = new Set(['/robots.txt', '/feed.xml', '/contato/obrigado']);
const EXCLUIR_PREFIXOS = ['/api/', '/midia/', '/sitemap'];

// Rotas com parâmetro que não geram páginas próprias (redirecionamentos, arquivos).
const IGNORADAS = new Set(['/artigo/:idSlug', '/midia/*']);

// Título exibido no mapa do site HTML. Rota sem título aqui usa o caminho ("/nova-pagina" → "Nova pagina").
const TITULOS = {
  '/': 'Início',
  '/cursos': 'Cursos',
  '/consultoria': 'Consultoria',
  '/mentoria': 'Mentoria',
  '/in-company': 'Treinamento in company',
  '/quem-somos': 'Quem somos',
  '/materiais': 'Materiais gratuitos',
  '/blog': 'Blog',
  '/contato': 'Contato',
  '/mapa-do-site': 'Mapa do site',
};

// Fontes das rotas com parâmetro. `listar(app)` → [{ url, titulo, lastmod?, imagem? }].
// O blog tem sitemap próprio (sitemap-blog.xml); as demais fontes entram no sitemap de páginas.
const FONTES = {
  '/cursos/:slug': {
    sitemap: 'paginas',
    listar: async () => CURSOS.map((c) => ({
      url: `/cursos/${c.slug}`, titulo: `${c.titulo} ${c.subtitulo}`.trim(), lastmod: datas.dataPagina(`/cursos/${c.slug}`),
    })),
  },
  '/nichos/:slug': {
    sitemap: 'paginas',
    listar: async () => NICHOS.map((n) => ({
      url: `/nichos/${n.slug}`, titulo: n.titulo, lastmod: datas.dataPagina(`/nichos/${n.slug}`),
    })),
  },
  '/blog/:idSlug': {
    sitemap: 'blog',
    listar: async (app) => (await todasParaSitemap(app.locals.blog)).map((n) => ({
      url: n.url, titulo: n.titulo, lastmod: datas.maior(datas.dataArtigo(n.id), n.dataIso), publicado: n.dataIso, imagem: n.foto,
    })),
  },
};

const tituloDoCaminho = (p) => {
  const s = decodeURIComponent(p.split('/').filter(Boolean).pop() || '').replace(/-/g, ' ');
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : p;
};

// Percorre as rotas registradas (app + routers montados na raiz). Feito uma vez: as rotas não mudam
// com o servidor rodando.
const peso = (p) => (p === '/' ? -1 : p === '/mapa-do-site' ? 1 : 0);
let rotasCache = null;
function rotasGet(app) {
  if (rotasCache) return rotasCache;
  const fixas = [];
  const comParametro = [];
  const visitar = (stack) => {
    for (const layer of stack || []) {
      if (layer.route) {
        const { path, methods } = layer.route;
        if (!methods.get) continue;
        for (const p of Array.isArray(path) ? path : [path]) {
          if (typeof p !== 'string') continue;
          (/[:*(]/.test(p) ? comParametro : fixas).push(p);
        }
      } else if (layer.name === 'router' && layer.handle && layer.handle.stack) {
        visitar(layer.handle.stack);
      }
    }
  };
  visitar(app._router && app._router.stack);

  const paginas = [...new Set(fixas)]
    .filter((p) => !EXCLUIDAS.has(p) && !EXCLUIR_PREFIXOS.some((x) => p.startsWith(x)) && !/\.[a-z0-9]+$/i.test(p))
    // Home primeiro e mapa do site por último; o resto na ordem em que as rotas foram registradas.
    .sort((a, b) => peso(a) - peso(b));

  for (const p of new Set(comParametro)) {
    if (!FONTES[p] && !IGNORADAS.has(p)) {
      console.warn(`Sitemap: a rota GET ${p} tem parâmetro e não tem fonte em lib/sitemap.js (FONTES); ela não entra no sitemap.`);
    }
  }
  rotasCache = { paginas, comParametro: [...new Set(comParametro)] };
  return rotasCache;
}

async function listarFonte(app, rota) {
  const { comParametro } = rotasGet(app);
  if (!comParametro.includes(rota) || !FONTES[rota]) return [];
  try {
    return await FONTES[rota].listar(app);
  } catch (err) {
    console.error(`Sitemap sem ${rota} (erro):`, err.message);
    return [];
  }
}

// Data do artigo mais recente (lastmod da capa do blog e dos sitemaps).
const maisRecente = (itens) => itens.map((i) => i.lastmod).filter(Boolean).sort().pop() || null;

// Páginas fixas + fontes que não são do blog.
async function urlsPaginas(app) {
  const { paginas } = rotasGet(app);
  const artigos = await listarFonte(app, '/blog/:idSlug');
  const ultimoArtigo = maisRecente(artigos);
  // Home e /blog listam artigos: valem a data da página ou a do artigo mais recente, a maior.
  const fixas = paginas.map((p) => ({
    url: p,
    titulo: TITULOS[p] || tituloDoCaminho(p),
    lastmod: p === '/blog' || p === '/' ? datas.maior(datas.dataPagina(p), ultimoArtigo) : datas.dataPagina(p),
  }));
  const dinamicas = [];
  for (const [rota, fonte] of Object.entries(FONTES)) {
    if (fonte.sitemap === 'paginas') dinamicas.push(...await listarFonte(app, rota));
  }
  const todas = [...fixas, ...dinamicas];
  // O mapa do site lista tudo: muda quando qualquer página, curso ou artigo muda.
  const mapa = todas.find((p) => p.url === '/mapa-do-site');
  if (mapa) mapa.lastmod = maisRecente(todas.concat(artigos));
  return todas;
}

// Artigos (com imagem de capa) + páginas das categorias do blog.
async function urlsBlog(app) {
  const artigos = await listarFonte(app, '/blog/:idSlug');
  let categorias = [];
  try {
    categorias = (await listarCategorias(app.locals.blog)).map((c) => ({
      url: `/blog?categoria=${encodeURIComponent(c.slug)}`, titulo: c.nome, lastmod: c.ultimaIso, total: c.total,
    }));
  } catch (err) {
    console.error('Sitemap sem categorias do blog (erro):', err.message);
  }
  return { artigos, categorias };
}

const xml = (s) => String(s ?? '').replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));
const absoluta = (base, u) => (/^https?:\/\//i.test(u) ? u : base + u);

// <urlset> com lastmod e, quando há, <image:image> (extensão de imagens do Google).
function urlset(base, itens) {
  const linhas = itens.map((i) => {
    let s = `<url><loc>${xml(absoluta(base, i.url))}</loc>`;
    if (i.lastmod) s += `<lastmod>${i.lastmod}</lastmod>`;
    if (i.imagem) s += `<image:image><image:loc>${xml(absoluta(base, i.imagem))}</image:loc></image:image>`;
    return s + '</url>';
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${linhas.join('\n')}\n</urlset>\n`;
}

function indice(base, sitemaps) {
  const linhas = sitemaps.map((s) => `<sitemap><loc>${xml(base + s.url)}</loc>${s.lastmod ? `<lastmod>${s.lastmod}</lastmod>` : ''}</sitemap>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${linhas.join('\n')}\n</sitemapindex>\n`;
}

module.exports = { rotasGet, urlsPaginas, urlsBlog, maisRecente, urlset, indice, xml, EXCLUIDAS, IGNORADAS, FONTES };
