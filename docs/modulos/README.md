# Módulos

Cada módulo tem seu próprio arquivo, criado a partir de [_template-modulo.md](_template-modulo.md).

| Módulo | Descrição | Documento |
|---|---|---|
| Aplicação | `app.js`, `db.js`, locals e ordem dos middlewares | [aplicacao.md](aplicacao.md) |
| Website | Registro do site no Big CRM (`lib/website.js`) | [website.md](website.md) |
| Blog | Notícias da conta 10, website 6 (`lib/noticias.js`, `routes/blog.js`) | [blog.md](blog.md) |
| Leads e formulários | Contato, inscrição, newsletter → CRM (`lib/leads.js`, `routes/contato.js`) | [leads.md](leads.md) |
| Conteúdo e páginas | Home, quem somos, cursos, nichos, consultoria, mentoria, in company, materiais (`lib/conteudo/*`, rotas de página) | [conteudo.md](conteudo.md) |
| Rastreio | Pageviews (`routes/rastreio.js`, `public/js/rastreio.js`, `lib/origem.js`) | [rastreio.md](rastreio.md) |
| SEO e mídia | robots, sitemaps dinâmicos com datas de alteração, mapa do site, RSS e proxy de fotos (`routes/seo.js`, `lib/sitemap.js`, `lib/sitemap-datas.js`, `routes/midia.js`, `lib/midia.js`) | [seo.md](seo.md) |
| Frontend | Views, design system, componentes Alpine e animações (`views/`, `public/js/site.js`, `src/input.css`) | [frontend.md](frontend.md) |
