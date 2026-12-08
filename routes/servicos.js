const express = require('express');
const router = express.Router();
const site = require('../lib/conteudo/site');
const leads = require('../lib/leads');
const { NICHOS } = require('../lib/conteudo/nichos');
const inst = require('../lib/conteudo/institucional');

// Páginas de serviço: /consultoria, /mentoria e /in-company, cada uma com formulário (lead na conta 10).
// /consultoria e /mentoria também mostram os resultados que o P6 ajuda a gerar, os nichos e a apresentação com as marcas dos clientes.
router.get('/consultoria', (req, res) => {
  res.render('paginas/consultoria', {
    pagina: 'consultoria',
    titulo: 'Consultoria em planejamento de obras',
    descricao: 'Consultoria em planejamento e controle de obras com Oracle Primavera P6: diagnóstico, cronograma executivo, linha de base, recursos, custos e relatórios gerenciais.',
    canonical: '/consultoria',
    metodo: site.METODO,
    consultoria: site.CONSULTORIA,
    nichos: NICHOS,
    numerosFundador: inst.FUNDADOR.numeros,
    clientes: inst.clientesComMarca(),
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
    nichos: NICHOS,
    numerosFundador: inst.FUNDADOR.numeros,
    clientes: inst.clientesComMarca(),
    perfis: leads.PERFIS,
  });
});

router.get('/in-company', (req, res) => {
  res.render('paginas/in-company', {
    pagina: 'in-company',
    titulo: 'Treinamento in company em planejamento e Primavera P6',
    descricao: 'Treinamento in company em Oracle Primavera P6, planejamento e controle de obras: turmas fechadas online, presenciais ou híbridas, com conteúdo adaptado aos projetos da sua empresa.',
    canonical: '/in-company',
    inCompany: site.IN_COMPANY,
    perfis: leads.PERFIS,
  });
});

module.exports = router;
