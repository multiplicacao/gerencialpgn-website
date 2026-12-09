# Módulo: Frontend

## Finalidade

Design system, layout (cabeçalho, rodapé), componentes interativos e animações.

## Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `tailwind.config.js` | Paleta `pgn-*`, fontes (Sora/Inter), sombras e keyframes |
| `src/input.css` | Componentes (`.botao-*`, `.campo`, `.sobretitulo`, `.traco`, `.titulo-secao`, `.grade-tecnica`, `.artigo-conteudo`) e classes de animação |
| `public/js/site.js` | Componentes Alpine e animações de rolagem |
| `views/partials/header.ejs` | Cabeçalho fixo que encolhe ao rolar, mega menu de cursos, busca e menu mobile |
| `views/partials/footer.ejs` | Faixa de CTA, rodapé, modal de lead, WhatsApp flutuante e voltar ao topo |
| `views/partials/logo.ejs` | Logotipo em imagem (`tamanho`: altura = tamanho × 1,55 px; `claro`: versão branca/salmão para fundos escuros) |
| `public/imagens/marca/` | `gerencialpgn-logo.png` (fundo claro) e `gerencialpgn-logo-claro.png` (fundo escuro), recortadas de `docs/gerencialpgn-logo.png` |
| `views/partials/cabecalho-pagina.ejs` | Topo das páginas internas (migalhas, título, cenário) |
| `views/partials/quem-somos-marcas.ejs` | Seção de apresentação (introdução, botões para `/quem-somos`, números do fundador e letreiro com as marcas dos clientes). Recebe `numerosFundador`, `clientes` e `espaco` (padding, padrão `py-24`). Usada na home, em `/consultoria` e em `/mentoria` |
| `views/partials/resultados-p6.ejs` | Seção escura de resultados que o P6 ajuda a gerar. Recebe `resultados`, `titulo` (HTML), `texto`, `botao` `{ texto, href }` e `rotulo` das etiquetas (padrão "Recursos do P6"). Usada em `/consultoria` e `/mentoria` |
| `views/partials/nichos-atuacao.ejs` | Cards dos nichos com o texto de um serviço. Recebe `nichos`, `campo` (chave de `n.pgn`: `consultoria` ou `mentoria`), `titulo` e `texto`. Usada em `/consultoria` e `/mentoria` |
| `views/partials/card-curso.ejs`, `card-artigo.ejs`, `card-nicho.ejs` | Cards (o de nicho aceita `compacto` e `revelar`). O de curso tem o botão "Comprar <preço>" para o checkout, acima do link que cobre o card |
| `views/ilustracoes/cenario-obra.ejs` | Obra ao pôr do sol com guindastes animados (`compacto`) |
| `views/ilustracoes/cenas-hero.ejs` | Cenas do banner: `gantt`, `p6`, `kpi` |
| `views/ilustracoes/capa-curso.ejs` | Capas: `p6`, `obra`, `tubos` |
| `views/ilustracoes/cena-nicho.ejs` | Cenas dos nichos: `oleo-gas`, `energia` (pás girando), `mineracao` (correia em movimento), `paradas` (relógio), `infraestrutura` (trem). CSS em `src/input.css` |

## Componentes Alpine (`site.js`, registrados em `alpine:init`)

### `formLead`
Estado: `enviando, sucesso, erros, erro, nome`. Métodos: `enviar(form, acao?)`, `mascararTelefone(ev)` e `init()` (UTMs). Ver [leads](leads.md).

### `modalLead`
Estado: `aberto, interesse, titulo, texto`. Método: `abrir(detalhe)`. É aberto pelo evento `abrir-lead`.

### `banner(total, intervalo)`
Estado: `atual, progresso, pausado`. Métodos: `ir(i)`, `tocar(e)`, `soltar(e)` (arraste no celular). Avança sozinho com `requestAnimationFrame`, pausa no hover e com a aba oculta, e não avança com movimento reduzido.

### `carrossel(intervalo)`
Carrossel rotativo da seção de nichos da home. A trilha (`x-ref="trilha"`, classe `.sem-barra`) usa scroll-snap e mostra 3 cards no desktop, 2 no tablet e 1 no celular (com o próximo aparecendo); arrastar com o dedo ou o trackpad também funciona. Estado: `atual, total, noFim, pausado, visivel`. Métodos: `ir(i)`, `avancar(passo)`, `proximo()`, `anterior()` (setas, recomeçam a contagem), `reiniciar()`, `medir()`. Avança um card a cada `intervalo` ms (padrão 5000) e volta ao primeiro no fim; só gira com a seção na tela e recomeça a contagem quando ela aparece, para o primeiro card (mineração) ficar o intervalo inteiro. Pausa com o mouse em cima, foco dentro ou aba oculta; não gira com movimento reduzido. Os cards do carrossel usam `revelar: false` (sem animação de entrada, que não dispararia fora da tela).

## Animações (`site.js`)

| Função | Atributo | Efeito |
|---|---|---|
| `iniciarRevelar` | `data-revelar` (`""`, `esquerda`, `direita`, `zoom`), `data-gantt`, `data-desenhar` | Adiciona `.visivel` ao entrar na tela (IntersectionObserver). `--atraso` escalona a entrada. Abaixo de 768px, `esquerda` e `direita` sobem (translateY) em vez de deslizar, para não criar rolagem horizontal no celular |
| `iniciarContadores` | `data-contador="68"` `data-sufixo="%"` | Contagem até o valor |
| `iniciarInclinar` | `data-inclinar="5"` | Inclinação 3D com o mouse (só com mouse) |
| `iniciarRolagem` | `data-progresso`, `data-parallax="0.2"`, `data-artigo` | Barra de progresso e parallax num único rAF |
| `iniciarIndice` | `data-indice` | Destaca a seção em leitura no índice do artigo |

Classes CSS: `.gantt-barra` (cresce no eixo X), `.gantt-coluna` (cresce no eixo Y), `.traco-desenho` (`--comprimento`), `.slide-ativo .slide-texto > *`, `.anima-subir(-1..3)`, `.anima-carrinho`, `.anima-carga`, `.anima-piscar`, `.anima-linha-hoje`. Letreiros (`tailwind.config.js`): `animate-letreiro` (temas, 38 s) e `animate-letreiro-lento` (marcas dos clientes na home, em `/consultoria` e em `/mentoria`, 55 s); ambos usam a lista duplicada e deslizam -50%, com pausa no hover.

Sem JS, a classe `html.js` não é adicionada e tudo fica visível. Com `prefers-reduced-motion`, as animações são desligadas.

## Dependências externas (CDN)

Google Fonts (Sora, Inter), Alpine.js 3.14.1 e o plugin `@alpinejs/collapse` 3.14.1 (usado em `x-collapse` nos acordeões).
