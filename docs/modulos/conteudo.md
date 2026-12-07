# Módulo: Conteúdo e páginas

## Finalidade

Textos fixos do site (sem banco) e as rotas que montam as páginas institucionais.

## Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `lib/conteudo/cursos.js` | `CURSOS` (3 cursos) e `buscar(slug)` |
| `lib/conteudo/materiais.js` | `TIPOS` (e-book, planilha, template, ferramenta), `MATERIAIS`, `buscar`, `tipo` |
| `lib/conteudo/site.js` | `SLIDES`, `SERVICOS`, `BENEFICIOS`, `TEMAS`, `METODO`, `CONSULTORIA`, `MENTORIA`, `IN_COMPANY`, `FAQ` |
| `routes/inicio.js` | `GET /` |
| `routes/cursos.js` | `GET /cursos`, `GET /cursos/:slug` |
| `routes/servicos.js` | `GET /consultoria`, `GET /mentoria`, `GET /in-company` |
| `routes/materiais.js` | `GET /materiais` |

## Estrutura de um curso

```js
{ slug, titulo, subtitulo, destaque?, capa: 'p6'|'obra'|'tubos', icone, imagem: null|'/imagens/..',
  carga, modalidade, nivel, chamada, resumo, aprendizados[], publico, modulos: [{ titulo, topicos[] }] }
```

Para **adicionar um curso**, inclua um objeto em `CURSOS`. Ele aparece automaticamente na vitrine, no menu, no rodapé, no sitemap e como interesse dos formulários.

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

- `cursos.buscar(slug)`, `materiais.buscar(slug)`, `materiais.tipo(slug)`: busca por slug e retorna `null` se não encontrar.
- Rotas: cada uma só monta os dados e renderiza a view (ver o [mapa de navegação](../mapa-de-navegacao.md)).

## Observações

Os textos foram criados a partir do layout de referência e **devem ser revisados pela Gerencial PGN**: cargas horárias, níveis, módulos, materiais, FAQ e o conteúdo de `IN_COMPANY` (turma mínima de 5 e máxima recomendada de 20, cargas de 16 a 42 h, formatos).
