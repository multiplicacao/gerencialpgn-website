const express = require('express');
const router = express.Router();
const cursos = require('../lib/conteudo/cursos');
const { FAQ } = require('../lib/conteudo/site');
const leads = require('../lib/leads');

// /cursos: vitrine. /cursos/<slug>: página do curso com o formulário de inscrição (lead na conta 10).
router.get('/cursos', (req, res) => {
  res.render('paginas/cursos', {
    pagina: 'cursos',
    titulo: 'Cursos',
    descricao: 'Cursos online de Oracle Primavera P6, planejamento de obras e controle de prazos, custos e recursos. Formação prática para engenheiros e planejadores.',
    canonical: '/cursos',
    cursos: cursos.CURSOS,
  });
});

router.get('/cursos/:slug', (req, res, next) => {
  const curso = cursos.buscar(req.params.slug);
  if (!curso) return next();
  res.render('paginas/curso', {
    pagina: 'cursos',
    titulo: `${curso.titulo} ${curso.subtitulo}`.replace(/,\s/, ' '),
    descricao: curso.chamada,
    canonical: `/cursos/${curso.slug}`,
    curso,
    outros: cursos.CURSOS.filter((c) => c.slug !== curso.slug),
    faq: FAQ,
    perfis: leads.PERFIS,
  });
});

module.exports = router;
