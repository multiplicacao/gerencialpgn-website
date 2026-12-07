const express = require('express');
const router = express.Router();
const { ultimasNoticias } = require('../lib/noticias');
const { CURSOS } = require('../lib/conteudo/cursos');
const { TIPOS } = require('../lib/conteudo/materiais');
const site = require('../lib/conteudo/site');
const { NICHOS } = require('../lib/conteudo/nichos');

// Home: banner (slides), serviços, cursos em destaque, nichos, benefícios, consultoria e mentoria,
// materiais, últimos artigos do blog (conta 10, website 6) e newsletter.
router.get('/', async (req, res, next) => {
  try {
    const artigos = await ultimasNoticias(req.app.locals.blog, 3);
    res.render('paginas/inicio', {
      pagina: 'inicio',
      titulo: null,
      canonical: '/',
      slides: site.SLIDES,
      servicos: site.SERVICOS,
      beneficios: site.BENEFICIOS,
      temas: site.TEMAS,
      cursos: CURSOS,
      nichos: NICHOS,
      tiposMaterial: TIPOS,
      artigos,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
