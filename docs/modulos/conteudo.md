# Módulo: Conteúdo e páginas

## Finalidade

Textos fixos do site (sem banco) e as rotas que montam as páginas institucionais.

## Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `lib/conteudo/cursos.js` | `CURSOS` (3 cursos) e `buscar(slug)` |
| `lib/conteudo/materiais.js` | `TIPOS` (e-book, planilha, template, ferramenta), `MATERIAIS`, `buscar`, `tipo` |
| `lib/conteudo/institucional.js` | `IDENTIDADE` (propósito, missão, visão, valores), `FUNDADOR`, `CLIENTES`, `TRAJETORIA`, `marcaCliente(slug)`, `clientesComMarca()`, `slugificar(texto)` |
| `lib/conteudo/nichos.js` | `NICHOS` (5 nichos em que o P6 é padrão) e `buscar(slug)` |
| `lib/conteudo/site.js` | `SLIDES`, `SERVICOS`, `BENEFICIOS`, `TEMAS`, `METODO`, `CONSULTORIA`, `MENTORIA`, `IN_COMPANY`, `FAQ` |
| `routes/inicio.js` | `GET /` |
| `routes/cursos.js` | `GET /cursos`, `GET /cursos/:slug` |
| `routes/nichos.js` | `GET /nichos/:slug` |
| `routes/institucional.js` | `GET /quem-somos` |
| `routes/servicos.js` | `GET /consultoria`, `GET /mentoria`, `GET /in-company` |
| `routes/materiais.js` | `GET /materiais` |

## Estrutura de um curso

```js
{ slug, checkoutId, preco, titulo, subtitulo, destaque?, capa: 'p6'|'obra'|'tubos', icone, imagem: null|'/imagens/..',
  carga, modalidade, nivel, chamada, resumo, aprendizados[], publico, modulos: [{ titulo, topicos[] }] }
```

- `checkoutId`: id do curso na tabela `cursos` do checkout (1 = P6, 2 = Obras, 3 = Controle). Os botões de compra levam para `<checkoutUrl>/comprar?cursos=<checkoutId>`.
- `preco`: texto do botão de compra (ex.: `'R$ 997,00'`). Escrito à mão: se o preço mudar no painel, atualize aqui também. O checkout calcula o valor real pelo banco.

Para **adicionar um curso**, inclua um objeto em `CURSOS` com o `checkoutId` do painel. Ele aparece automaticamente na vitrine, no menu, no rodapé, no sitemap e como interesse dos formulários.

## Resultados da consultoria e da mentoria (`CONSULTORIA.resultados`, `MENTORIA.resultados`)

Em `lib/conteudo/site.js`, mesmo formato: `[{ resultado, texto, recursos: [etiqueta], icone }]`, exibidos pelo partial `views/partials/resultados-p6.ejs`.

- `CONSULTORIA.resultados`: 6 resultados (prazo, custos, recursos, contratos, decisões, aprovação do cronograma), seção "Do cronograma ao resultado" de `/consultoria`; etiquetas "Recursos do P6".
- `MENTORIA.resultados`: 6 resultados (cronogramas aprovados, atrasos antecipados, relatórios, produtividade, equipe no padrão, carreira), seção "Do conhecimento ao resultado" de `/mentoria`; etiquetas "O que trabalhamos".

## Estrutura de um nicho

```js
{ slug, titulo, cena: 'oleo-gas'|'energia'|'mineracao'|'paradas'|'infraestrutura', imagem: null|'/imagens/..', icone,
  resumo, chamada, exemplos[], contexto[] (parágrafos), desafios: [{ titulo, texto }],
  comoAjuda: [{ titulo, texto, icone }], exigencias[], indicadores[],
  pgn: { cursos: [slug do curso], cursoTexto, mentoria, inCompany, consultoria } }
```

A ordem do array é a de exibição: **mineração e siderurgia fica sempre em primeiro**. Aparece no carrossel da seção `#nichos` da home (`views/partials/card-nicho.ejs`, componente `carrossel`), em `/nichos/<slug>` (`views/paginas/nicho.ejs`), nas seções de nichos de `/consultoria` (texto `pgn.consultoria`) e de `/mentoria` (texto `pgn.mentoria`), pelo partial `views/partials/nichos-atuacao.ejs`, no sitemap (fonte em `lib/sitemap.js`) e no mapa do site. Para **adicionar um nicho**, inclua um objeto em `NICHOS` (e, se quiser uma ilustração nova, uma `cena` em `views/ilustracoes/cena-nicho.ejs`).

## Quem somos (`lib/conteudo/institucional.js`)

- `IDENTIDADE`: `{ proposito, missao, visao, valores: [{ titulo, texto, icone }] }`.
- `FUNDADOR`: `{ nome, cargo, foto: null|'/imagens/..', numeros: [{ valor, rotulo }], bio[], segmentos[] }`. Sem `foto`, a página mostra um bloco com "PGN".
- `CLIENTES`: `[{ nome, slug }]`, com `slug` gerado do nome (ex.: `Piauí Níquel` → `piaui-niquel`).
- `TRAJETORIA`: `[{ periodo, cargo, empresa, texto }]`, do mais recente ao mais antigo.

### Marcas dos clientes

As 15 marcas estão em `public/imagens/clientes/<slug>.webp`: quadro de 400x150 px com fundo transparente, logo recortado (sem margens nem fundo branco) e centralizado, com tamanho ajustado pela área para que logos largos e quadrados tenham peso visual parecido. Uma marca nova deve seguir o mesmo padrão. A página mostra as marcas coloridas, com largura de até 220 px no card.

Coloque o arquivo em `public/imagens/clientes/<slug>.webp` (ou `.svg`, `.png`, `.jpg`; nessa ordem de preferência). `marcaCliente(slug)` procura o arquivo a cada acesso à página e devolve o caminho público, ou `null`; sem arquivo, o nome aparece em tipografia. Slugs atuais: `vale`, `petrobras`, `nexa-resources`, `valec`, `samarco`, `gerdau`, `usiminas`, `csn`, `votorantim-metais`, `cbmm`, `csp`, `magnesita`, `albras`, `alunorte`, `piaui-niquel`.

`clientesComMarca()` devolve `CLIENTES` com o campo `marca` (caminho ou `null`).

- **Chamada por:** `routes/institucional.js` (página `/quem-somos`) `routes/inicio.js` (seção quem somos da home) e `routes/servicos.js` (`/consultoria` e `/mentoria`), ambos junto com `FUNDADOR.numeros` para o partial `views/partials/quem-somos-marcas.ejs`.

## Estrutura de um material

`{ slug, tipo, titulo, descricao }`. O pedido vira um lead com o interesse `material:<slug>`, e a equipe envia o material. Ainda não há arquivo para download.

## Slides do banner

`{ sobretitulo, titulo, texto, botoes: [{ rotulo, href, tipo: 'primario'|'claro', icone? }], cena: 'gantt'|'p6'|'kpi' }`. O primeiro slide é o `<h1>` da home.

## Treinamento in company (`IN_COMPANY`)

Usado em `GET /in-company` (`views/paginas/in-company.ejs`):

```js
{ numeros: [{ valor, rotulo }], porQue: [{ titulo, texto, icone }],
  trilhas: [{ titulo, texto, topicos[], icone }], formatos: [{ titulo, texto, itens[], icone }],
  etapas: [{ titulo, texto }], entregas: [string], paraQuem: [string], faq: [{ pergunta, resposta }] }
```

O formulário da página envia o interesse `in-company` (lead na conta 10). O card in company de `/cursos` e o link do rodapé apontam para esta página.

## Funções

- `cursos.buscar(slug)`, `nichos.buscar(slug)`, `materiais.buscar(slug)`, `materiais.tipo(slug)`: busca por slug e retorna `null` se não encontrar.
- Rotas: cada uma só monta os dados e renderiza a view (ver o [mapa de navegação](../mapa-de-navegacao.md)).

## Observações

Os textos foram criados a partir do layout de referência e **devem ser revisados pela Gerencial PGN**: cargas horárias, níveis, módulos, materiais, FAQ, os textos de `NICHOS`, propósito, missão, visão e valores em `IDENTIDADE` e o conteúdo de `IN_COMPANY` (turma mínima de 5 e máxima recomendada de 20, cargas de 16 a 42 h, formatos).
