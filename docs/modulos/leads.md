# Módulo: Leads e formulários

## Finalidade

Todo formulário do site (contato, inscrição em curso, consultoria, mentoria, pedido de material e newsletter) vira **lead na conta 10** do Big CRM.

## Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `lib/leads.js` | Opções, validação e gravação |
| `routes/contato.js` | `GET/POST /contato`, `POST /newsletter`, `/contato/obrigado` |
| `views/partials/form-lead.ejs` | Formulário reutilizável (completo ou curto) |
| `views/partials/form-newsletter.ejs` | Campo de e-mail da newsletter |
| `public/js/site.js` | Componentes `formLead` e `modalLead` |

## Rotas

| Método | Rota | Descrição |
|---|---|---|
| GET | `/contato` | Página com o formulário completo. `?interesse=` pré-seleciona o assunto |
| POST | `/contato` | Valida e grava. Com `Accept: application/json` responde `{ ok, nome }` / `{ ok:false, erros }` / `{ ok:false, erro }` |
| POST | `/newsletter` | Só e-mail; interesse `newsletter` |
| GET | `/contato/obrigado` | Confirmação para o envio sem JS |

Códigos: 422 (validação), 429 (limite), 503 (falha no banco).

## Tabelas usadas

`crm_leads` (leitura e escrita), `crm_leads_historico`, `crm_negocios` (opcional). Ver [arquitetura do banco](../arquitetura-banco-de-dados.md).

## Funções (`lib/leads.js`)

### `validarContato(corpo)`
- **Campos:** `nome` (≥3), `email`, `whatsapp` (10 a 13 dígitos), `empresa`, `perfil` (∈ `PERFIS`), `interesse` (∈ `INTERESSES`, senão `contato`), `mensagem` (≤2000), `origem` (path que começa com `/`), `consentimento === 'sim'`, `utm_*`.
- **Retorno:** `{ valores, erros }`

### `validarNewsletter(corpo)`
- **Retorno:** `{ valores, erros }`, onde só o e-mail é obrigatório.

### `salvarLead(v, { conta, funil, etapa, origem })`
- **O que faz:** em uma transação, procura o lead por e-mail. Se existir, grava o histórico "Novo pedido". Se não, cria o lead e grava o histórico "Lead criado". Com `funil` e `etapa` definidos (e se não for newsletter), cria também um `crm_negocios`.
- **Retorno:** `{ lead, negocio }`
- **Erros:** faz rollback e relança o erro.

### `rotuloInteresse(valor)`
Texto legível do interesse (ex.: `curso:oracle-primavera-p6` → "Curso: Oracle Primavera P6").

### `INTERESSES`, `PERFIS`
`INTERESSES` é gerado a partir de `lib/conteudo/cursos.js` e `materiais.js`, mais consultoria, mentoria, in company e contato.

### Auxiliares
`texto` (limpa caracteres de controle e trunca), `emailValido`, `utms`, `resumoDoPedido`, `agoraBrasilia`.

## Funções (`routes/contato.js`)

- `processar(req, res, validar, { paginaErro })`: fluxo comum. Campo-isca `site` preenchido → finge sucesso. Depois valida, aplica o limite e chama `salvarLead`.
- `excedeuLimite(ip)`: 8 envios por hora por IP (em memória).
- `ipReal(req)`: CF-Connecting-IP → X-Forwarded-For → socket.
- `renderizarContato(res, extra)`: renderiza `paginas/contato`.

## Frontend

- `formLead`: envia via fetch (`application/x-www-form-urlencoded`, `Accept: application/json`), aplica máscara no WhatsApp, guarda as UTMs na `sessionStorage` (`pgn_utm`) e preenche os campos ocultos. Mostra a animação de sucesso.
- `modalLead`: aberto com `$dispatch('abrir-lead', { interesse, titulo, texto })`.

## Variáveis

`CRM_CONTA` (conta), `LEAD_FUNIL` e `LEAD_ETAPA` (negócio opcional).
