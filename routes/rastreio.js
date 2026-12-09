const net = require('net');
const express = require('express');
const UAParser = require('ua-parser-js');
const geoip = require('geoip-lite');
const pool = require('../db');
const { carregarWebsite } = require('../lib/website');
const { origemDoAcesso } = require('../lib/origem');

const router = express.Router();

// Pageviews enviados por public/js/rastreio.js, gravados em websites_visitas (mesmo banco do Big CRM).
// website e conta vêm sempre do servidor (CRM_CONTA e o website resolvido em lib/website.js), nunca do corpo da requisição.
// Responde 204 em qualquer caso (bot, erro, limite) para não expor nada ao cliente.

// Mesma regex do cliente: o script pode ser burlado, então o filtro se repete aqui.
const BOTS = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|headless|phantom|puppeteer|playwright|selenium|lighthouse|pagespeed|gtmetrix|pingdom|uptime|monitor|curl|wget|python|axios|node-fetch|go-http|java\/|preview|scanner/i;

// Rotas internas que nunca contam como visita (o script nem é incluído nelas; isto só barra hits forjados).
const ROTAS_IGNORADAS = /^\/(api|midia)(\/|$)/;

const LIMITE_POR_MINUTO = 60;
const JANELA_DEDUP_MS = 5000;

// Corpo pequeno: o parser global (100 KB) fica depois deste router no app.js.
const lerJson = express.json({ limit: '4kb' });

// Rate limit por IP e deduplicação (sessão + path) em memória; limpos a cada minuto.
const hitsPorIp = new Map();
const ultimoHit = new Map();
setInterval(() => {
  const agora = Date.now();
  for (const [ip, janela] of hitsPorIp) if (agora - janela.inicio >= 60000) hitsPorIp.delete(ip);
  for (const [chave, quando] of ultimoHit) if (agora - quando >= JANELA_DEDUP_MS) ultimoHit.delete(chave);
}, 60000).unref();

function excedeuLimite(ip) {
  const agora = Date.now();
  const janela = hitsPorIp.get(ip);
  if (!janela || agora - janela.inicio >= 60000) {
    hitsPorIp.set(ip, { inicio: agora, n: 1 });
    return false;
  }
  janela.n += 1;
  return janela.n > LIMITE_POR_MINUTO;
}

function duplicado(sessao, path) {
  const chave = `${sessao}|${path}`;
  const agora = Date.now();
  const anterior = ultimoHit.get(chave);
  ultimoHit.set(chave, agora);
  return anterior !== undefined && agora - anterior < JANELA_DEDUP_MS;
}

// String aparada e truncada no tamanho da coluna (sem deixar meio par surrogate no fim, que o MySQL recusa).
function texto(valor, max) {
  if (typeof valor !== 'string') return null;
  const t = valor.trim().slice(0, max).replace(/[\uD800-\uDBFF]$/, '');
  return t || null;
}

function idAleatorio(valor) {
  return typeof valor === 'string' && /^[A-Za-z0-9-]{8,64}$/.test(valor) ? valor : null;
}

// Primeiro IP do CF-Connecting-IP / X-Forwarded-For (Cloudflare, Traefik do EasyPanel), senão o socket.
function ipReal(req) {
  const candidatos = [
    req.get('cf-connecting-ip'),
    (req.get('x-forwarded-for') || '').split(',')[0],
    req.socket.remoteAddress,
  ];
  for (const c of candidatos) {
    const ip = (c || '').trim().replace(/^::ffff:(?=\d+\.)/, '');
    if (net.isIP(ip)) return ip;
  }
  return null;
}

// Headers da Cloudflare chegam como bytes UTF-8 lidos em latin1 pelo Node; se não forem UTF-8 válido, ficam como vieram.
function headerUtf8(req, nome) {
  const v = req.get(nome);
  if (!v) return null;
  const utf8 = Buffer.from(v, 'latin1').toString('utf8');
  return utf8.includes('�') ? v : utf8;
}

let nomesPaises = null;
try {
  nomesPaises = new Intl.DisplayNames(['pt-BR'], { type: 'region' });
} catch {}

function nomePais(codigo) {
  if (!codigo || codigo === 'XX' || codigo === 'T1') return null;
  try {
    return nomesPaises ? nomesPaises.of(codigo) : codigo;
  } catch {
    return codigo;
  }
}

// O geoip-lite devolve a UF em sigla; a Cloudflare devolve o nome. Padroniza no nome para o Brasil.
const UFS = {
  AC: 'Acre', AL: 'Alagoas', AP: 'Amapá', AM: 'Amazonas', BA: 'Bahia', CE: 'Ceará', DF: 'Distrito Federal',
  ES: 'Espírito Santo', GO: 'Goiás', MA: 'Maranhão', MT: 'Mato Grosso', MS: 'Mato Grosso do Sul',
  MG: 'Minas Gerais', PA: 'Pará', PB: 'Paraíba', PR: 'Paraná', PE: 'Pernambuco', PI: 'Piauí',
  RJ: 'Rio de Janeiro', RN: 'Rio Grande do Norte', RS: 'Rio Grande do Sul', RO: 'Rondônia', RR: 'Roraima',
  SC: 'Santa Catarina', SP: 'São Paulo', SE: 'Sergipe', TO: 'Tocantins',
};

// Headers de localização da Cloudflare (transform "Add visitor location headers") ou base local; nunca API externa.
function geolocalizar(req, ip) {
  const paisCf = req.get('cf-ipcountry');
  if (paisCf) {
    return { pais: nomePais(paisCf), regiao: headerUtf8(req, 'cf-region'), cidade: headerUtf8(req, 'cf-ipcity') };
  }
  const geo = ip ? geoip.lookup(ip) : null;
  if (!geo) return { pais: null, regiao: null, cidade: null };
  return {
    pais: nomePais(geo.country),
    regiao: (geo.country === 'BR' && UFS[geo.region]) || geo.region || null,
    cidade: geo.city || null,
  };
}

function dispositivo(tipo) {
  if (tipo === 'tablet') return 'tablet';
  if (tipo === 'mobile' || tipo === 'wearable') return 'mobile';
  return 'desktop';
}

function semWww(host) {
  return host.toLowerCase().replace(/^www\./, '');
}

// Hosts que contam como o próprio site: o da requisição e o da URL da página enviada pelo cliente
// (por trás de proxy o req.hostname pode não ser o domínio público).
function hostsDoSite(req, paginaUrl) {
  const hosts = [semWww(req.hostname || '')];
  try {
    if (paginaUrl) hosts.push(semWww(new URL(paginaUrl).hostname));
  } catch {}
  return hosts;
}

async function registrar(req) {
  const ua = req.get('user-agent') || '';
  if (!ua || BOTS.test(ua) || !req.get('accept-language')) return;

  const b = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {};
  const paginaPath = texto(b.pagina_path, 500);
  if (!paginaPath || !paginaPath.startsWith('/') || ROTAS_IGNORADAS.test(paginaPath)) return;

  const ip = ipReal(req);
  if (ip && excedeuLimite(ip)) return;

  const sessao = idAleatorio(b.sessao);
  if (sessao && duplicado(sessao, paginaPath)) return;

  const { os, browser, device } = new UAParser(ua).getResult();
  const referer = texto(b.referer, 2000);
  const resolucao = texto(b.resolucao, 20);

  // Sem website cadastrado na conta não há onde gravar (website é NOT NULL).
  const site = await carregarWebsite(req.app.locals.conta, req.app.locals.websiteId);
  if (!site.id) return;

  await pool.query('INSERT INTO websites_visitas SET ?', [{
    website: site.id,
    conta: req.app.locals.conta,
    ip,
    sessao,
    visitante: idAleatorio(b.visitante),
    ...geolocalizar(req, ip),
    user_agent: ua.slice(0, 1000),
    sistema_operacional: texto(os.name, 60),
    sistema_operacional_versao: texto(os.version, 30),
    navegador: texto(browser.name, 60),
    navegador_versao: texto(browser.version, 30),
    dispositivo: dispositivo(device.type),
    idioma: texto(b.idioma, 20),
    resolucao: resolucao && /^\d{1,5}x\d{1,5}$/.test(resolucao) ? resolucao : null,
    referer,
    referer_dominio: origemDoAcesso({
      referer,
      utmSource: texto(b.utm_source, 255),
      hostsDoSite: hostsDoSite(req, texto(b.pagina_url, 2000)),
    }),
    utm_source: texto(b.utm_source, 255),
    utm_medium: texto(b.utm_medium, 255),
    utm_campaign: texto(b.utm_campaign, 255),
    utm_term: texto(b.utm_term, 255),
    utm_content: texto(b.utm_content, 255),
    pagina_url: texto(b.pagina_url, 2000),
    pagina_path: paginaPath,
    pagina_titulo: texto(b.pagina_titulo, 500),
    pagina_anterior: texto(b.pagina_anterior, 2000),
  }]);
}

router.post(
  '/api/rastreio',
  (req, res, next) => lerJson(req, res, (err) => (err ? res.status(204).end() : next())),
  (req, res) => {
    res.status(204).end();
    registrar(req).catch((err) => console.error('Erro ao registrar visita:', err.message));
  }
);

module.exports = router;
