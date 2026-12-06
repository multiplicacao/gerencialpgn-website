# Documentação — Gerencial PGN Website

Esta pasta guarda a documentação técnica do sistema. Ela **é versionada no Git**, mas **não pode ser publicada no servidor web** (veja [Deploy](#deploy)).

> **Situação atual (2026-12-06):** o repositório ainda não tem código-fonte. Os arquivos abaixo são modelos e devem ser preenchidos conforme o sistema for criado.

## Índice

| Documento | Conteúdo |
|---|---|
| [mapa-de-navegacao.md](mapa-de-navegacao.md) | Páginas, rotas, menus e fluxos de navegação |
| [arquitetura-banco-de-dados.md](arquitetura-banco-de-dados.md) | Tabelas, campos, relacionamentos, índices e migrations |
| [modulos/](modulos/README.md) | Um arquivo por módulo, com cada função documentada |

## Visão geral do sistema

- **Objetivo:** _a definir_
- **Stack:** _a definir (linguagem, framework, banco, hospedagem)_
- **Estrutura de pastas:** _a definir_

## Convenções

- Escrever em português.
- Um arquivo por módulo em `docs/modulos/<nome-do-modulo>.md`, a partir de [modulos/_template-modulo.md](modulos/_template-modulo.md).
- Toda função, rota, tabela ou página nova deve ser documentada **no mesmo commit** que a cria.
- Manter o índice de módulos ([modulos/README.md](modulos/README.md)) atualizado.
- Ao alterar ou remover algo, atualizar ou remover a documentação correspondente.

## Deploy

A pasta `docs/` vai para o Git, mas **deve ser excluída** de qualquer envio ao servidor web (FTP, rsync, pipeline de CI/CD, build, imagem Docker etc.). Por segurança, `docs/.htaccess` bloqueia o acesso caso a pasta seja enviada por engano para um servidor Apache.
