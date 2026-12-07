const express = require('express');
const router = express.Router();
const materiais = require('../lib/conteudo/materiais');

// /materiais: materiais gratuitos por tipo. Cada pedido abre o formulário rápido (modal) com
// interesse "material:<slug>" e vira lead na conta 10.
router.get('/materiais', (req, res) => {
  res.render('paginas/materiais', {
    pagina: 'materiais',
    titulo: 'Materiais gratuitos',
    descricao: 'E-books, planilhas, templates e ferramentas gratuitas para planejamento e controle de obras e projetos.',
    canonical: '/materiais',
    tipos: materiais.TIPOS,
    materiais: materiais.MATERIAIS,
  });
});

module.exports = router;
