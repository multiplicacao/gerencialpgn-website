# Módulo: Rastreio

## Finalidade

Registra pageviews em `websites_visitas`, que alimentam o painel de visitas do Big CRM. Foi adaptado do saverr-website.

## Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `public/js/rastreio.js` | Cliente: sessão (30 min), visitante, UTMs, envio por `sendBeacon` quando a página fica visível |
| `routes/rastreio.js` | `POST /api/rastreio` → INSERT |
| `lib/origem.js` | Padroniza a origem do acesso (referer + `utm_source`) em `referer_dominio` |

## Rotas

| Método | Rota | Descrição |
|---|---|---|
| POST | `/api/rastreio` | Sempre responde 204 (inclusive para bots, erros e limite) |

## Tabelas usadas

`websites_visitas` (escrita). O `website` vem de `carregarWebsite` e a `conta` de `CRM_CONTA`. Se não houver website na conta, nada é gravado.

## Funções (`routes/rastreio.js`)

- `registrar(req)`: descarta bots (regex, sem `accept-language`), paths inválidos ou `/api` e `/midia`, IPs acima do limite (60/min) e duplicados (mesma sessão + path em 5 s). Depois grava a linha.
- `geolocalizar(req, ip)`: usa os headers da Cloudflare ou `geoip-lite` (sem API externa).
- `ipReal`, `excedeuLimite`, `duplicado`, `texto`, `idAleatorio`, `headerUtf8`, `nomePais`, `dispositivo`, `hostsDoSite`, `semWww`: auxiliares.
- `hostsDoSite(req, paginaUrl)`: hosts que contam como o próprio site (`req.hostname` e o host da `pagina_url` enviada pelo cliente), para não tratar navegação interna como origem.

## Cliente (`public/js/rastreio.js`)

Chaves de armazenamento: `pgn_rastreio_sessao` (sessionStorage) e `pgn_rastreio_visitante` (localStorage).

- **Origem da sessão:** na primeira página da sessão guarda-se o `document.referrer` externo (`origem`, no `sessionStorage`). As páginas seguintes enviam essa origem em `referer`, e não mais um referer interno vazio; assim todas as visualizações da visita são atribuídas ao canal de entrada em vez de aparecerem como "direto".

## Origem do acesso (`lib/origem.js`)

Grava em `websites_visitas.referer_dominio` um nome padronizado, para o painel agrupar por canal.

- `origemDoAcesso({ referer, utmSource, hostsDoSite })`: retorna o nome da origem ou `null` (direto). Usa o domínio do referer externo; sem referer externo, usa o `utm_source`. Chamada por `registrar` em `routes/rastreio.js`. Não lança erro.
- `padronizarHost(host)`: aplica a tabela `REGRAS_HOST` (sem `www.`). Ex.: `google.com.br` e o app Google do Android → `google.com`; `chat.openai.com` → `chatgpt.com`; `l.instagram.com` → `instagram.com`; `t.co` → `x.com`; `lnkd.in` → `linkedin.com`. Hosts desconhecidos ficam como vieram.
- Ferramentas de IA reconhecidas: ChatGPT, Perplexity, Claude, Gemini, Copilot, DeepSeek, Grok, Meta AI, You.com, Phind, Poe, Kagi, Mistral. Para incluir outra, acrescente uma linha em `REGRAS_HOST`.
- `utm_source` sem ponto (`ig`, `google`, `chatgpt`) passa por `APELIDOS_UTM`; valores como `newsletter` ficam em minúsculas.

Limite: quando o site de origem ou o app não envia referer (apps de mensagem, algumas IAs, `noreferrer`) e não há UTM, o acesso continua "direto". Para esses casos, use links com `utm_source`.
