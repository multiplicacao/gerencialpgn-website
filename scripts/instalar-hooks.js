// Aponta o Git para os hooks versionados em .githooks/ (pre-commit que atualiza as datas do sitemap).
// Roda no "prepare" do npm. Fora de um repositório Git (ex.: build do Docker, que não copia .git) não faz nada.
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const raiz = path.join(__dirname, '..');
if (!fs.existsSync(path.join(raiz, '.git'))) process.exit(0);
try {
  execSync('git config core.hooksPath .githooks', { cwd: raiz, stdio: 'ignore' });
} catch {
  // Git ausente: segue sem o hook.
}
