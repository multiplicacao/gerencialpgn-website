const express = require('express');
const router = express.Router();
const inst = require('../lib/conteudo/institucional');

// /quem-somos: identidade (propósito, missão, visão, valores), fundador, clientes e trajetória.
router.get('/quem-somos', (req, res) => {
  res.render('paginas/quem-somos', {
    pagina: 'quem-somos',
    titulo: 'Quem somos',
    descricao: 'Conheça a Gerencial PGN: propósito, missão, visão e valores, e a trajetória do fundador Pedro Gariglio Neto, com mais de 45 anos em planejamento e controle de projetos industriais.',
    canonical: '/quem-somos',
    identidade: inst.IDENTIDADE,
    fundador: inst.FUNDADOR,
    clientes: inst.CLIENTES.map((c) => ({ ...c, marca: inst.marcaCliente(c.slug) })),
    trajetoria: inst.TRAJETORIA,
  });
});

module.exports = router;
