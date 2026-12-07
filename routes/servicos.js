const express = require('express');
const router = express.Router();
const site = require('../lib/conteudo/site');
const leads = require('../lib/leads');

// Páginas de serviço: /consultoria e /mentoria, cada uma com formulário (lead na conta 10).
router.get('/consultoria', (req, res) => {
  res.render('paginas/consultoria', {
    pagina: 'consultoria',
    titulo: 'Consultoria em planejamento de obras',
    descricao: 'Consultoria em planejamento e controle de obras com Oracle Primavera P6: diagnóstico, cronograma executivo, linha de base, recursos, custos e relatórios gerenciais.',
    canonical: '/consultoria',
    metodo: site.METODO,
    consultoria: site.CONSULTORIA,
    perfis: leads.PERFIS,
  });
});

router.get('/mentoria', (req, res) => {
  res.render('paginas/mentoria', {
    pagina: 'mentoria',
    titulo: 'Mentoria em planejamento e Primavera P6',
    descricao: 'Mentoria individual e para equipes de planejamento: evolução técnica no Primavera P6, carreira e acompanhamento de projetos reais.',
    canonical: '/mentoria',
    mentoria: site.MENTORIA,
    perfis: leads.PERFIS,
  });
});

module.exports = router;
