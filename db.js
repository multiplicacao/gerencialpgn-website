const mysql = require('mysql2/promise');

// MySQL do Big CRM (variáveis DB_* configuradas no serviço do EasyPanel), mesmo banco do painel e do saverr-website.
// dateStrings: o banco guarda data_cadastro no horário de Brasília (sem fuso); como string ela
// não é reinterpretada pelo fuso do servidor (o container roda em UTC).
const faltando = ['DB_HOST', 'DB_USER', 'DB_NAME'].filter((v) => !process.env[v]);
if (faltando.length) {
  console.error(`Variáveis do banco não configuradas: ${faltando.join(', ')}. ` +
    'Defina-as no ambiente do serviço (EasyPanel → Environment); sem DB_HOST o mysql2 tenta localhost:3306 e falha com ECONNREFUSED.');
}

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  connectionLimit: 10,
  decimalNumbers: true,
  dateStrings: true,
  charset: 'utf8mb4',
});

module.exports = pool;
