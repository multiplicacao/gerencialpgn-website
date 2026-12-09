// Origem de um acesso: transforma referer + UTMs em um nome de origem padronizado, gravado em
// websites_visitas.referer_dominio (o painel do Big CRM agrupa por essa coluna).
// Padronizar importa: sem isso o mesmo canal aparece dividido (google.com.br, google.com, com.google.android.googlequicksearchbox...).

const semWww = (host) => host.toLowerCase().replace(/^www\./, '');

// Hosts (já sem "www.") → nome padronizado. A ordem importa: o primeiro que casar vence.
const REGRAS_HOST = [
  // Ferramentas de IA
  [/^(chatgpt\.com|chat\.openai\.com|openai\.com)$/, 'chatgpt.com'],
  [/^perplexity\.ai$|\.perplexity\.ai$/, 'perplexity.ai'],
  [/^claude\.ai$/, 'claude.ai'],
  [/^(gemini|bard)\.google\.com$|^aistudio\.google\.com$|^notebooklm\.google\.com$/, 'gemini.google.com'],
  [/^(copilot\.microsoft\.com|copilot\.com)$/, 'copilot.microsoft.com'],
  [/^(chat\.)?deepseek\.com$/, 'deepseek.com'],
  [/^(grok\.com|x\.ai)$/, 'grok.com'],
  [/^(meta\.ai|you\.com|phind\.com|poe\.com|kagi\.com|chat\.mistral\.ai)$/, null], // mantém o próprio host

  // Buscadores
  [/^com\.google\.android\.googlequicksearchbox$|^google\.[a-z.]+$|^googleweblight\.com$/, 'google.com'],
  [/^([a-z]{2}\.)?bing\.com$/, 'bing.com'],
  [/^([a-z]{2}\.)?search\.yahoo\.com$|^yahoo\.[a-z.]+$/, 'yahoo.com'],
  [/^duckduckgo\.com$/, 'duckduckgo.com'],
  [/^(search\.)?brave\.com$/, 'search.brave.com'],
  [/^ecosia\.org$/, 'ecosia.org'],
  [/^yandex\.[a-z.]+$/, 'yandex.com'],
  [/^baidu\.com$/, 'baidu.com'],

  // Redes sociais (links encurtados e versões mobile apontam para o mesmo canal)
  [/^(l\.|lm\.|m\.|mbasic\.|web\.|touch\.)?facebook\.com$|^fb\.com$|^l\.facebook\.com$/, 'facebook.com'],
  [/^(l\.)?instagram\.com$/, 'instagram.com'],
  [/^(com\.linkedin\.android|lnkd\.in)$|^([a-z]{2}\.)?linkedin\.com$/, 'linkedin.com'],
  [/^t\.co$|^(mobile\.)?twitter\.com$|^x\.com$/, 'x.com'],
  [/^(m\.)?youtube\.com$|^youtu\.be$|^com\.google\.android\.youtube$/, 'youtube.com'],
  [/^(api\.|web\.)?whatsapp\.com$|^wa\.me$/, 'whatsapp.com'],
  [/^t\.me$|^(web\.)?telegram\.org$/, 'telegram.org'],
  [/^(vm\.|vt\.)?tiktok\.com$/, 'tiktok.com'],
  [/^([a-z]{2}\.)?pinterest\.[a-z.]+$/, 'pinterest.com'],
  [/^(old\.|out\.)?reddit\.com$/, 'reddit.com'],

  // E-mail
  [/^mail\.google\.com$|^com\.google\.android\.gm$/, 'mail.google.com'],
  [/^(outlook\.live\.com|outlook\.office\.com|outlook\.office365\.com)$/, 'outlook.com'],
];

// utm_source sem ponto (ex.: "google", "ig", "chatgpt") → nome padronizado.
const APELIDOS_UTM = {
  google: 'google.com', googleads: 'google.com', adwords: 'google.com', gads: 'google.com',
  bing: 'bing.com', yahoo: 'yahoo.com', duckduckgo: 'duckduckgo.com',
  facebook: 'facebook.com', fb: 'facebook.com', meta: 'facebook.com',
  instagram: 'instagram.com', ig: 'instagram.com',
  linkedin: 'linkedin.com', twitter: 'x.com', x: 'x.com',
  youtube: 'youtube.com', yt: 'youtube.com', tiktok: 'tiktok.com',
  whatsapp: 'whatsapp.com', telegram: 'telegram.org',
  chatgpt: 'chatgpt.com', openai: 'chatgpt.com', perplexity: 'perplexity.ai',
  claude: 'claude.ai', gemini: 'gemini.google.com', copilot: 'copilot.microsoft.com',
  deepseek: 'deepseek.com', grok: 'grok.com',
};

function padronizarHost(host) {
  const h = semWww(host);
  for (const [regra, nome] of REGRAS_HOST) {
    if (regra.test(h)) return nome || h;
  }
  return h;
}

// Host do referer já padronizado; null se vazio, inválido ou do próprio site (navegação interna).
function dominioDoReferer(referer, hostsDoSite) {
  if (!referer) return null;
  try {
    const host = semWww(new URL(referer).hostname);
    if (!host || hostsDoSite.includes(host)) return null;
    return padronizarHost(host);
  } catch {
    return null;
  }
}

// utm_source como origem quando não há referer externo (referer removido por app, e-mail, IA que só manda UTM...).
function dominioDoUtm(utmSource) {
  const bruto = (utmSource || '').trim().toLowerCase();
  if (!bruto) return null;
  if (/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(bruto)) return padronizarHost(bruto);
  return APELIDOS_UTM[bruto] || bruto;
}

// referer: URL de origem (texto bruto). hostsDoSite: hosts que contam como o próprio site (sem www).
function origemDoAcesso({ referer, utmSource, hostsDoSite }) {
  const hosts = (hostsDoSite || []).filter(Boolean).map(semWww);
  const dominio = dominioDoReferer(referer, hosts) || dominioDoUtm(utmSource);
  return dominio ? dominio.slice(0, 255) : null;
}

module.exports = { origemDoAcesso, padronizarHost };
