const express = require('express');
const router = express.Router();
const { todasParaSitemap } = require('../lib/noticias');
const { CURSOS } = require('../lib/conteudo/cursos');

// robots.txt, sitemap.xml e feed RSS montados com o domínio cadastrado no website do Big CRM.

const xml = (s) => String(s ?? '').replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));

const PAGINAS_FIXAS = ['/', '/cursos', '/consultoria', '/mentoria', '/materiais', '/blog', '/contato'];

router.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${res.locals.site.url}/sitemap.xml\n`);
});

router.get('/sitemap.xml', async (req, res, next) => {
  try {
    const base = res.locals.site.url;
    let noticias = [];
    try {
      noticias = await todasParaSitemap(req.app.locals.blog);
    } catch (err) {
      console.error('Sitemap sem artigos (erro no banco):', err.message);
    }
    const urls = [
      ...PAGINAS_FIXAS.map((p) => `<url><loc>${xml(base + p)}</loc></url>`),
      ...CURSOS.map((c) => `<url><loc>${xml(`${base}/cursos/${c.slug}`)}</loc></url>`),
      ...noticias.map((n) => `<url><loc>${xml(base + n.url)}</loc><lastmod>${n.dataIso}</lastmod></url>`),
    ];
    res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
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
