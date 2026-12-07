# Módulo: SEO e mídia

## Finalidade

Ajuda os buscadores a encontrar e indexar o site (robots, sitemaps, RSS, metadados) e serve as fotos do painel pelo domínio do site.

## Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `routes/seo.js` | `/robots.txt`, `/sitemap.xml`, `/sitemap-paginas.xml`, `/sitemap-blog.xml`, `/mapa-do-site`, `/feed.xml` |
| `lib/sitemap.js` | Descobre as páginas nas rotas do Express, lista as URLs dinâmicas e gera o XML |
| `views/paginas/mapa-do-site.ejs` | Mapa do site em HTML (link "Mapa do site" no rodapé) |
| `lib/midia.js` | `urlMidia(url)`: URL do storage do painel → `/midia/...` |
| `routes/midia.js` | `GET /midia/*`: proxy das imagens do painel |
| `views/partials/head.ejs` | title, description, canonical, Open Graph, Twitter, RSS |

## Rotas

| Método | Rota | Descrição |
|---|---|---|
| GET | `/robots.txt` | Permite tudo menos `/api/` e `/contato/obrigado`; aponta `/sitemap.xml` |
| GET | `/sitemap.xml` | Índice de sitemaps → `sitemap-paginas.xml` e `sitemap-blog.xml`, com `lastmod` do artigo mais recente |
| GET | `/sitemap-paginas.xml` | Páginas fixas (descobertas nas rotas) + páginas dos cursos e dos nichos |
| GET | `/sitemap-blog.xml` | Todos os artigos (`lastmod` = `data_cadastro`, `<image:image>` com a foto) + páginas das categorias |
| GET | `/mapa-do-site` | As mesmas URLs em HTML: páginas, cursos, nichos, categorias e artigos com data |
| GET | `/feed.xml` | RSS com os 30 artigos mais recentes (pubDate em -03:00) |
| GET | `/midia/*` | Busca `<PAINEL_URL>/storage/<caminho>` e repassa, só para imagens |

Os sitemaps saem com `Cache-Control: public, max-age=900` (buscadores e proxies podem guardar por até 15 minutos). No servidor nada fica em cache: cada acesso consulta o banco.

## Atualização automática

- **Página nova:** qualquer `router.get('/caminho')` sem parâmetro, montado na raiz do app, entra no `sitemap-paginas.xml` e no `/mapa-do-site` sem mexer em lista nenhuma. Para deixar uma rota de fora (página de confirmação, arquivo, API), coloque-a em `EXCLUIDAS` em `lib/sitemap.js`. O título no mapa HTML vem de `TITULOS`; sem entrada, é derivado do caminho (`/nova-pagina` → "Nova pagina").
- **Rota com parâmetro nova** (ex.: `/eventos/:slug`): precisa de uma fonte em `FONTES` que liste as URLs reais. Sem fonte, o servidor avisa no console no primeiro acesso a um sitemap, e a rota não entra. Redirecionamentos com parâmetro ficam em `IGNORADAS`.
- **Curso novo:** basta incluí-lo em `lib/conteudo/cursos.js`.
- **Nicho novo:** basta incluí-lo em `lib/conteudo/nichos.js` (fonte `/nichos/:slug`).
- **Artigo novo:** cadastrado no painel (conta 10, website 6), aparece no próximo acesso ao `sitemap-blog.xml`, com a capa do blog (`/blog`), a home e o índice ganhando o novo `lastmod`. Artigo apagado sai sozinho.

## Funções (`lib/sitemap.js`)

### `rotasGet(app)`
- **O que faz:** percorre `app._router.stack` (e os routers montados nele) e separa as rotas GET em fixas e com parâmetro. Filtra `EXCLUIDAS`, os prefixos `/api/`, `/midia/`, `/sitemap` e caminhos com extensão. Põe `/` primeiro e `/mapa-do-site` por último. Avisa no console sobre rotas com parâmetro sem fonte. O resultado fica em memória (as rotas não mudam com o servidor rodando).
- **Parâmetros:** `app` (Express).
- **Retorno:** `{ paginas: string[], comParametro: string[] }`.
- **Chamada por:** `urlsPaginas`, `urlsBlog` (via `listarFonte`).

### `urlsPaginas(app)`
- **O que faz:** páginas fixas (com título) + URLs das fontes marcadas `sitemap: 'paginas'` (cursos). `/` e `/blog` recebem o `lastmod` do artigo mais recente.
- **Retorno:** `Promise<[{ url, titulo, lastmod? }]>`.
- **Erros:** se o banco falhar, sai sem `lastmod` (a falha é registrada no console e a lista é gerada mesmo assim).
- **Chamada por:** `GET /sitemap-paginas.xml`, `GET /mapa-do-site`.

### `urlsBlog(app)`
- **O que faz:** artigos (fonte `/blog/:idSlug`, via `todasParaSitemap`) e categorias (`listarCategorias`, URL `/blog?categoria=<id>-<slug>`, `lastmod` = artigo mais recente da categoria).
- **Retorno:** `Promise<{ artigos: [{ url, titulo, lastmod, imagem }], categorias: [{ url, titulo, lastmod, total }] }>`.
- **Erros:** banco fora → listas vazias (registrado no console).
- **Chamada por:** `GET /sitemap.xml`, `GET /sitemap-blog.xml`, `GET /mapa-do-site`.

### `urlset(base, itens)` / `indice(base, sitemaps)`
- **O que faz:** monta o XML `<urlset>` (com o namespace de imagens do Google) e o `<sitemapindex>`. URLs relativas recebem `base` (`res.locals.site.url`).
- **Retorno:** string XML.

### `maisRecente(itens)`
- **Retorno:** o maior `lastmod` (`AAAA-MM-DD`) da lista, ou `null`.

### `xml(s)`
- **O que faz:** escapa texto para XML (também usado pelo feed RSS).

## Mídia e metadados

- `urlMidia(url)`: reescreve as URLs do painel. Qualquer outra URL volta inalterada.
- Proxy: bloqueia `..`, dotfiles e extensões que não são de imagem. Trata 302 do painel como 404, define cache de 7 dias e CSP `sandbox` (protege contra SVG com script).
- `head.ejs`: o título fica `"<titulo> | <site.titulo>"`, a canonical é `site.url + canonical`, e `noindex` aparece na busca do blog, no obrigado e nos erros. O `og:image` vem da foto do artigo, quando existe.

## Tabelas usadas

`ferramenta_noticias`, `ferramenta_noticias_categorias` (leitura, via `lib/noticias.js`). Ver [arquitetura do banco](../arquitetura-banco-de-dados.md).

## Observações

- No Google Search Console, envie só `https://<domínio>/sitemap.xml`; os dois sitemaps filhos são lidos a partir do índice.
- O domínio vem de `url_dominio` do website no Big CRM (`res.locals.site.url`).
- A tabela de notícias não tem data de atualização: editar um artigo não muda o `lastmod`.
