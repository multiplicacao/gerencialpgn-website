# Arquitetura do banco de dados

O site **não tem banco próprio**: usa o MySQL do **Big CRM** (o mesmo do painel e do saverr-website). O schema completo está documentado em `bigcrm-painel/docs/BANCO_DE_DADOS.md`. Aqui ficam só as tabelas que este site lê ou grava.

## Visão geral

- **SGBD:** MySQL 8 (`mysql2/promise`, pool de 10 conexões em `db.js`)
- **Charset:** `utf8mb4`
- **Datas:** `dateStrings: true`. O banco guarda datas sem fuso, no horário de Brasília, e o site grava `agoraBrasilia()` ("AAAA-MM-DD HH:MM:SS").
- **Migrations:** nenhuma neste projeto. As tabelas pertencem ao painel do Big CRM.
- **Contas:** site, rastreio e leads → `CRM_CONTA` (10). Blog → `BLOG_CONTA` (10), notícias do website 6 (`BLOG_WEBSITE`). A conta 6 é de outro cliente (Bee).

## Diagrama

```mermaid
erDiagram
    websites ||--o{ websites_visitas : "website"
    websites ||--o{ ferramenta_noticias : "website (opcional)"
    ferramenta_noticias_categorias ||--o{ ferramenta_noticias : "categoria"
    crm_leads ||--o{ crm_leads_historico : "lead"
    crm_leads ||--o{ crm_negocios : "lead"
    crm_funis ||--o{ crm_negocios : "funil"
    crm_funis_etapas ||--o{ crm_negocios : "funil_etapa"
```

## Tabelas

### `websites` (leitura)

**Finalidade:** registro do site no painel (título, descrição, domínio).
**Colunas usadas:** `id, conta, nome, titulo, descricao, url_dominio, status`.
**Consulta:** com `WEBSITE_ID` → `WHERE id = ? AND conta = ?`. Sem ele → primeiro registro da conta (`ORDER BY status DESC, id ASC`). Cache de 5 minutos.
**Usada por:** [website](modulos/website.md), [rastreio](modulos/rastreio.md) (o id do website vem daqui), [seo](modulos/seo.md).

### `ferramenta_noticias` (leitura)

**Finalidade:** artigos do blog (menu Notícias do painel).

| Campo | Uso no site |
|---|---|
| `id` | id na URL `/blog/<id>-<slug>` |
| `conta` | filtro obrigatório = `BLOG_CONTA` (10) |
| `website` | filtro = `BLOG_WEBSITE` (padrão 6, o website gerencialpgn.com.br; `BLOG_WEBSITE=0` desliga o filtro) |
| `categoria` | chip de categoria e filtro `?categoria=` |
| `titulo`, `subtitulo` | título e resumo (também entram no hash de edição do sitemap) |
| `noticia` | corpo: HTML do editor rico, sanitizado de novo; texto puro antigo vira parágrafos |
| `foto` | capa (URL do painel reescrita para `/midia/...`) |
| `publicar_blog` | filtro opcional (`BLOG_SO_PUBLICADAS=1`) |
| `data_cadastro` | ordenação, data exibida, `lastmod` inicial dos sitemaps (artigos, categorias, capa do blog) e RSS. Edições posteriores são detectadas pelo hash de `titulo`, `subtitulo`, `noticia`, `foto`, `categoria` (`hashesParaSitemap`), pois a tabela não tem data de alteração |

**Índices usados:** `idx_ferramenta_noticias_conta (conta, data_cadastro)`.
**Usada por:** [blog](modulos/blog.md), [seo](modulos/seo.md).

### `ferramenta_noticias_categorias` (leitura)

`id, conta, website, nome`. Fica em `LEFT JOIN` com as notícias. A lista de categorias mostra só as que têm notícias visíveis.

### `websites_visitas` (escrita)

**Finalidade:** pageviews. Uma linha por visualização, com `website` = id resolvido em `websites` e `conta` = `CRM_CONTA`.
Colunas preenchidas: `ip, sessao, visitante, pais, regiao, cidade, user_agent, sistema_operacional(_versao), navegador(_versao), dispositivo, idioma, resolucao, referer, referer_dominio, utm_*, pagina_url, pagina_path, pagina_titulo, pagina_anterior`.
`referer_dominio` é a origem padronizada (ver [rastreio](modulos/rastreio.md)): domínio do referer externo ou, na falta dele, o `utm_source`; `NULL` = direto. `referer` repete, em todas as páginas da sessão, o referer externo da entrada.
Sem website cadastrado na conta, nada é gravado (`website` é NOT NULL).
**Usada por:** [rastreio](modulos/rastreio.md).

### `crm_leads` (leitura e escrita)

**Finalidade:** contato de quem preenche um formulário.
O lead é **reaproveitado** pelo e-mail (`WHERE conta = ? AND email = ?`). Se não existir, é criado com:
`conta, data_cadastro, nome, email, celular, cargo (perfil), empresa_nome, origem_sitesourcename (utm_source ou título do site), origem_placement (página), origem_campaignname, origem_ad, observacao (resumo do pedido)`.
**Usada por:** [leads](modulos/leads.md).

### `crm_leads_historico` (escrita)

Novo lead → `tipo 0`, "Lead criado". Lead existente → `tipo 1`, "Novo pedido – <assunto>", com o resumo.

### `crm_negocios` (escrita, opcional)

Só quando `LEAD_FUNIL` e `LEAD_ETAPA` estão definidos (e nunca para a newsletter):
`lead, conta, cada_cadastro, email, telefone, funil, funil_etapa, status 0, titulo, obsevacao, origem_*`.
Os nomes `cada_cadastro` e `obsevacao` têm erros de grafia herdados do banco e devem ser mantidos assim.

## Regras e observações

- A gravação do lead acontece em **uma transação** (lead + histórico + negócio).
- `website` e `conta` nunca vêm do navegador: são sempre definidos no servidor.
- Limites em memória: rastreio, 60 hits/min por IP; formulários, 8 envios/hora por IP.

## Histórico de alterações

| Data | Alteração |
|---|---|
| 2026-12-09 | Rastreio: `referer_dominio` passa a ser padronizado (`lib/origem.js`) e `referer` carrega a origem da sessão inteira; sem alteração de estrutura |
| 2026-12-07 | Sitemap: `hashesParaSitemap` lê `titulo`, `subtitulo`, `noticia`, `foto`, `categoria` de `ferramenta_noticias` para detectar edições (somente leitura, sem alteração de estrutura) |
| 2026-12-07 | Blog passa a ler a conta 10 / website 6 (a conta 6 é da Bee). `scripts/publicar-artigos.js` grava 4 artigos (ids 21–24) e a categoria "Primavera P6" (#2) |
| 2026-12-07 | Mais 2 artigos (ids 29–30), datas 29/11 e 02/12/2026, categoria "Planejamento e resultados" |
| 2026-12-07 | Mais 4 artigos (ids 25–28) com datas de novembro de 2026, categoria "Planejamento e resultados" (#3) |
| 2026-12-06 | Criação do site: leitura de `websites`, `ferramenta_noticias(_categorias)`; escrita em `websites_visitas`, `crm_leads`, `crm_leads_historico`, `crm_negocios` |
