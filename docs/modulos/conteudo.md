# Módulo: Conteúdo e páginas

## Finalidade

Textos fixos do site (sem banco) e as rotas que montam as páginas institucionais.

## Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `lib/conteudo/cursos.js` | `CURSOS` (3 cursos) e `buscar(slug)` |
| `lib/conteudo/materiais.js` | `TIPOS` (e-book, planilha, template, ferramenta), `MATERIAIS`, `buscar`, `tipo` |
| `lib/conteudo/site.js` | `SLIDES`, `SERVICOS`, `BENEFICIOS`, `TEMAS`, `METODO`, `CONSULTORIA`, `MENTORIA`, `FAQ` |
| `routes/inicio.js` | `GET /` |
| `routes/cursos.js` | `GET /cursos`, `GET /cursos/:slug` |
| `routes/servicos.js` | `GET /consultoria`, `GET /mentoria` |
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

## Funções

- `cursos.buscar(slug)`, `materiais.buscar(slug)`, `materiais.tipo(slug)`: busca por slug e retorna `null` se não encontrar.
- Rotas: cada uma só monta os dados e renderiza a view (ver o [mapa de navegação](../mapa-de-navegacao.md)).

## Observações

Os textos foram criados a partir do layout de referência e **devem ser revisados pela Gerencial PGN**: cargas horárias, níveis, módulos, materiais e FAQ.
