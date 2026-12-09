# Mapa de navegação

## Diagrama

```mermaid
flowchart TD
    H[Home /] --> C[/cursos]
    C --> C1[/cursos/oracle-primavera-p6]
    C --> C2[/cursos/planejamento-de-obras-na-pratica]
    C --> C3[/cursos/controle-de-prazos-custos-e-recursos]
    H --> CO[/consultoria]
    H --> ME[/mentoria]
    H --> IC
    H -.->|menu mobile, rodapé e seção quem somos| QS[/quem-somos]
    H -->|seção #nichos| N[/nichos/:slug]
    N -.->|cursos, mentoria, in company| C & ME & IC
    CO -.->|nichos de atuação| N
    CO -.->|seção quem somos| QS
    ME -.->|nichos de atuação| N
    ME -.->|seção quem somos| QS
    C -->|card in company| IC[/in-company]
    C1 & C2 & C3 -.->|Comprar| CK[checkout /comprar?cursos=id]
    H --> MA[/materiais]
    H --> B[/blog]
    B --> BA[/blog/:id-slug]
    H --> CT[/contato]
    CT -->|POST sem JS| OB[/contato/obrigado]
    C1 & CO & ME & IC & MA & CT -.->|form via fetch| API[(POST /contato → lead conta 10)]
    H & B -.->|newsletter| NL[(POST /newsletter → lead conta 10)]
    H -.->|rodapé| MS[/mapa-do-site]
    SM[(/sitemap.xml)] --> SP[(/sitemap-paginas.xml)] & SB[(/sitemap-blog.xml)]
```

## Páginas e rotas

| Método | Rota | Página / resposta | Arquivo da rota | View |
|---|---|---|---|---|
| GET | `/` | Home: banner com 3 slides, serviços, cursos, carrossel dos nichos em que o P6 é padrão (`#nichos`, mineração primeiro), benefícios, consultoria/mentoria, materiais, últimos do blog, newsletter, quem somos (introdução, números e letreiro com as marcas dos clientes) | `routes/inicio.js` | `paginas/inicio.ejs` |
| GET | `/cursos` | Vitrine de cursos + card in company (→ `/in-company`) | `routes/cursos.js` | `paginas/cursos.ejs` |
| GET | `/cursos/:slug` | Página do curso com botão de compra (→ checkout) e formulário "Tire suas dúvidas" (404 se o slug não existir) | `routes/cursos.js` | `paginas/curso.ejs` |
| GET | `/nichos/:slug` | Nicho em que o P6 é padrão (óleo e gás, energia, mineração e siderurgia, paradas, infraestrutura): obras típicas, contexto, exigências do cliente, desafios, como o P6 ajuda, indicadores, como a Gerencial PGN ajuda (cursos, mentoria, in company) e outros nichos. 404 se o slug não existir; migalha "Nichos" → `/#nichos` | `routes/nichos.js` | `paginas/nicho.ejs` |
| GET | `/quem-somos` | Quem somos: números, a Gerencial PGN, propósito, missão, visão e valores, fundador (Pedro Gariglio Neto), empresas e projetos em que atuou (marcas) e linha do tempo da trajetória | `routes/institucional.js` | `paginas/quem-somos.ejs` |
| GET | `/consultoria` | Método, resultados que o P6 ajuda a gerar (com os recursos do P6), entregas, nichos de atuação (→ `/nichos/:slug`), apresentação com letreiro das marcas dos clientes (→ `/quem-somos`), formulário de diagnóstico | `routes/servicos.js` | `paginas/consultoria.ejs` |
| GET | `/mentoria` | Formatos, resultados que a mentoria em P6 ajuda a gerar, nichos de atuação (→ `/nichos/:slug`), jornada, apresentação com letreiro das marcas dos clientes (→ `/quem-somos`), formulário | `routes/servicos.js` | `paginas/mentoria.ejs` |
| GET | `/in-company` | Treinamento in company: números, o que é, por que, trilhas, formatos, etapas, entregas e público, FAQ e formulário de proposta (`#proposta`, interesse `in-company`) | `routes/servicos.js` | `paginas/in-company.ejs` |
| GET | `/materiais` | Materiais gratuitos com filtro por tipo; pedido pelo modal | `routes/materiais.js` | `paginas/materiais.ejs` |
| GET | `/blog` | Capa do blog. Aceita `?q=` (busca, noindex), `?categoria=<id>-<slug>` e `?pagina=` | `routes/blog.js` | `blog/inicio.ejs` |
| GET | `/blog/:id-slug` | Artigo. Slug diferente → 301 para a URL canônica | `routes/blog.js` | `blog/artigo.ejs` |
| GET | `/artigo/:id-slug` | 301 → `/blog/:id-slug` (formato do saverr) | `routes/blog.js` | — |
| GET | `/contato` | Formulário completo + FAQ. `?interesse=` pré-seleciona o assunto; `?utm_*` vai para os campos ocultos | `routes/contato.js` | `paginas/contato.ejs` |
| POST | `/contato` | Grava lead. JSON quando `Accept: application/json`; senão 303 → obrigado ou re-render com erro | `routes/contato.js` | — |
| POST | `/newsletter` | Grava lead (interesse `newsletter`) | `routes/contato.js` | — |
| GET | `/contato/obrigado` | Confirmação (noindex) | `routes/contato.js` | `paginas/obrigado.ejs` |
| POST | `/api/rastreio` | Pageview → `websites_visitas` (sempre 204) | `routes/rastreio.js` | — |
| GET | `/midia/*` | Proxy das fotos do painel (só imagens) | `routes/midia.js` | — |
| GET | `/mapa-do-site` | Mapa do site em HTML: páginas, cursos, categorias e artigos (gerado das rotas e do banco) | `routes/seo.js` | `paginas/mapa-do-site.ejs` |
| GET | `/sitemap.xml` | Índice de sitemaps → `/sitemap-paginas.xml` e `/sitemap-blog.xml` | `routes/seo.js` | — |
| GET | `/sitemap-paginas.xml`, `/sitemap-blog.xml` | Sitemaps gerados a cada acesso (`lib/sitemap.js`): páginas novas e artigos novos entram sozinhos | `routes/seo.js` | — |
| GET | `/robots.txt`, `/feed.xml` | SEO | `routes/seo.js` | — |
| * | qualquer outra | 404 | `app.js` | `erros/404.ejs` |

## Menus

### Cabeçalho (`views/partials/header.ejs`)

- Início · **Cursos** (mega menu com os 3 cursos + "Ver todos") · In company · Consultoria · Mentoria · Materiais · Blog
- Lupa: abre uma sobreposição de busca, que envia para `/blog?q=`
- Botão **Fale conosco** → `/contato`
- Mobile: menu hambúrguer em tela cheia, com os cursos como subitens e "Quem somos" logo abaixo de Início (item `soMobile`, que não aparece na barra do desktop)
- Barra de progresso de rolagem na base do cabeçalho (no artigo, mede a leitura do texto)

### Rodapé (`views/partials/footer.ejs`)

- Faixa "Vamos conversar sobre o seu projeto?" (oculta com `ocultarCta: true` em contato, obrigado, 404 e 500)
- Colunas: marca e redes · Navegação (inclui Quem somos) · Cursos (+ in company → `/in-company`) · Newsletter e contatos
- Linha final: copyright, Feed RSS, Mapa do site (`/mapa-do-site`), crédito Big CRM
- Elementos globais: modal de pedido rápido (`abrir-lead`), botão flutuante de WhatsApp (se `EMPRESA_WHATSAPP` estiver definido) e voltar ao topo

## Fluxos principais

### Compra de curso

1. `/cursos/:slug` (topo e lateral) e os cards de curso (home, `/cursos`, "Continue sua formação") têm o botão "Comprar" → `<CHECKOUT_URL>/comprar?cursos=<checkoutId>`.
2. A URL leva só os ids (vários: `?cursos=1,3`). Preço, promoção, combo e cupom são calculados pelo checkout a partir do banco; nunca mandar valor na URL.
3. A seleção substitui o carrinho do checkout e vai direto à identificação e ao pagamento. Id inexistente ou curso oculto é ignorado; sem curso válido, o checkout volta para `/cursos`.
4. A compra gera a matrícula com status 0, que vira 1 quando o pagamento é confirmado. O EAD só libera o curso com status 1.

### Dúvidas sobre um curso

1. Formulário lateral "Tire suas dúvidas" (`#inscricao`) ou botão "Tire suas dúvidas" do topo (modal).
2. Envio via fetch → `POST /contato` com `interesse=curso:<slug>`.
3. Sucesso: animação de confirmação no próprio formulário. O lead é criado ou reaproveitado na conta 10.

### Pedido de material

1. `/materiais` → "Quero receber" dispara `abrir-lead` com `interesse=material:<slug>`.
2. Modal com o formulário curto → `POST /contato`.

### Contato sem JavaScript

1. `POST /contato` normal → validação.
2. Com erro: 422 e re-render de `/contato` com valores e mensagens.
3. Sem erro: 303 → `/contato/obrigado?nome=&assunto=`.

## Redirecionamentos e erros

| Origem | Destino | Motivo |
|---|---|---|
| `/blog/:id-<slug errado>` | `/blog/:id-<slug>` (301) | Título editado no painel |
| `/artigo/:idSlug` | `/blog/:idSlug` (301) | Compatibilidade com o formato do saverr |
| `/blog?pagina=N` além do total | `/blog` | Página inexistente |
| Erro interno | 500 (`erros/500.ejs`) | — |
