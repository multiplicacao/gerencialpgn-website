# Módulo: Blog

## Finalidade

Exibe as notícias cadastradas no painel do Big CRM, conta **10** (`BLOG_CONTA`), ligadas ao website **6** (`BLOG_WEBSITE`), em `/blog`.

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
- **Retorno:** `[{ id, nome, slug: '<id>-<slug>', total, ultimaIso }]`, só categorias com notícias. `ultimaIso` = data (`AAAA-MM-DD`) do artigo mais recente da categoria (lastmod no sitemap).

### `buscarNoticia(filtro, id)`
- **Retorno:** `Artigo` + `{ html, indice }`, ou `null`.

### `vizinhasERelacionadas(filtro, noticia)`
- **Retorno:** `{ anterior, proxima, relacionadas }`. As relacionadas são 3, com a mesma categoria primeiro (`categoria <=> ?`).

### `ultimasNoticias(filtro, n = 3)`
- **O que faz:** usada na home. Se der erro, devolve `[]` para a home não cair.

### `todasParaSitemap(filtro)`
- **O que faz:** todas as notícias, sem paginação (sitemap, mapa do site e RSS). Chamada pela fonte `/blog/:idSlug` de `lib/sitemap.js` e por `/feed.xml`.

### `hashesParaSitemap(filtro)`
- **O que faz:** para cada notícia do filtro, o MD5 (calculado em Node; o MySQL do Big CRM não tem `MD5()`) de título, subtítulo, texto, foto e categoria, e a data de cadastro. Serve para detectar artigos editados, já que a tabela não tem data de alteração.
- **Retorno:** `Promise<[{ id, hash, dataIso }]>`.
- **Chamada por:** `conferirArtigos` em `lib/sitemap-datas.js`.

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

## Publicação de artigos pelo repositório (`scripts/publicar-artigos.js`)

Grava em `ferramenta_noticias` os artigos listados em `scripts/artigos/artigos.json` (o corpo de cada um fica num `.html` na mesma pasta).

- **Uso:** `node scripts/publicar-artigos.js` faz só a simulação; `node scripts/publicar-artigos.js --gravar` grava. Usa o `.env` local ou o console do serviço no EasyPanel.
- **O que grava:** conta `BLOG_CONTA` (10), website `BLOG_WEBSITE` (6), `publicar_blog = 1` e categoria `ARTIGOS_CATEGORIA` (padrão "Primavera P6", criada se não existir). O autor é o gestor ativo da conta. As datas ficam às 09:00, de um em um dia para trás, com o primeiro do JSON como o mais recente.
- **Data opcional:** o campo `data` ("AAAA-MM-DD HH:MM:SS") em `artigos.json` fixa a data de publicação.
- **Capa opcional:** o campo `foto` em `artigos.json` grava a capa em `ferramenta_noticias.foto`. Aceita URL do painel (`<PAINEL_URL>/storage/...`, servida por `/midia/...`) ou caminho do próprio site, como `/imagens/blog/<arquivo>.jpg` (arquivo em `public/imagens/blog/`, proporção 16:9). O `head.ejs` e o sitemap tornam o caminho absoluto. Como o arquivo vem do deploy, publique o site antes de gravar o artigo, para a capa não aparecer quebrada.
- **Idempotente:** se um título já existir na conta, ele é ignorado.
- **Sanitização:** o HTML passa pelas mesmas regras do painel antes de gravar.
- Depois de publicados, os artigos podem ser editados normalmente no painel, em Notícias.

Publicados em 2026-12-07 (ids 21 a 24, categoria #2): cronograma em 8 etapas, EAP de obra, caminho crítico e linha de base/atualização.

Publicados em 2026-12-07 com datas de novembro de 2026 (ids 25 a 28, categoria "Planejamento e resultados" #3), sobre o tema "Transforme planejamento em resultados": por que obras bem planejadas custam menos (04/11), planejamento de curto prazo (11/11), gestão de riscos no cronograma (18/11) e relatórios gerenciais (25/11).

Publicados em 2026-12-07 (ids 29 e 30, categoria "Planejamento e resultados"): "Planejamento de obras com método, ferramentas e resultado" (29/11) e "Sua obra no prazo, com controle de verdade" (02/12).

Publicado em 2026-12-08 (id 31, categoria "Primavera P6" #2, data 08/12): "Rede PERT/CPM: o que é e por que ela é a base do planejamento de projetos" (`11-rede-pert-cpm-no-primavera-p6.html`), com a capa `public/imagens/blog/rede-pert-cpm-cronograma-p6.jpg` (2400x1350), que reproduz o layout do cronograma P6 do projeto de exemplo (tabela de atividades com as cores da EAP, Gantt com caminho crítico em vermelho, linha de base e lógica).

Preparados em 2026-12-14, aguardando gravação no banco (a porta 3313 do MySQL recusava conexões externas): "Os 4 tipos de relação no P6 (TI, II, TT e IT)..." (`12-tipos-de-relacao-no-primavera-p6.html`, data 11/12, capa `tipos-de-relacao-primavera-p6.jpg`) e "Lags no cronograma do Primavera P6..." (`13-lags-no-cronograma-primavera-p6.html`, data 14/12, capa `lags-no-cronograma-primavera-p6.jpg`). São os dois primeiros temas da pauta PERT/CPM e Primavera P6. As capas já estão publicadas; falta rodar `node scripts/publicar-artigos.js --gravar`.
