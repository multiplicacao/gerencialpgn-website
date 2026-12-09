const express = require('express');
const router = express.Router();
const { todasParaSitemap } = require('../lib/noticias');
const sitemap = require('../lib/sitemap');

// robots.txt, sitemaps, mapa do site e feed RSS montados com o domínio cadastrado no website do Big CRM.
// Os sitemaps são gerados a cada acesso (lib/sitemap.js): rotas novas e artigos novos entram sozinhos.
//   /sitemap.xml          índice → sitemap-paginas.xml + sitemap-blog.xml
//   /sitemap-paginas.xml  páginas fixas (rotas GET do Express) + cursos
//   /sitemap-blog.xml     artigos (com foto) + categorias do blog
//   /mapa-do-site         as mesmas URLs em HTML, para visitantes

const { xml } = sitemap;
// Buscadores e proxies podem guardar por até 15 min; o conteúdo é sempre montado na hora.
const CACHE = 'public, max-age=900';

router.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *
Allow: /
Disallow: /api/
Disallow: /contato/obrigado

Sitemap: ${res.locals.site.url}/sitemap.xml
`);
});

router.get('/sitemap.xml', async (req, res, next) => {
  try {
    const [paginas, { artigos, categorias }] = await Promise.all([sitemap.urlsPaginas(req.app), sitemap.urlsBlog(req.app)]);
    res.set('Cache-Control', CACHE).type('application/xml').send(sitemap.indice(res.locals.site.url, [
      { url: '/sitemap-paginas.xml', lastmod: sitemap.maisRecente(paginas) },
      { url: '/sitemap-blog.xml', lastmod: sitemap.maisRecente([...artigos, ...categorias]) },
    ]));
  } catch (err) {
    next(err);
  }
});

router.get('/sitemap-paginas.xml', async (req, res, next) => {
  try {
    const urls = await sitemap.urlsPaginas(req.app);
    res.set('Cache-Control', CACHE).type('application/xml').send(sitemap.urlset(res.locals.site.url, urls));
  } catch (err) {
    next(err);
  }
});

router.get('/sitemap-blog.xml', async (req, res, next) => {
  try {
    const { artigos, categorias } = await sitemap.urlsBlog(req.app);
    res.set('Cache-Control', CACHE).type('application/xml').send(sitemap.urlset(res.locals.site.url, [...artigos, ...categorias]));
  } catch (err) {
    next(err);
  }
});

router.get('/mapa-do-site', async (req, res, next) => {
  try {
    const [paginas, { artigos, categorias }] = await Promise.all([sitemap.urlsPaginas(req.app), sitemap.urlsBlog(req.app)]);
    res.render('paginas/mapa-do-site', {
      pagina: 'mapa-do-site',
      titulo: 'Mapa do site',
      descricao: 'Todas as páginas, cursos e artigos do site da Gerencial PGN.',
      canonical: '/mapa-do-site',
      paginas: paginas.filter((p) => !p.url.startsWith('/cursos/') && !p.url.startsWith('/nichos/')),
      cursos: paginas.filter((p) => p.url.startsWith('/cursos/')),
      nichos: paginas.filter((p) => p.url.startsWith('/nichos/')),
      artigos,
      categorias,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/feed.xml', async (req, res, next) => {
  try {
    const { url: base, titulo, descricao } = res.locals.site;
    const noticias = (await todasParaSitemap(req.app.locals.blog)).slice(0, 30);
    // data_cadastro está no horário de Brasília (-03:00)
    const rfc822 = (n) => new Date(`${String(n.data).replace(' ', 'T')}-03:00`).toUTCString();
    const itens = noticias.map((n) => `<item><title>${xml(n.titulo)}</title><link>${xml(base + n.url)}</link><guid>${xml(base + n.url)}</guid><pubDate>${rfc822(n)}</pubDate><description>${xml(n.resumo)}</description></item>`);
    res.type('application/rss+xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${xml(`Blog ${titulo}`)}</title><link>${xml(base)}/blog</link><description>${xml(descricao)}</description><language>pt-BR</language>\n${itens.join('\n')}\n</channel></rss>\n`);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
