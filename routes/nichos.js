const express = require('express');
const router = express.Router();
const nichos = require('../lib/conteudo/nichos');
const cursos = require('../lib/conteudo/cursos');

// /nichos/<slug>: página de um nicho em que o Primavera P6 é padrão (cards na home, seção #nichos).
// Não há página de índice: a migalha "Nichos" leva para a seção da home.
router.get('/nichos/:slug', (req, res, next) => {
  const nicho = nichos.buscar(req.params.slug);
  if (!nicho) return next();
  res.render('paginas/nicho', {
    pagina: 'nichos',
    titulo: `Primavera P6 em ${nicho.titulo.toLowerCase()}`,
    descricao: nicho.resumo,
    canonical: `/nichos/${nicho.slug}`,
    nicho,
    cursosNicho: nicho.pgn.cursos.map(cursos.buscar).filter(Boolean),
    outros: nichos.NICHOS.filter((n) => n.slug !== nicho.slug),
  });
});

module.exports = router;
