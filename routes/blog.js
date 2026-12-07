const express = require('express');
const router = express.Router();
const { listarNoticias, listarCategorias, buscarNoticia, vizinhasERelacionadas } = require('../lib/noticias');

// Blog: notícias da conta BLOG_CONTA (padrão 10, website 6) do Big CRM.
// /blog                 capa (destaque + grade), com busca (?q=), categoria (?categoria=<id>-<slug>) e paginação
// /blog/<id>-<slug>     artigo. O id manda; slug diferente (título editado) → 301 para a URL canônica.

const POR_PAGINA = 9;

router.get('/blog', async (req, res, next) => {
  try {
    const filtro = req.app.locals.blog;
    const busca = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 100) : '';
    const categoriaParam = typeof req.query.categoria === 'string' ? req.query.categoria : '';
    const categoriaId = parseInt(categoriaParam, 10) || null;
    const pagina = Math.max(1, parseInt(req.query.pagina, 10) || 1);
    // Na capa (sem filtros, página 1) o primeiro artigo vira destaque e a grade mostra os 9 seguintes.
    const capa = !busca && !categoriaId && pagina === 1;

    let noticias = [];
    let total = 0;
    let categorias = [];
    let erroBanco = false;
    try {
      const limite = capa ? POR_PAGINA + 1 : POR_PAGINA;
      const deslocamento = pagina === 1 ? 0 : (pagina - 1) * POR_PAGINA + (busca || categoriaId ? 0 : 1);
      [{ noticias, total }, categorias] = await Promise.all([
        listarNoticias(filtro, { busca, categoria: categoriaId, limite, deslocamento }),
        listarCategorias(filtro),
      ]);
    } catch (err) {
      console.error('Erro ao listar o blog:', err.message);
      erroBanco = true;
    }

    const totalPaginas = Math.max(1, Math.ceil((total - (busca || categoriaId ? 0 : 1)) / POR_PAGINA));
    if (!erroBanco && pagina > totalPaginas) return res.redirect('/blog');

    const categoriaAtual = categorias.find((c) => c.id === categoriaId) || null;
    const destaque = capa ? noticias[0] || null : null;
    const lista = capa ? noticias.slice(1) : noticias;

    const qs = (p) => {
      const params = new URLSearchParams();
      if (busca) params.set('q', busca);
      if (categoriaAtual) params.set('categoria', categoriaAtual.slug);
      if (p > 1) params.set('pagina', p);
      const s = params.toString();
      return s ? `/blog?${s}` : '/blog';
    };

    res.render('blog/inicio', {
      pagina: 'blog',
      titulo: busca ? `Busca: ${busca}` : categoriaAtual ? `${categoriaAtual.nome} – Blog` : pagina > 1 ? `Blog – página ${pagina}` : 'Blog',
      descricao: 'Artigos, análises e boas práticas em planejamento, controle e gestão de obras e projetos com Primavera P6.',
      canonical: busca ? '/blog' : qs(pagina),
      noindex: Boolean(busca),
      busca,
      categorias,
      categoriaAtual,
      paginaAtual: pagina,
      totalPaginas,
      total,
      destaque,
      lista,
      qs,
      erroBanco,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/blog/:idSlug', async (req, res, next) => {
  try {
    const filtro = req.app.locals.blog;
    const id = parseInt(req.params.idSlug, 10);
    const noticia = Number.isNaN(id) ? null : await buscarNoticia(filtro, id);

    if (!noticia) return next();
    if (req.params.idSlug !== `${noticia.id}-${noticia.slug}`) return res.redirect(301, noticia.url);

    const { anterior, proxima, relacionadas } = await vizinhasERelacionadas(filtro, noticia);

    res.render('blog/artigo', {
      pagina: 'blog',
      titulo: noticia.titulo,
      descricao: noticia.resumo,
      imagem: noticia.foto,
      canonical: noticia.url,
      ogType: 'article',
      noticia,
      anterior,
      proxima,
      relacionadas,
    });
  } catch (err) {
    next(err);
  }
});

// Endereço no formato do saverr-website (/artigo/<id>-<slug>) → blog.
router.get('/artigo/:idSlug', (req, res) => res.redirect(301, `/blog/${encodeURIComponent(req.params.idSlug)}`));

module.exports = router;
