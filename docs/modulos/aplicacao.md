# Módulo: Aplicação

## Finalidade

Sobe o Express, define os dados globais das views e a ordem dos middlewares e rotas.

## Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `app.js` | Configuração do Express, `app.locals`, rotas, 404/500 |
| `db.js` | Pool `mysql2/promise` do Big CRM (avisa se faltar `DB_HOST`/`DB_USER`/`DB_NAME`) |
| `lib/empresa.js` | Nome, slogan, contatos e redes (vindos do ambiente) |
| `lib/icones.js` | Biblioteca de ícones SVG |

## `app.locals` (disponíveis em todas as views)

| Nome | Conteúdo |
|---|---|
| `conta` | `CRM_CONTA` (padrão 10) |
| `websiteId` | `WEBSITE_ID` ou `null` |
| `blog` | `{ conta: BLOG_CONTA (10), website: BLOG_WEBSITE (6), soPublicadas: BLOG_SO_PUBLICADAS === '1' }` |
| `empresa` | `lib/empresa.js` |
| `svg` | função de ícones |
| `interesses`, `perfis` | opções dos formulários (`lib/leads.js`) |
| `checkoutUrl` | `CHECKOUT_URL` sem `/` no fim (padrão `https://checkout.gerencialpgn.com.br`) |
| `cursosMenu` | resumo dos cursos para o menu e o rodapé |
| `versaoCss`, `versaoJs` | hash MD5 de `style.css`/`site.js` (cache busting) |

`res.locals.caminho` (path atual), `res.locals.idUnico` e `res.locals.site` (website) são definidos por requisição.

`idUnico()` devolve `1`, `2`, `3`… (base 36) a cada chamada na mesma página. É usado nos ids de `form-lead.ejs` e nos gradientes de `capa-curso.ejs` no lugar de `Math.random()`: o mesmo conteúdo gera o mesmo HTML, condição para o hash das datas do sitemap ([seo.md](seo.md)).

## Inicialização

`app.js` exporta o `app`. Só quando executado direto (`node app.js`) ele chama `listen` e, em seguida, `iniciar(app, porta)` de `lib/sitemap-datas.js` (rotina das datas do sitemap). `scripts/atualizar-sitemap.js` importa o `app` e o sobe numa porta livre.

## Ordem dos middlewares

1. `express.static('public')` (cache de 1 dia em produção)
2. `routes/rastreio` (parser JSON próprio de 4 KB) e `routes/midia`
3. `caminho` → `middlewareWebsite` → `seo`, `inicio`, `cursos`, `servicos`, `materiais`, `blog`, `contato`
4. 404 → `erros/404`; erro → `erros/500`

## Funções

### `hashArquivo(rel)`

- **Arquivo:** `app.js`
- **O que faz:** devolve os 10 primeiros caracteres do MD5 do arquivo (relativo à raiz). Se não conseguir ler, usa `Date.now()`.
- **Retorno:** `string`

### `svg(nome, classe, espessura)`

- **Arquivo:** `lib/icones.js`
- **O que faz:** monta um `<svg>` 24×24 de traço com o ícone `ICONES[nome]`.
- **Parâmetros:** `nome` (chave em `ICONES`), `classe` (padrão `h-6 w-6`), `espessura` (padrão 1.8)
- **Retorno:** HTML (usar com `<%-`)

## Dependências

express, ejs, dotenv, mysql2.
