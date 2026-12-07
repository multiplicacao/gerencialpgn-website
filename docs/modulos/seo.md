# Módulo: SEO e mídia

## Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `routes/seo.js` | `/robots.txt`, `/sitemap.xml`, `/feed.xml` |
| `lib/midia.js` | `urlMidia(url)`: URL do storage do painel → `/midia/...` |
| `routes/midia.js` | `GET /midia/*`: proxy das imagens do painel |
| `views/partials/head.ejs` | title, description, canonical, Open Graph, Twitter, RSS |

## Rotas

| Método | Rota | Descrição |
|---|---|---|
| GET | `/robots.txt` | Permite tudo menos `/api/`; aponta o sitemap |
| GET | `/sitemap.xml` | Páginas fixas, cursos e artigos (se o banco falhar, sai sem os artigos) |
| GET | `/feed.xml` | RSS com os 30 artigos mais recentes (pubDate em -03:00) |
| GET | `/midia/*` | Busca `<PAINEL_URL>/storage/<caminho>` e repassa, só para imagens |

## Funções

- `xml(s)`: escapa texto para XML.
- `urlMidia(url)`: reescreve as URLs do painel. Qualquer outra URL volta inalterada.
- Proxy: bloqueia `..`, dotfiles e extensões que não são de imagem. Trata 302 do painel como 404, define cache de 7 dias e CSP `sandbox` (protege contra SVG com script).

## Metadados (head.ejs)

O título fica `"<titulo> | <site.titulo>"`, a canonical é `site.url + canonical`, e `noindex` aparece na busca do blog, no obrigado e nos erros. O `og:image` vem da foto do artigo, quando existe.
