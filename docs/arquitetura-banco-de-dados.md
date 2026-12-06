# Arquitetura do banco de dados

> **Situação atual:** nenhum banco de dados definido ainda.

## Visão geral

- **SGBD:** _a definir (MySQL, PostgreSQL, SQLite...)_
- **Versão:** _a definir_
- **ORM / acesso:** _a definir_
- **Migrations:** _local dos arquivos de migration_
- **Charset / collation:** _a definir_

## Diagrama entidade-relacionamento

```mermaid
erDiagram
    EXEMPLO {
        int id PK
        string nome
        datetime created_at
    }
```

_Substituir pelo diagrama real._

## Tabelas

Repetir o bloco abaixo para cada tabela.

### `nome_da_tabela`

**Finalidade:** _o que esta tabela armazena_

| Campo | Tipo | Nulo | Padrão | Chave | Descrição |
|---|---|---|---|---|---|
| `id` | INT | Não | auto | PK | Identificador |

**Índices:** _lista_
**Relacionamentos:** _FKs e cardinalidade_
**Usada pelos módulos:** _links para docs/modulos/_

## Regras e observações

- _exclusão lógica, auditoria, triggers, views, procedures etc._

## Histórico de alterações

| Data | Alteração | Migration |
|---|---|---|
| — | — | — |
