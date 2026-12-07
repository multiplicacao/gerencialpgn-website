// Dados institucionais exibidos no site (cabeçalho, rodapé, contato).
// Contatos e redes vêm do ambiente: o que estiver vazio não aparece no site.

const limpa = (v) => (typeof v === 'string' ? v.trim() : '');
const whatsapp = limpa(process.env.EMPRESA_WHATSAPP).replace(/\D/g, '');

module.exports = {
  nome: 'Gerencial PGN',
  slogan: 'Planejamento, Gerenciamento e Negócios',
  resumo: 'Capacitação, consultoria e mentoria em planejamento e controle de obras e projetos, com foco no Oracle Primavera P6.',
  email: limpa(process.env.EMPRESA_EMAIL),
  whatsapp,
  whatsappLink: whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site da Gerencial PGN e gostaria de falar com um especialista.')}`
    : '',
  redes: [
    { nome: 'LinkedIn', icone: 'linkedin', url: limpa(process.env.EMPRESA_LINKEDIN) },
    { nome: 'YouTube', icone: 'youtube', url: limpa(process.env.EMPRESA_YOUTUBE) },
    { nome: 'Instagram', icone: 'instagram', url: limpa(process.env.EMPRESA_INSTAGRAM) },
  ].filter((r) => r.url),
};
