# CLAUDE.md

## Projeto

Site da Gerencial PGN: Node.js + Express + EJS + Tailwind + Alpine, conectado ao MySQL do Big CRM. Mesma arquitetura do `../saverr-website`.

- Conta do site, rastreio e leads: **10** (`CRM_CONTA`). Blog: notícias da mesma conta 10, ligadas ao website **6** (`BLOG_CONTA`, `BLOG_WEBSITE`). A conta 6 é de outro cliente (Bee): nunca usar.
- `npm run dev` (Tailwind em watch + node --watch), `npm run build` (gera `public/css/style.css`, ignorado no Git).
- Tabelas do Big CRM pertencem ao `../bigcrm-painel`: não criar migrations aqui. Nomes com erro de grafia herdados (`cada_cadastro`, `obsevacao`) devem ser mantidos.
- Código e textos em português. Visão completa em `docs/README.md`.

## Documentação obrigatória

Sempre que algo novo for criado ou alterado (módulo, função, rota, página, tabela, campo, migration), a documentação em `docs/` deve ser atualizada **na mesma tarefa**:

- **Módulos e funções:** `docs/modulos/<modulo>.md` (criar a partir de `docs/modulos/_template-modulo.md`) e registrar no índice `docs/modulos/README.md`. Documentar cada função: arquivo, o que faz, parâmetros, retorno, erros e quem a chama.
- **Páginas, rotas e menus:** `docs/mapa-de-navegacao.md` (tabela de rotas e diagrama Mermaid).
- **Banco de dados:** `docs/arquitetura-banco-de-dados.md` (tabela, campos, índices, relacionamentos, diagrama ER e histórico de alterações).
- **Visão geral / stack:** `docs/README.md`.

Ao remover ou renomear algo, atualizar ou remover a documentação correspondente. Uma tarefa não está concluída enquanto a documentação não refletir o código.

## Deploy

A pasta `docs/` é versionada no Git, mas **nunca deve ir para o servidor web**. Qualquer script, pipeline ou configuração de deploy criado neste projeto deve excluir `docs/` (e `CLAUDE.md`).
