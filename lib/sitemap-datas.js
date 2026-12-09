const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { hashesParaSitemap } = require('./noticias');

// Datas de alteração (lastmod) do sitemap, detectadas por hash do conteúdo:
//  - Páginas e cursos: hash do <main> renderizado (sem os trechos entre <!--sitemap:ignorar--> e
//    <!--/sitemap:ignorar-->, que são as listas de artigos). As datas ficam em
//    lib/conteudo/sitemap-datas.json (versionado), atualizado por `npm run sitemap` e pelo hook de
//    pre-commit (.githooks/pre-commit). Ao iniciar, o servidor confere de novo: página cujo hash não
//    bate com o arquivo (alterada sem rodar o script) recebe a data do dia.
//  - Artigos do blog: ferramenta_noticias não tem data de alteração, então o servidor guarda o hash de
//    cada artigo (título, subtítulo, texto, foto, categoria) em SITEMAP_DADOS e confere de tempos em
//    tempos. Artigo editado recebe a data do dia; artigo visto pela primeira vez fica com data_cadastro.

const ARQUIVO_PAGINAS = path.join(__dirname, 'conteudo', 'sitemap-datas.json');
const ARQUIVO_DADOS = path.resolve(process.env.SITEMAP_DADOS || path.join(__dirname, '..', 'dados', 'sitemap-datas.json'));
const INTERVALO_MIN = Math.max(5, Number(process.env.SITEMAP_INTERVALO_MIN) || 60);

// Páginas com conteúdo todo dinâmico: não são medidas (o lastmod vem dos artigos, em lib/sitemap.js).
const NAO_MEDIR = new Set(['/mapa-do-site']);

// Data de hoje no horário de Brasília (AAAA-MM-DD), o mesmo fuso de data_cadastro.
const hoje = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });

function lerJson(arquivo) {
  try {
    return JSON.parse(fs.readFileSync(arquivo, 'utf8'));
  } catch {
    return {};
  }
}

function gravarJson(arquivo, dados) {
  try {
    fs.mkdirSync(path.dirname(arquivo), { recursive: true });
    const ordenado = Object.fromEntries(Object.keys(dados).sort().map((k) => [k, dados[k]]));
    fs.writeFileSync(arquivo, `${JSON.stringify(ordenado, null, 2)}\n`);
    return true;
  } catch (err) {
    console.error(`Sitemap: não foi possível gravar ${arquivo}:`, err.message);
    return false;
  }
}

// Estado em memória, consultado pelos sitemaps a cada acesso.
const estado = {
  paginas: lerJson(ARQUIVO_PAGINAS), // { '/cursos': { hash, lastmod } } (versionado)
  dados: null,                        // { paginas: {...}, artigos: { '<id>': { hash, lastmod } } } (servidor)
};
function dados() {
  if (!estado.dados) {
    const d = lerJson(ARQUIVO_DADOS);
    estado.dados = { paginas: d.paginas || {}, artigos: d.artigos || {} };
  }
  return estado.dados;
}

// Hash do conteúdo visível da página: só o <main>, sem os trechos marcados e sem diferenças de espaço.
function hashHtml(html) {
  const ini = html.indexOf('<main');
  const fim = html.lastIndexOf('</main>');
  const main = ini >= 0 && fim > ini ? html.slice(ini, fim) : html;
  const limpo = main
    .replace(/<!--sitemap:ignorar-->[\s\S]*?<!--\/sitemap:ignorar-->/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return crypto.createHash('md5').update(limpo).digest('hex');
}

// Busca cada URL no próprio servidor e devolve { url: hash }. URL que não responde 200 fica de fora.
async function medirPaginas(origem, urls) {
  const hashes = {};
  for (const url of urls) {
    if (NAO_MEDIR.has(url)) continue;
    try {
      const resp = await fetch(origem + url, { headers: { 'User-Agent': 'gerencialpgn-sitemap' }, redirect: 'manual', signal: AbortSignal.timeout(20000) });
      if (resp.status !== 200) {
        console.warn(`Sitemap: ${url} respondeu ${resp.status}; data não verificada.`);
        continue;
      }
      hashes[url] = hashHtml(await resp.text());
    } catch (err) {
      console.warn(`Sitemap: falha ao medir ${url}:`, err.message);
    }
  }
  return hashes;
}

// Compara hashes medidos com um registro { url: { hash, lastmod } } e devolve as URLs alteradas.
// URLs que sumiram saem do registro.
function aplicar(registro, hashes, data) {
  const alteradas = [];
  for (const [url, hash] of Object.entries(hashes)) {
    const atual = registro[url];
    if (!atual || atual.hash !== hash) {
      registro[url] = { hash, lastmod: data };
      alteradas.push(url);
    }
  }
  for (const url of Object.keys(registro)) if (!(url in hashes)) delete registro[url];
  return alteradas;
}

// URLs medidas: páginas fixas + cursos (fontes do sitemap de páginas).
async function urlsMedidas(app) {
  const { urlsPaginas } = require('./sitemap');
  return (await urlsPaginas(app)).map((p) => p.url);
}

// Script de desenvolvimento (npm run sitemap / pre-commit): atualiza lib/conteudo/sitemap-datas.json.
async function atualizarArquivoPaginas(app, origem) {
  const hashes = await medirPaginas(origem, await urlsMedidas(app));
  const registro = lerJson(ARQUIVO_PAGINAS);
  const alteradas = aplicar(registro, hashes, hoje());
  const removidas = Object.keys(lerJson(ARQUIVO_PAGINAS)).filter((u) => !(u in registro));
  if (alteradas.length || removidas.length) gravarJson(ARQUIVO_PAGINAS, registro);
  estado.paginas = registro;
  return { alteradas, removidas, total: Object.keys(registro).length };
}

// Servidor, ao iniciar: página com hash diferente do arquivo versionado recebe a data do dia
// (guardada em SITEMAP_DADOS para sobreviver a reinícios).
async function conferirPaginas(app, origem) {
  const hashes = await medirPaginas(origem, await urlsMedidas(app));
  const d = dados();
  const divergentes = {};
  for (const [url, hash] of Object.entries(hashes)) {
    if (estado.paginas[url] && estado.paginas[url].hash === hash) continue;
    divergentes[url] = hash;
  }
  const alteradas = aplicar(d.paginas, divergentes, hoje());
  if (alteradas.length) {
    console.log(`Sitemap: ${alteradas.length} página(s) alterada(s) sem \`npm run sitemap\`: ${alteradas.join(', ')}`);
  }
  return alteradas;
}

// Artigos: compara o hash do banco com o guardado. Primeira vez = data_cadastro; mudou = hoje.
async function conferirArtigos(app) {
  const linhas = await hashesParaSitemap(app.locals.blog);
  const d = dados();
  const vistos = new Set();
  let novos = 0;
  const editados = [];
  for (const { id, hash, dataIso } of linhas) {
    const chave = String(id);
    vistos.add(chave);
    const atual = d.artigos[chave];
    if (!atual) {
      d.artigos[chave] = { hash, lastmod: dataIso };
      novos++;
    } else if (atual.hash !== hash) {
      d.artigos[chave] = { hash, lastmod: hoje() };
      editados.push(id);
    }
  }
  const apagados = Object.keys(d.artigos).filter((k) => !vistos.has(k));
  for (const k of apagados) delete d.artigos[k];
  if (editados.length) console.log(`Sitemap: artigo(s) editado(s): ${editados.join(', ')}`);
  return { novos, editados, apagados: apagados.length };
}

// Rotina do servidor: confere páginas e artigos logo após subir e os artigos a cada INTERVALO_MIN.
function iniciar(app, porta) {
  const origem = `http://127.0.0.1:${porta}`;
  const salvar = () => gravarJson(ARQUIVO_DADOS, dados());
  const rodarArtigos = () => conferirArtigos(app).then(salvar).catch((err) => console.error('Sitemap: verificação dos artigos falhou:', err.message));

  setTimeout(async () => {
    try {
      await conferirPaginas(app, origem);
    } catch (err) {
      console.error('Sitemap: verificação das páginas falhou:', err.message);
    }
    await rodarArtigos();
  }, 3000).unref();
  setInterval(rodarArtigos, INTERVALO_MIN * 60000).unref();
}

// Maior das datas (AAAA-MM-DD), ignorando vazias.
const maior = (...datas) => datas.filter(Boolean).sort().pop() || null;

// lastmod de uma página/curso: data do servidor (alteração não registrada) ou do arquivo versionado.
function dataPagina(url) {
  const d = dados().paginas[url];
  return maior(d && d.lastmod, estado.paginas[url] && estado.paginas[url].lastmod);
}

// lastmod de um artigo: data da última edição detectada, ou null (usar data_cadastro).
function dataArtigo(id) {
  const a = dados().artigos[String(id)];
  return a ? a.lastmod : null;
}

module.exports = {
  hashHtml, medirPaginas, atualizarArquivoPaginas, conferirPaginas, conferirArtigos, iniciar,
  dataPagina, dataArtigo, maior, hoje, ARQUIVO_PAGINAS, ARQUIVO_DADOS,
};
