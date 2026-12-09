require('dotenv').config({ quiet: true });
const path = require('path');
const express = require('express');
const { middlewareWebsite } = require('./lib/website');
const empresa = require('./lib/empresa');
const { svg } = require('./lib/icones');
const { CURSOS } = require('./lib/conteudo/cursos');
const leads = require('./lib/leads');

const app = express();

// Conta da Gerencial PGN no Big CRM: registro do site (websites), rastreio (websites_visitas) e leads.
app.locals.conta = Number(process.env.CRM_CONTA || 10);
// Id do registro em `websites`. Vazio = primeiro website ativo da conta (resolvido em lib/website.js).
app.locals.websiteId = Number(process.env.WEBSITE_ID) || null;

// Blog: notícias (ferramenta_noticias) da conta da Gerencial PGN (10), opcionalmente só as do website 6.
app.locals.blog = {
  conta: Number(process.env.BLOG_CONTA || process.env.CRM_CONTA || 10),
  website: Number(process.env.BLOG_WEBSITE ?? 6) || null,
  soPublicadas: process.env.BLOG_SO_PUBLICADAS === '1',
};

// Checkout (serviço à parte): o botão de compra leva para <checkoutUrl>/comprar?cursos=<ids>.
app.locals.checkoutUrl = (process.env.CHECKOUT_URL || 'https://checkout.gerencialpgn.com.br').replace(/\/+$/, '');

// Disponíveis em todas as views.
app.locals.empresa = empresa;
app.locals.svg = svg;
app.locals.interesses = leads.INTERESSES;
app.locals.perfis = leads.PERFIS;
app.locals.cursosMenu = CURSOS.map(({ slug, titulo, subtitulo, carga, icone }) => ({ slug, titulo, subtitulo, carga, icone }));

// Versão do CSS (hash do arquivo gerado) no link do <head>: os estáticos ficam 1 dia em cache em
// produção, então o endereço muda a cada build e o navegador não fica com um style.css antigo.
function hashArquivo(rel) {
  try {
    const conteudo = require('fs').readFileSync(path.join(__dirname, rel));
    return require('crypto').createHash('md5').update(conteudo).digest('hex').slice(0, 10);
  } catch {
    return String(Date.now());
  }
}
app.locals.versaoCss = hashArquivo('public/css/style.css');
app.locals.versaoJs = hashArquivo('public/js/site.js');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('trust proxy', true);
app.disable('x-powered-by');

app.use(express.static('public', { maxAge: process.env.NODE_ENV === 'production' ? '1d' : 0 }));
// Antes de qualquer parser: o rastreio tem parser próprio limitado a 4 KB.
app.use(require('./routes/rastreio'));
app.use(require('./routes/midia'));

// Caminho atual (menu ativo e campo `origem` dos formulários).
app.use((req, res, next) => {
  res.locals.caminho = req.path;
  // Ids únicos na página (formulários, gradientes das capas): sequenciais e não aleatórios, para o mesmo
  // conteúdo gerar o mesmo HTML (o hash de lib/sitemap-datas.js detecta só alterações reais).
  let seq = 0;
  res.locals.idUnico = () => (++seq).toString(36);
  next();
});

// Site público sem login. Únicos formulários que gravam no banco: contato/inscrição/newsletter (lead no Big CRM).
app.use(middlewareWebsite);
app.use(require('./routes/seo'));
app.use(require('./routes/inicio'));
app.use(require('./routes/cursos'));
app.use(require('./routes/servicos'));
app.use(require('./routes/nichos'));
app.use(require('./routes/institucional'));
app.use(require('./routes/materiais'));
app.use(require('./routes/blog'));
app.use(require('./routes/contato'));

app.use((req, res) => {
  res.status(404).render('erros/404', { pagina: '404', titulo: 'Página não encontrada', noindex: true });
});

app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  res.status(500).render('erros/500', {
    pagina: '500', titulo: 'Erro', noindex: true,
    site: res.locals.site || require('./lib/website').PADRAO,
  });
});

module.exports = app;

// Executado direto (node app.js): sobe o servidor e a rotina de datas do sitemap (lib/sitemap-datas.js).
// Importado (scripts/atualizar-sitemap.js): só exporta o app.
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Gerencial PGN em http://localhost:${port}`);
    require('./lib/sitemap-datas').iniciar(app, port);
  });
}
