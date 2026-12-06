# CLAUDE.md

## Documentação obrigatória

Sempre que algo novo for criado ou alterado (módulo, função, rota, página, tabela, campo, migration), a documentação em `docs/` deve ser atualizada **na mesma tarefa**:

- **Módulos e funções:** `docs/modulos/<modulo>.md` (criar a partir de `docs/modulos/_template-modulo.md`) e registrar no índice `docs/modulos/README.md`. Documentar cada função: arquivo, o que faz, parâmetros, retorno, erros e quem a chama.
- **Páginas, rotas e menus:** `docs/mapa-de-navegacao.md` (tabela de rotas e diagrama Mermaid).
- **Banco de dados:** `docs/arquitetura-banco-de-dados.md` (tabela, campos, índices, relacionamentos, diagrama ER e histórico de alterações).
- **Visão geral / stack:** `docs/README.md`.

Ao remover ou renomear algo, atualizar ou remover a documentação correspondente. Uma tarefa não está concluída enquanto a documentação não refletir o código.

## Deploy

A pasta `docs/` é versionada no Git, mas **nunca deve ir para o servidor web**. Qualquer script, pipeline ou configuração de deploy criado neste projeto deve excluir `docs/` (e `CLAUDE.md`).
