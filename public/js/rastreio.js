// Rastreio de pageviews → POST /api/rastreio (grava em websites_visitas, Big CRM, conta da Gerencial PGN). Incluído no partials/head.ejs.
// Nunca lança erro nem atrasa a página: tudo em try/catch e envio por sendBeacon depois de a página ficar visível.
(function () {
  'use strict';

  var BOTS = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|headless|phantom|puppeteer|playwright|selenium|lighthouse|pagespeed|gtmetrix|pingdom|uptime|monitor|curl|wget|python|axios|node-fetch|go-http|java\/|preview|scanner/i;
  var CHAVE_SESSAO = 'pgn_rastreio_sessao';
  var CHAVE_VISITANTE = 'pgn_rastreio_visitante';
  var SESSAO_EXPIRA_MS = 30 * 60 * 1000;
  var UTMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

  try {
    if (navigator.webdriver === true || BOTS.test(navigator.userAgent || '')) return;
  } catch (e) {
    return;
  }

  function ler(storage, chave) {
    try {
      return window[storage].getItem(chave);
    } catch (e) {
      return null;
    }
  }

  function gravar(storage, chave, valor) {
    try {
      window[storage].setItem(chave, valor);
    } catch (e) {}
  }

  // crypto.randomUUID só existe em contexto seguro (https/localhost)
  function novoId() {
    try {
      if (crypto.randomUUID) return crypto.randomUUID();
      var b = crypto.getRandomValues(new Uint8Array(16));
      return Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    } catch (e) {
      return Date.now().toString(36) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
    }
  }

  function corta(valor, max) {
    return valor ? String(valor).slice(0, max) : '';
  }

  function visitante() {
    var id = ler('localStorage', CHAVE_VISITANTE);
    if (!id) {
      id = novoId();
      gravar('localStorage', CHAVE_VISITANTE, id);
    }
    return id;
  }

  // { id, ultimo, anterior, utm, origem }; vira nova sessão após 30 min sem hits.
  function sessaoAtual() {
    var s = null;
    try {
      s = JSON.parse(ler('sessionStorage', CHAVE_SESSAO) || 'null');
    } catch (e) {}
    if (!s || !s.id || !(Date.now() - s.ultimo < SESSAO_EXPIRA_MS)) {
      s = { id: novoId(), anterior: null, utm: {}, origem: '' };
    }
    return s;
  }

  function semWww(host) {
    return String(host || '').toLowerCase().replace(/^www\./, '');
  }

  // document.referrer só conta como origem se vier de fora do site (navegação interna não é origem).
  function refererExterno() {
    var r = document.referrer;
    if (!r) return '';
    try {
      return semWww(new URL(r).hostname) === semWww(location.hostname) ? '' : r;
    } catch (e) {
      return '';
    }
  }

  // UTMs da URL substituem as da sessão; sem UTM na URL, a página herda a atribuição da sessão.
  function utms(sessao) {
    var params;
    try {
      params = new URLSearchParams(location.search);
    } catch (e) {
      return sessao.utm || {};
    }
    var daUrl = {};
    var tem = false;
    UTMS.forEach(function (k) {
      var v = params.get(k);
      if (v) {
        daUrl[k] = corta(v, 255);
        tem = true;
      }
    });
    return tem ? daUrl : sessao.utm || {};
  }

  function enviar(dados) {
    var corpo = JSON.stringify(dados);
    try {
      if (navigator.sendBeacon && navigator.sendBeacon('/api/rastreio', new Blob([corpo], { type: 'application/json' }))) return;
    } catch (e) {}
    try {
      fetch('/api/rastreio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: corpo,
        keepalive: true,
        credentials: 'same-origin',
      }).catch(function () {});
    } catch (e) {}
  }

  function registrar() {
    try {
      var sessao = sessaoAtual();
      var utm = utms(sessao);
      // A origem da sessão é a de quem chegou de fora; as demais páginas da visita herdam essa origem
      // (senão só a primeira página teria referer e o resto apareceria como "direto").
      var externo = refererExterno();
      var origem = externo || sessao.origem || '';
      var dados = {
        sessao: sessao.id,
        visitante: visitante(),
        pagina_url: corta(location.href, 1000),
        pagina_path: corta(location.pathname, 500),
        pagina_titulo: corta(document.title, 300),
        referer: corta(origem, 800),
        pagina_anterior: corta(sessao.anterior || document.referrer, 800),
        idioma: corta(navigator.language, 20),
        resolucao: screen.width + 'x' + screen.height,
      };
      UTMS.forEach(function (k) {
        if (utm[k]) dados[k] = utm[k];
      });

      gravar('sessionStorage', CHAVE_SESSAO, JSON.stringify({
        id: sessao.id,
        ultimo: Date.now(),
        anterior: location.href,
        utm: utm,
        origem: corta(origem, 800),
      }));
      enviar(dados);
    } catch (e) {}
  }

  // Só registra com a página visível: não conta pré-renderização nem abas abertas em segundo plano que nunca foram vistas.
  function quandoVisivel(fn) {
    if (document.prerendering) {
      document.addEventListener('prerenderingchange', function () { quandoVisivel(fn); }, { once: true });
      return;
    }
    if (document.visibilityState === 'visible') {
      fn();
      return;
    }
    function aoMudar() {
      if (document.visibilityState === 'visible') {
        document.removeEventListener('visibilitychange', aoMudar);
        fn();
      }
    }
    document.addEventListener('visibilitychange', aoMudar);
  }

  quandoVisivel(registrar);

  // Voltar/avançar restaurando do back-forward cache não reexecuta o script, mas é uma nova visualização.
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) quandoVisivel(registrar);
  });
})();
