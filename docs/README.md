# Documentação — Gerencial PGN Website

Site institucional da Gerencial PGN (cursos, treinamento in company, consultoria, mentoria, materiais e blog sobre planejamento e controle de obras com Oracle Primavera P6), conectado ao banco do **Big CRM**.

Esta pasta é **versionada no Git**, mas **não vai para o servidor web**: está em `.dockerignore` (ver [Deploy](#deploy)).

## Índice

| Documento | Conteúdo |
|---|---|
| [mapa-de-navegacao.md](mapa-de-navegacao.md) | Páginas, rotas, menus e fluxos |
| [arquitetura-banco-de-dados.md](arquitetura-banco-de-dados.md) | Tabelas do Big CRM lidas e gravadas pelo site |
| [modulos/](modulos/README.md) | Um arquivo por módulo, com cada função |

## Visão geral

- **Stack:** Node.js 20+ · Express 4 · EJS · Tailwind CSS 3 (build para `public/css/style.css`) · Alpine.js 3 + plugin Collapse (CDN) · MySQL (`mysql2`) · `sanitize-html`.
- **Mesma arquitetura do `saverr-website`**, com estas diferenças:
  - conta do site e dos leads: **10** (`CRM_CONTA`);
  - blog com as notícias da conta **10** ligadas ao website **6** (`BLOG_CONTA`, `BLOG_WEBSITE`), em `/blog`;
  - o website é encontrado pela conta (não precisa de `WEBSITE_ID`);
  - o texto das notícias é HTML do editor rico do painel, sanitizado de novo ao exibir.
- **Sem login.** Os formulários gravam lead no Big CRM, e o rastreio grava pageviews.

## Estrutura de pastas

```
app.js                 Express: locals, middlewares e rotas
db.js                  pool MySQL do Big CRM
lib/                   regras e acesso a dados
  website.js           registro do site (tabela websites)
  noticias.js          blog (ferramenta_noticias)
  leads.js             formulários → crm_leads / crm_negocios
  midia.js             URLs das fotos do painel → /midia
  empresa.js           contatos e redes (variáveis de ambiente)
  icones.js            ícones SVG
  sitemap.js           URLs e XML dos sitemaps
  sitemap-datas.js     datas de alteração (lastmod) por hash do conteúdo
  conteudo/            textos fixos: cursos, materiais, home/serviços, sitemap-datas.json
routes/                uma rota por arquivo (ver mapa de navegação)
views/
  partials/            head, header, footer, logo, cards, formulários
  ilustracoes/         cenas SVG animadas (obra, Gantt, capas de curso)
  paginas/             home, cursos, in company, consultoria, mentoria, materiais, contato
  blog/                capa e artigo
  erros/               404 e 500
public/imagens/marca/  logotipo (versões para fundo claro e escuro)
public/imagens/blog/   capas dos artigos publicados pelo repositório (campo `foto`)
public/js/site.js      componentes Alpine e animações
public/js/rastreio.js  pageviews → /api/rastreio
scripts/               publicar-artigos.js + artigos/ (artigos do blog em HTML),
                       atualizar-sitemap.js (npm run sitemap), instalar-hooks.js
.githooks/pre-commit   atualiza as datas do sitemap antes de cada commit
dados/                 datas do sitemap detectadas pelo servidor (fora do Git)
src/input.css          fonte do Tailwind (design system)
tailwind.config.js     paleta pgn-* (vinho #741112)
```

## Variáveis de ambiente

Ver `.env.example`. Principais:

| Variável | Padrão | Uso |
|---|---|---|
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS`, `DB_NAME` | — | MySQL do Big CRM |
| `CRM_CONTA` | `10` | Conta do site, rastreio e leads |
| `WEBSITE_ID` | vazio | Id em `websites`; vazio = primeiro website da conta |
| `BLOG_CONTA` | `10` (ou `CRM_CONTA`) | Conta das notícias do blog. A conta 6 é de outro cliente (Bee) |
| `BLOG_WEBSITE` | `6` | Só notícias desse website (`ferramenta_noticias.website`); `0` desliga o filtro |
| `BLOG_SO_PUBLICADAS` | `0` | `1` = só notícias com `publicar_blog = 1` |
| `CHECKOUT_URL` | `https://checkout.gerencialpgn.com.br` | Endereço do checkout; os botões de compra levam para `/comprar?cursos=<ids>` |
| `LEAD_FUNIL`, `LEAD_ETAPA` | vazio | Se os dois estiverem definidos, cada formulário também abre um negócio |
| `PAINEL_URL` | `https://painel.bigcrm.app.br` | Origem das fotos (proxy `/midia`) |
| `SITEMAP_DADOS` | `dados/sitemap-datas.json` | Arquivo onde o servidor guarda hashes e datas de artigos (e páginas alteradas fora do script). Em produção, apontar para um volume |
| `SITEMAP_INTERVALO_MIN` | `60` | Intervalo (min, mínimo 5) da verificação de artigos editados |
| `EMPRESA_EMAIL`, `EMPRESA_WHATSAPP`, `EMPRESA_LINKEDIN`, `EMPRESA_YOUTUBE`, `EMPRESA_INSTAGRAM` | vazio | Contatos exibidos (vazio = oculto) |

## Rodar localmente

```bash
npm install
cp .env.example .env   # preencher DB_*
npm run dev            # Tailwind em watch + node --watch
npm run sitemap        # atualiza as datas (lastmod) de páginas e cursos no sitemap
```

O `npm install` ativa o hook `.githooks/pre-commit` (`core.hooksPath`), que roda `npm run sitemap` sozinho antes de cada commit que mexe no site. Ver [modulos/seo.md](modulos/seo.md#datas-de-alteração-lastmod).

Sem banco, o site continua no ar: usa título e descrição padrão, mostra o blog vazio e os formulários respondem com erro 503.

## Design e animações

- Paleta `pgn-*` em `tailwind.config.js`, com componentes (`.botao-primario`, `.cartao`, `.campo`, `.artigo-conteudo` etc.) em `src/input.css`.
- Fontes: Sora (títulos) e Inter (texto).
- Animações (todas respeitam `prefers-reduced-motion`):
  - `data-revelar`: elementos que aparecem ao rolar;
  - `data-gantt` e `.gantt-barra`: barras de cronograma que crescem;
  - `data-desenhar` e `.traco-desenho`: linhas SVG que se desenham;
  - `data-inclinar`: efeito 3D que segue o mouse;
  - `data-parallax`: parallax;
  - `data-contador`: números que contam até o valor;
  - guindastes animados em `views/ilustracoes/cenario-obra.ejs`.
- Imagens: as capas são ilustrações SVG. Para usar foto, preencha `imagem` em `lib/conteudo/cursos.js` ou `lib/conteudo/nichos.js`.

## Convenções

- Escrever em português, inclusive os nomes de funções e variáveis.
- Toda função, rota, tabela ou página nova é documentada **no mesmo commit** (ver `CLAUDE.md`).
- Um arquivo por módulo em `docs/modulos/`, a partir de [modulos/_template-modulo.md](modulos/_template-modulo.md).

## Deploy

Docker (`Dockerfile`), igual ao saverr-website no EasyPanel: `npm ci` → `npm run build` → `npm prune --omit=dev` → `node app.js`. O `.dockerignore` exclui `docs/`, `CLAUDE.md`, `.githooks` e `dados`. Para não perder as edições de artigos detectadas entre deploys, monte um volume em `/app/dados` no EasyPanel (ver [modulos/seo.md](modulos/seo.md)). Qualquer outro processo de deploy precisa manter essa exclusão.
