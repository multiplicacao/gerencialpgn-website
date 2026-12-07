# Módulo: Blog

## Finalidade

Exibe as notícias cadastradas no painel do Big CRM, conta **6** (`BLOG_CONTA`), em `/blog`.

## Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `lib/noticias.js` | Consultas, sanitização e formatação |
| `routes/blog.js` | `/blog`, `/blog/:idSlug`, redirect `/artigo/:idSlug` |
| `views/blog/inicio.ejs` | Capa: destaque, grade, chips de categoria, paginação |
| `views/blog/artigo.ejs` | Artigo: índice, compartilhar, anterior/próximo, relacionados |
| `views/partials/card-artigo.ejs` | Card (sem foto, mostra uma capa ilustrada com barras de Gantt) |

## Rotas

| Método | Rota | Descrição |
|---|---|---|
| GET | `/blog` | Página 1 sem filtro: 1 destaque + 9 na grade. Com filtro ou página > 1: 9 por página |
| GET | `/blog/:id-slug` | Artigo; slug diferente → 301 |
| GET | `/artigo/:idSlug` | 301 → `/blog/:idSlug` |

## Tabelas usadas

`ferramenta_noticias`, `ferramenta_noticias_categorias` (leitura).

## Filtro (`app.locals.blog`)

`{ conta, website, soPublicadas }`, aplicado por `filtroBase` em todas as consultas.

## Funções (`lib/noticias.js`)

### `listarNoticias(filtro, { busca, categoria, limite, deslocamento })`
- **O que faz:** lista paginada (ordem `data_cadastro DESC, id DESC`) e total. A busca usa `LIKE` em título, subtítulo e texto, com escape de `%`, `_` e `\`.
- **Retorno:** `{ noticias: Artigo[], total }`

### `listarCategorias(filtro)`
- **Retorno:** `[{ id, nome, slug: '<id>-<slug>', total }]`, só categorias com notícias.

### `buscarNoticia(filtro, id)`
- **Retorno:** `Artigo` + `{ html, indice }`, ou `null`.

### `vizinhasERelacionadas(filtro, noticia)`
- **Retorno:** `{ anterior, proxima, relacionadas }`. As relacionadas são 3, com a mesma categoria primeiro (`categoria <=> ?`).

### `ultimasNoticias(filtro, n = 3)`
- **O que faz:** usada na home. Se der erro, devolve `[]` para a home não cair.

### `todasParaSitemap(filtro)`
- **O que faz:** todas as notícias, sem paginação (sitemap e RSS).

### `conteudoArtigo(conteudo)`
- **O que faz:** se for HTML, sanitiza com as mesmas regras do painel (`OPCOES_SANITIZE`: só formatação, sem links, scripts ou imagens). Se for texto puro, chama `htmlDeTextoPuro`. Remove parágrafos vazios e adiciona `id` nos `<h2>`.
- **Retorno:** `{ html, indice: [{ id, texto }] }`

### `htmlDeTextoPuro(texto)`
- **O que faz:** converte o texto antigo de textarea. Linha curta sem pontuação final vira `<h2>`, linhas começando com `-`, `•` ou `*` viram `<ul>`, e URLs viram links (`nofollow`).

### `apresentar(row)`
- **Retorno:** `Artigo = { id, titulo, subtitulo, foto (/midia/...), categoria {id,nome}, url, slug, data, dataIso, dataExtenso, dataCurta, resumo, leitura }`

### Auxiliares
`slugify`, `partesData`, `dataExtenso`, `dataCurta`, `textoPuro` (remove tags e decodifica entidades), `resumo` (170 caracteres, cortando em palavra), `minutosLeitura` (cerca de 200 palavras/min; desconta 15% no HTML), `escapar`, `linkificar`, `filtroBase`, `filtroBusca`.

## Observações

- Sem banco, `/blog` mostra "Não conseguimos carregar os artigos" (`erroBanco`) e o artigo responde 500.
- A barra de progresso do cabeçalho mede a leitura do artigo (`data-artigo`), e o índice destaca a seção em leitura (`data-indice`).
