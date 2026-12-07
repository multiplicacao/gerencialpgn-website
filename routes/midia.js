const express = require('express');
const path = require('path');
const { Readable } = require('stream');
const { PAINEL_URL, EXTENSOES_IMAGEM } = require('../lib/midia');

const router = express.Router();

// Repassados do navegador pro painel (revalidação de cache) e do painel pro navegador.
const CABECALHOS_REQUISICAO = ['if-none-match', 'if-modified-since'];
const CABECALHOS_RESPOSTA = ['content-type', 'content-length', 'etag', 'last-modified'];

// Proxy das imagens do volume do painel (ver lib/midia.js): /midia/<caminho> busca
// <PAINEL_URL>/storage/<caminho> e devolve daqui, sem os cabeçalhos do Helmet do painel
// (Cross-Origin-Resource-Policy etc.), então o navegador trata como mesma origem.
router.get('/midia/*', async (req, res, next) => {
  const caminho = req.params[0];
  const segmentos = caminho.split('/');

  // Só caminhos simples de imagem: nada de "..", dotfiles (ex.: .tmp-uploads) ou segmento vazio.
  if (!caminho || segmentos.some((s) => !s || s.startsWith('.'))
    || !EXTENSOES_IMAGEM.includes(path.extname(caminho).toLowerCase())) {
    return res.status(404).end();
  }

  const headers = {};
  for (const h of CABECALHOS_REQUISICAO) if (req.headers[h]) headers[h] = req.headers[h];

  try {
    const url = `${PAINEL_URL}/storage/${segmentos.map(encodeURIComponent).join('/')}`;
    const resposta = await fetch(url, { headers, redirect: 'manual', signal: AbortSignal.timeout(15000) });

    if (resposta.status === 304) return res.status(304).end();
    // Arquivo inexistente no painel cai no redirect pro login (302) — tratamos como 404.
    if (resposta.status !== 200 || !resposta.body) {
      await resposta.body?.cancel();
      return res.status(404).end();
    }

    for (const h of CABECALHOS_RESPOSTA) {
      const valor = resposta.headers.get(h);
      if (valor) res.set(h, valor);
    }
    // Nome do arquivo tem timestamp e nunca é reaproveitado: pode cachear por bastante tempo.
    res.set('Cache-Control', 'public, max-age=604800');
    // SVG poderia carregar script se aberto direto; força tratamento só como imagem.
    res.set('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; sandbox");
    res.set('X-Content-Type-Options', 'nosniff');

    Readable.fromWeb(resposta.body).on('error', next).pipe(res);
  } catch (err) {
    console.error('Erro no proxy de mídia:', req.params[0], err.message);
    if (!res.headersSent) res.status(502).end();
  }
});

module.exports = router;
