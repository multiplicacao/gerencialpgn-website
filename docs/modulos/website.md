# Módulo: Website

## Finalidade

Carrega o registro do site na tabela `websites` do Big CRM (título, descrição, domínio e id), usado no `<head>`, no SEO e no rastreio.

## Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `lib/website.js` | Consulta com cache e middleware |

## Tabelas usadas

- `websites` (leitura). Ver [arquitetura do banco](../arquitetura-banco-de-dados.md).

## Funções

### `carregarWebsite(conta, id)`

- **O que faz:** com `id`, busca `websites` por id e conta. Sem `id`, busca o primeiro website da conta (`status DESC, id ASC`). Garante que a URL tenha `https://` e não termine com `/`.
- **Parâmetros:** `conta` (number), `id` (number ou `null`)
- **Retorno:** `Promise<{ id, nome, titulo, descricao, url }>`
- **Cache:** 5 minutos. Se o banco falhar, usa o último valor bom (ou `PADRAO`) e tenta de novo em 30 s.
- **Chamada por:** `middlewareWebsite`, `routes/rastreio.js`

### `middlewareWebsite(req, res, next)`

- **O que faz:** define `res.locals.site` para as views.

### `PADRAO`

Valores de fallback: título "Gerencial PGN", URL `https://www.gerencialpgn.com.br`. Também é usado pelo handler de erro 500.
