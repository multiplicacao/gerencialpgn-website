// Publica no blog os artigos de scripts/artigos/ (artigos.json + arquivos .html), gravando em
// ferramenta_noticias da conta do blog (BLOG_CONTA, padrão 10), com "Publicar no Blog" marcado.
//
// Uso (no console do serviço no EasyPanel, onde as variáveis DB_* já existem):
//   node scripts/publicar-artigos.js            → simula e mostra o que seria gravado
//   node scripts/publicar-artigos.js --gravar   → grava de fato
//
// Idempotente: artigo com o mesmo título já existente na conta é ignorado.
// Campos opcionais em artigos.json: `data` ("AAAA-MM-DD HH:MM:SS") define a data de publicação e
// `foto` define a capa (URL do painel ou caminho em public/, como /imagens/blog/capa.jpg).
// Opções de ambiente: BLOG_CONTA, BLOG_WEBSITE (website da notícia), ARTIGOS_CATEGORIA (nome da
// categoria; criada na conta se não existir; padrão "Primavera P6").
require('dotenv').config({ quiet: true });
const fs = require('fs');
const path = require('path');
const sanitizeHtml = require('sanitize-html');
const pool = require('../db');

const GRAVAR = process.argv.includes('--gravar');
const CONTA = Number(process.env.BLOG_CONTA || 10);
const WEBSITE = Number(process.env.BLOG_WEBSITE ?? 6) || null;
const NOME_CATEGORIA = (process.env.ARTIGOS_CATEGORIA || 'Primavera P6').trim();
const PASTA = path.join(__dirname, 'artigos');

// Mesma sanitização do painel (bigcrm-painel/config/conteudo-rico.js).
const OPCOES_SANITIZE = {
  allowedTags: ['p', 'div', 'br', 'strong', 'b', 'em', 'i', 'u', 's', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'blockquote', 'span', 'hr'],
  allowedAttributes: { '*': ['style'] },
  allowedStyles: { '*': { 'text-align': [/^(left|right|center|justify)$/] } },
  transformTags: { h1: 'h2', b: 'strong', i: 'em' },
};

// "AAAA-MM-DD HH:MM:SS" no horário de Brasília, `diasAtras` dias antes de agora.
function dataBrasilia(diasAtras) {
  const d = new Date(Date.now() - diasAtras * 86400000);
  return d.toLocaleString('sv-SE', { timeZone: 'America/Sao_Paulo' });
}

async function main() {
  const artigos = JSON.parse(fs.readFileSync(path.join(PASTA, 'artigos.json'), 'utf8'));
  console.log(`${GRAVAR ? 'GRAVANDO' : 'SIMULAÇÃO'} · conta ${CONTA} · website ${WEBSITE ?? 'nenhum'} · categoria "${NOME_CATEGORIA}"\n`);

  // Autor: primeiro gestor ativo da conta (ou qualquer usuário ativo).
  const [[autor]] = await pool.query(
    "SELECT id, nome FROM usuarios WHERE conta = ? AND status = 1 ORDER BY perfil = 'gestor' DESC, id ASC LIMIT 1",
    [CONTA]
  );
  console.log(`Autor: ${autor ? `${autor.nome} (#${autor.id})` : 'nenhum usuário ativo (usuario_cadastro = NULL)'}`);

  // Categoria: reaproveita pelo nome ou cria.
  let categoria = null;
  if (NOME_CATEGORIA) {
    const [[cat]] = await pool.query('SELECT id FROM ferramenta_noticias_categorias WHERE conta = ? AND nome = ? LIMIT 1', [CONTA, NOME_CATEGORIA]);
    if (cat) categoria = cat.id;
    else if (GRAVAR) {
      const [r] = await pool.query('INSERT INTO ferramenta_noticias_categorias SET ?', [{ conta: CONTA, website: WEBSITE, nome: NOME_CATEGORIA, usuario_cadastro: autor ? autor.id : null }]);
      categoria = r.insertId;
    }
    console.log(`Categoria: ${categoria ? `#${categoria}` : '(será criada)'}\n`);
  }

  // O primeiro do JSON fica como o mais recente: datas escalonadas de 1 em 1 dia para trás.
  let gravados = 0;
  for (const [i, a] of artigos.entries()) {
    const [[existe]] = await pool.query('SELECT id FROM ferramenta_noticias WHERE conta = ? AND titulo = ? LIMIT 1', [CONTA, a.titulo]);
    if (existe) {
      console.log(`- já existe (#${existe.id}): ${a.titulo}`);
      continue;
    }
    const html = sanitizeHtml(fs.readFileSync(path.join(PASTA, a.arquivo), 'utf8').trim(), OPCOES_SANITIZE);
    const linha = {
      conta: CONTA,
      website: WEBSITE,
      categoria,
      titulo: a.titulo,
      subtitulo: a.subtitulo || null,
      noticia: html,
      // `foto` opcional: URL do painel ou caminho do próprio site (ex.: /imagens/blog/capa.jpg).
      foto: (a.foto || '').trim() || null,
      publicar_areacliente: 0,
      publicar_blog: 1,
      usuario_cadastro: autor ? autor.id : null,
      // `data` no JSON ("AAAA-MM-DD HH:MM:SS", horário de Brasília) fixa a data; sem ela, escalona a partir de hoje.
      data_cadastro: /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(a.data || '') ? a.data : dataBrasilia(i).replace(/\d{2}:\d{2}:\d{2}$/, '09:00:00'),
    };
    if (GRAVAR) {
      const [r] = await pool.query('INSERT INTO ferramenta_noticias SET ?', [linha]);
      console.log(`+ gravado (#${r.insertId}): ${a.titulo}`);
      gravados++;
    } else {
      console.log(`+ seria gravado: ${a.titulo} (${html.length} caracteres, ${linha.data_cadastro})`);
    }
  }
  console.log(`\n${GRAVAR ? `${gravados} artigo(s) gravado(s).` : 'Nada foi gravado. Rode com --gravar para publicar.'}`);
}

main()
  .catch((err) => {
    console.error('Erro:', err.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
