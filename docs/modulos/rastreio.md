# Módulo: Rastreio

## Finalidade

Registra pageviews em `websites_visitas`, que alimentam o painel de visitas do Big CRM. Foi adaptado do saverr-website.

## Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `public/js/rastreio.js` | Cliente: sessão (30 min), visitante, UTMs, envio por `sendBeacon` quando a página fica visível |
| `routes/rastreio.js` | `POST /api/rastreio` → INSERT |

## Rotas

| Método | Rota | Descrição |
|---|---|---|
| POST | `/api/rastreio` | Sempre responde 204 (inclusive para bots, erros e limite) |

## Tabelas usadas

`websites_visitas` (escrita). O `website` vem de `carregarWebsite` e a `conta` de `CRM_CONTA`. Se não houver website na conta, nada é gravado.

## Funções (`routes/rastreio.js`)

- `registrar(req)`: descarta bots (regex, sem `accept-language`), paths inválidos ou `/api` e `/midia`, IPs acima do limite (60/min) e duplicados (mesma sessão + path em 5 s). Depois grava a linha.
- `geolocalizar(req, ip)`: usa os headers da Cloudflare ou `geoip-lite` (sem API externa).
- `ipReal`, `excedeuLimite`, `duplicado`, `texto`, `idAleatorio`, `headerUtf8`, `nomePais`, `dispositivo`, `dominioReferer`, `semWww`: auxiliares.

## Cliente (`public/js/rastreio.js`)

Chaves de armazenamento: `pgn_rastreio_sessao` (sessionStorage) e `pgn_rastreio_visitante` (localStorage).
