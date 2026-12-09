// Atualiza lib/conteudo/sitemap-datas.json: sobe o app numa porta livre, renderiza cada página e cada
// curso do sitemap, compara o hash do conteúdo com o registrado e grava a data de hoje nas que mudaram.
//
// Uso:
//   npm run sitemap                      → atualiza e lista o que mudou
//   (automático) .githooks/pre-commit    → roda antes de cada commit que mexe em views/, routes/ ou lib/
//
// Os artigos do blog não passam por aqui: o servidor confere os artigos sozinho (lib/sitemap-datas.js).
require('dotenv').config({ quiet: true });
const app = require('../app');
const datas = require('../lib/sitemap-datas');
const pool = require('../db');

const server = app.listen(0, '127.0.0.1', async () => {
  let codigo = 0;
  try {
    const { port } = server.address();
    const { alteradas, removidas, total } = await datas.atualizarArquivoPaginas(app, `http://127.0.0.1:${port}`);
    if (alteradas.length) console.log(`Sitemap: data de hoje em ${alteradas.length} página(s): ${alteradas.join(', ')}`);
    if (removidas.length) console.log(`Sitemap: removida(s) do registro: ${removidas.join(', ')}`);
    if (!alteradas.length && !removidas.length) console.log(`Sitemap: nenhuma página alterada (${total} verificadas).`);
  } catch (err) {
    console.error('Sitemap: falha ao atualizar as datas:', err.message);
    codigo = 1;
  }
  server.close();
  await pool.end().catch(() => {});
  process.exit(codigo);
});
