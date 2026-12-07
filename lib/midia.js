// Fotos das notícias ficam no volume do painel do Big CRM (https://painel.bigcrm.app.br/storage/...).
// O painel usa Helmet, que responde Cross-Origin-Resource-Policy: same-origin — o navegador
// bloqueia essas imagens embutidas aqui no site (outro domínio). Por isso as URLs do painel
// são reescritas para /midia/..., servido pelo proxy em routes/midia/proxy.js (mesma origem).
const PAINEL_URL = (process.env.PAINEL_URL || 'https://painel.bigcrm.app.br').replace(/\/$/, '');
const PREFIXO_PAINEL = `${PAINEL_URL}/storage/`;

// Só imagens passam pelo proxy (é o que o site exibe) — documentos do painel não ficam
// expostos através do site.
const EXTENSOES_IMAGEM = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif', '.svg'];

// Converte a URL salva no banco para o caminho do proxy. Qualquer outra URL (link externo,
// placeholder) volta inalterada.
function urlMidia(url) {
  if (typeof url !== 'string') return url;
  if (url.startsWith(PREFIXO_PAINEL)) return `/midia/${url.slice(PREFIXO_PAINEL.length)}`;
  if (url.startsWith('/storage/')) return `/midia/${url.slice('/storage/'.length)}`;
  return url;
}

module.exports = { PAINEL_URL, EXTENSOES_IMAGEM, urlMidia };
