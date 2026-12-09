# Módulo: SEO e mídia

## Finalidade

Ajuda os buscadores a encontrar e indexar o site (robots, sitemaps, RSS, metadados) e serve as fotos do painel pelo domínio do site.

## Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `routes/seo.js` | `/robots.txt`, `/sitemap.xml`, `/sitemap-paginas.xml`, `/sitemap-blog.xml`, `/mapa-do-site`, `/feed.xml` |
| `lib/sitemap.js` | Descobre as páginas nas rotas do Express, lista as URLs dinâmicas e gera o XML |
| `lib/sitemap-datas.js` | Detecta alterações por hash do conteúdo e guarda o `lastmod` de páginas, cursos e artigos |
| `lib/conteudo/sitemap-datas.json` | Datas de alteração das páginas e cursos (versionado; gerado por `npm run sitemap`) |
| `scripts/atualizar-sitemap.js` | `npm run sitemap`: renderiza páginas e cursos e atualiza o JSON acima |
| `.githooks/pre-commit` | Roda `npm run sitemap` antes de cada commit que mexe no site e inclui o JSON no commit |
| `scripts/instalar-hooks.js` | `git config core.hooksPath .githooks` (script `prepare`, roda no `npm install`) |
| `views/paginas/mapa-do-site.ejs` | Mapa do site em HTML (link "Mapa do site" no rodapé) |
| `lib/midia.js` | `urlMidia(url)`: URL do storage do painel → `/midia/...` |
| `routes/midia.js` | `GET /midia/*`: proxy das imagens do painel |
| `views/partials/head.ejs` | title, description, canonical, Open Graph, Twitter, RSS |

## Rotas

| Método | Rota | Descrição |
|---|---|---|
| GET | `/robots.txt` | Permite tudo menos `/api/` e `/contato/obrigado`; aponta `/sitemap.xml` |
| GET | `/sitemap.xml` | Índice de sitemaps → `sitemap-paginas.xml` e `sitemap-blog.xml`, cada um com o maior `lastmod` das suas URLs |
| GET | `/sitemap-paginas.xml` | Páginas fixas (descobertas nas rotas) + páginas dos cursos e dos nichos, com `lastmod` da última alteração |
| GET | `/sitemap-blog.xml` | Todos os artigos (`lastmod` = última edição detectada ou `data_cadastro`, `<image:image>` com a foto) + páginas das categorias |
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

## Datas de alteração (`lastmod`)

Rotina em `lib/sitemap-datas.js`. A data muda só quando o conteúdo muda de fato, comparando hashes MD5:

| O quê | Como é medido | Onde a data fica | Quando é conferido |
|---|---|---|---|
| Páginas fixas e cursos | `<main>` renderizado, sem os trechos entre `<!--sitemap:ignorar-->` e `<!--/sitemap:ignorar-->`, espaços normalizados | `lib/conteudo/sitemap-datas.json` (Git) | `npm run sitemap`, hook de pre-commit e ao iniciar o servidor |
| Artigos do blog | título, subtítulo, texto, foto e categoria (`hashesParaSitemap`) | `SITEMAP_DADOS` (padrão `dados/sitemap-datas.json`, fora do Git) | ao iniciar o servidor e a cada `SITEMAP_INTERVALO_MIN` (padrão 60) |

- **Página ou curso alterado:** ao commitar algo em `views/`, `routes/`, `lib/` ou `public/js/`, o hook `.githooks/pre-commit` roda `npm run sitemap`. Ele sobe o app numa porta livre, renderiza cada URL do `sitemap-paginas.xml`, grava a data de hoje nas que mudaram e adiciona o JSON ao commit. Para pular uma vez: `SITEMAP_HOOK=0 git commit ...`. O hook mede a cópia de trabalho, não só o que está em stage.
- **Esqueceu o script?** Ao iniciar, o servidor mede as páginas de novo. Página com hash diferente do JSON recebe a data do dia (guardada em `SITEMAP_DADOS`) e o console avisa ("Sitemap: N página(s) alterada(s) sem npm run sitemap").
- **Artigo editado no painel:** a tabela não tem data de alteração; o servidor guarda o hash de cada artigo e, se mudar, o `lastmod` vira a data do dia. Artigo visto pela primeira vez fica com `data_cadastro`.
- **Home, `/blog` e `/mapa-do-site`:** listam artigos, então o `lastmod` é o maior entre a data da página e a do artigo mais recente. O mapa do site não é medido (é todo dinâmico) e segue a URL mais recente do site.
- **Trecho dinâmico novo numa página** (ex.: lista de artigos num curso): envolva-o em `<!--sitemap:ignorar-->` … `<!--/sitemap:ignorar-->`, senão cada artigo novo mudaria a data da página. Pelo mesmo motivo os ids das views vêm de `idUnico()` (sequencial por página), nunca de `Math.random()`.
- **Persistência no servidor:** o container do EasyPanel perde `dados/` a cada deploy. Sem volume, as datas de páginas e cursos continuam certas (vêm do JSON versionado), mas as edições de artigos já detectadas se perdem e esses artigos voltam a `data_cadastro`. Para guardar, monte um volume em `/app/dados` (ou aponte `SITEMAP_DADOS` para um caminho num volume).

## Funções (`lib/sitemap-datas.js`)

### `hashHtml(html)`
- **O que faz:** MD5 do trecho entre `<main` e `</main>`, sem as regiões `<!--sitemap:ignorar-->…<!--/sitemap:ignorar-->` e com espaços normalizados.
- **Retorno:** `string` (hex).

### `medirPaginas(origem, urls)`
- **O que faz:** busca cada URL em `origem` (o próprio servidor, `http://127.0.0.1:<porta>`) e calcula `hashHtml`. Pula `/mapa-do-site` e URLs que não respondem 200 (com aviso no console).
- **Retorno:** `Promise<{ [url]: hash }>`.
- **Chamada por:** `atualizarArquivoPaginas`, `conferirPaginas`.

### `atualizarArquivoPaginas(app, origem)`
- **O que faz:** mede as URLs de `urlsPaginas`, compara com `lib/conteudo/sitemap-datas.json`, grava a data de hoje nas alteradas e remove as que sumiram.
- **Retorno:** `Promise<{ alteradas: string[], removidas: string[], total }>`.
- **Chamada por:** `scripts/atualizar-sitemap.js` (`npm run sitemap`, pre-commit).

### `conferirPaginas(app, origem)`
- **O que faz:** no servidor, mede as páginas e registra em `SITEMAP_DADOS` (data de hoje) as que divergem do JSON versionado. As que voltaram a bater saem do registro.
- **Retorno:** `Promise<string[]>` (URLs alteradas agora).
- **Chamada por:** `iniciar`.

### `conferirArtigos(app)`
- **O que faz:** compara `hashesParaSitemap` com os hashes guardados. Artigo novo → `data_cadastro`; hash diferente → hoje; artigo apagado sai do registro.
- **Retorno:** `Promise<{ novos, editados: number[], apagados }>`.
- **Erros:** banco fora → rejeita; `iniciar` registra no console e tenta de novo no próximo intervalo.
- **Chamada por:** `iniciar`.

### `iniciar(app, porta)`
- **O que faz:** 3 s depois de o servidor subir, roda `conferirPaginas` e `conferirArtigos` e grava `SITEMAP_DADOS`; repete `conferirArtigos` a cada `SITEMAP_INTERVALO_MIN` minutos (mínimo 5). Timers com `unref`.
- **Chamada por:** `app.js` (callback do `listen`, só quando executado com `node app.js`).

### `dataPagina(url)` / `dataArtigo(id)`
- **O que faz:** `lastmod` da página/curso (maior entre o JSON versionado e o registro do servidor) e do artigo (última edição detectada).
- **Retorno:** `'AAAA-MM-DD'` ou `null`.
- **Chamada por:** `lib/sitemap.js` (`urlsPaginas` e fontes de `FONTES`).

### `maior(...datas)` / `hoje()`
- **O que faz:** a maior data `AAAA-MM-DD` ignorando vazias / a data de hoje no fuso de Brasília.

## Funções (`lib/sitemap.js`)

### `rotasGet(app)`
- **O que faz:** percorre `app._router.stack` (e os routers montados nele) e separa as rotas GET em fixas e com parâmetro. Filtra `EXCLUIDAS`, os prefixos `/api/`, `/midia/`, `/sitemap` e caminhos com extensão. Põe `/` primeiro e `/mapa-do-site` por último. Avisa no console sobre rotas com parâmetro sem fonte. O resultado fica em memória (as rotas não mudam com o servidor rodando).
- **Parâmetros:** `app` (Express).
- **Retorno:** `{ paginas: string[], comParametro: string[] }`.
- **Chamada por:** `urlsPaginas`, `urlsBlog` (via `listarFonte`).

### `urlsPaginas(app)`
- **O que faz:** páginas fixas (com título) + URLs das fontes marcadas `sitemap: 'paginas'` (cursos), com `lastmod` de `dataPagina`. `/` e `/blog` ficam com o maior entre a data da página e a do artigo mais recente; `/mapa-do-site`, com a maior data de todas as URLs.
- **Retorno:** `Promise<[{ url, titulo, lastmod? }]>`.
- **Erros:** se o banco falhar, sai sem `lastmod` (a falha é registrada no console e a lista é gerada mesmo assim).
- **Chamada por:** `GET /sitemap-paginas.xml`, `GET /mapa-do-site`.

### `urlsBlog(app)`
- **O que faz:** artigos (fonte `/blog/:idSlug`, via `todasParaSitemap`) e categorias (`listarCategorias`, URL `/blog?categoria=<id>-<slug>`, `lastmod` = artigo mais recente da categoria).
- **Retorno:** `Promise<{ artigos: [{ url, titulo, lastmod, publicado, imagem }], categorias: [{ url, titulo, lastmod, total }] }>`. `lastmod` = maior entre `dataArtigo(id)` e `data_cadastro`; `publicado` = `data_cadastro` (data exibida no mapa do site).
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
- A tabela de notícias não tem data de atualização: a edição de um artigo é detectada por hash (ver "Datas de alteração") em até `SITEMAP_INTERVALO_MIN` minutos.
