// Ícones de traço (24x24) usados no site. `svg(nome, classe, espessura)` devolve o <svg> pronto.
// Disponível nas views como `svg` (app.locals).

const ICONES = {
  // navegação e ações
  seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  'seta-esquerda': '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  'seta-diagonal': '<path d="M7 17L17 7M8 7h9v9"/>',
  'chevron-baixo': '<path d="M6 9l6 6 6-6"/>',
  'chevron-direita': '<path d="M9 6l6 6-6 6"/>',
  lupa: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  fechar: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  'check-caixa': '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 12.5l3 3 5.5-6.5"/>',
  mais: '<path d="M12 5v14M5 12h14"/>',
  casa: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10M10 20v-5h4v5"/>',
  compartilhar: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1"/>',
  link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',

  // serviços (cards da home)
  capelo: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
  barras: '<path d="M4 20V13M10 20V9M16 20V4"/><rect x="2.5" y="13" width="3" height="7" rx=".5"/><rect x="8.5" y="9" width="3" height="11" rx=".5"/><rect x="14.5" y="4" width="3" height="16" rx=".5"/><path d="M2 21.5h20"/>',
  equipe: '<circle cx="12" cy="7" r="2.6"/><circle cx="5" cy="9" r="2.1"/><circle cx="19" cy="9" r="2.1"/><path d="M7.5 19.5c0-3 2-5 4.5-5s4.5 2 4.5 5"/><path d="M1.5 18.5c0-2.4 1.5-4 3.5-4 .9 0 1.7.3 2.3.8M22.5 18.5c0-2.4-1.5-4-3.5-4-.9 0-1.7.3-2.3.8"/>',
  camadas: '<path d="M12 3l9 4.5-9 4.5-9-4.5z"/><path d="M3 12l9 4.5 9-4.5"/><path d="M3 16.5l9 4.5 9-4.5"/>',
  documento: '<rect x="4.5" y="3" width="15" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',

  // benefícios (faixa vinho)
  alvo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/><path d="M15.5 8.5L21 3M17 3h4v4"/>',
  moedas: '<ellipse cx="9" cy="6" rx="6" ry="2.5"/><path d="M3 6v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V6"/><path d="M3 10v4c0 1.4 2.7 2.5 6 2.5"/><path d="M3 14v4c0 1.4 2.7 2.5 6 2.5"/><ellipse cx="16" cy="14" rx="5" ry="2.2"/><path d="M11 14v4c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2v-4"/>',
  decisao: '<circle cx="12" cy="5" r="2.3"/><circle cx="5" cy="7" r="1.9"/><circle cx="19" cy="7" r="1.9"/><path d="M8.5 13c0-2 1.6-3.5 3.5-3.5s3.5 1.5 3.5 3.5"/><path d="M2 14c0-1.9 1.3-3.2 3-3.2.8 0 1.5.3 2 .7M22 14c0-1.9-1.3-3.2-3-3.2-.8 0-1.5.3-2 .7"/><path d="M6 21l3-4 3 2 3-4 3 3"/>',
  resultado: '<path d="M3 21h18"/><rect x="4" y="13" width="3.5" height="6" rx=".6"/><rect x="10.25" y="9" width="3.5" height="10" rx=".6"/><rect x="16.5" y="4" width="3.5" height="15" rx=".6"/>',

  // materiais
  livro: '<path d="M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5z"/><path d="M12 6.5v13"/>',
  planilha: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M9 4v16M15 4v16"/>',
  template: '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5"/><path d="M8.5 12.5h7M8.5 16h4.5"/>',
  ferramentas: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a1.8 1.8 0 0 0 2.6 2.6l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.3-.5-.5-2.3z"/><path d="M15 15l5 5M17.5 13.5l3 3-1 1-3-3"/>',
  download: '<path d="M12 4v11M7 10.5l5 5 5-5"/><path d="M4 19.5h16"/>',

  // curso
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  monitor: '<rect x="2.5" y="4" width="19" height="12.5" rx="1.8"/><path d="M8 20.5h8M12 16.5v4"/>',
  nivel: '<rect x="4" y="14" width="3.5" height="6" rx=".5"/><rect x="10.25" y="9" width="3.5" height="11" rx=".5"/><rect x="16.5" y="4" width="3.5" height="16" rx=".5" stroke-dasharray="2 2"/>',
  certificado: '<circle cx="12" cy="9" r="6"/><path d="M8.5 13.8L7 21l5-2.5 5 2.5-1.5-7.2"/><path d="M9.6 9.1l1.6 1.6 3.2-3.2"/>',
  pessoas: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 14.3c2.9-.4 5 1.8 5 5"/>',
  calendario: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l5.5-3.5z"/>',
  chat: '<path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/>',
  mensagem: '<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4V6a1 1 0 0 1 1-1z"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',
  whatsapp: '<path d="M3.5 20.5l1.3-4.4A8.5 8.5 0 1 1 8 19.3z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1.2-1.6-2.1-1-1 .8c-1-.4-2.1-1.5-2.5-2.5l.8-1-1-2.1z"/>',

  // método / processo
  diagnostico: '<path d="M9 3h6v3H9zM7 4.5H5.5A1.5 1.5 0 0 0 4 6v13.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H17"/><path d="M8 12.5l2.5 2.5L16 10"/>',
  estrutura: '<rect x="9" y="3" width="6" height="4" rx="1"/><rect x="2.5" y="16" width="6" height="4" rx="1"/><rect x="9" y="16" width="6" height="4" rx="1"/><rect x="15.5" y="16" width="6" height="4" rx="1"/><path d="M12 7v4.5M5.5 16v-4.5h13V16M12 11.5V16"/>',
  cronograma: '<path d="M3 4v16h18"/><rect x="6" y="6" width="7" height="2.6" rx="1.3"/><rect x="9" y="10.7" width="8" height="2.6" rx="1.3"/><rect x="12" y="15.4" width="7" height="2.6" rx="1.3"/>',
  acompanha: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  caminho: '<circle cx="5" cy="12" r="2.2"/><circle cx="12" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><circle cx="19" cy="12" r="2.2"/><path d="M7 11l3-3.6M7 13l3 3.6M14 7.4l3 3.6M14 16.6l3-3.6"/>',
  relatorio: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 17v-3M12 17v-6M16 17V9"/>',
  recursos: '<circle cx="8" cy="8" r="3"/><path d="M2.5 19c0-3.3 2.5-5.5 5.5-5.5"/><path d="M14 13h7v7h-7zM17.5 9.5V13"/><circle cx="17.5" cy="7" r="2.5"/>',
  engrenagem: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  capacete: '<path d="M3 17h18v2.5H3z"/><path d="M5 17a7 7 0 0 1 14 0"/><path d="M10 10.5V6h4v4.5"/>',
  predio: '<path d="M4 21V5l8-2v18M12 8l8 2.5V21M2 21h20"/><path d="M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2"/>',
  escudo: '<path d="M12 3l8 3v6c0 4.6-3.4 8.2-8 9-4.6-.8-8-4.4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  raio: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
  bussola: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  foguete: '<path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9-.8-.8-2.1-.8-2.9-.1z"/><path d="M12 15l-3-3c.9-2.3 2-4.5 3.5-6.4A10 10 0 0 1 21 3c0 2.7-.8 6-3.6 8.5A22 22 0 0 1 12 15z"/><path d="M9 12H5s.5-3 2-4c1.6-1 5 0 5 0M12 15v4s3-.5 4-2c1-1.6 0-5 0-5"/>',
  lampada: '<path d="M9 18h6M10 21.5h4"/><path d="M12 2.5a6.5 6.5 0 0 0-3.8 11.8c.5.4.8 1 .8 1.7V16h6v-.1c0-.6.3-1.2.8-1.6A6.5 6.5 0 0 0 12 2.5z"/>',
  aspas: '<path d="M9.5 7.5H6a2 2 0 0 0-2 2V13a2 2 0 0 0 2 2h2.5v1.5A2.5 2.5 0 0 1 6 19M19.5 7.5H16a2 2 0 0 0-2 2V13a2 2 0 0 0 2 2h2.5v1.5A2.5 2.5 0 0 1 16 19"/>',

  // redes sociais (preenchidas por traço também, para combinar)
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3.5"/><path d="M8 10.5V17M8 7.2v.1M12 17v-3.8c0-1.6 1-2.7 2.4-2.7S16.5 11.6 16.5 13v4M12 10.5V17"/>',
  youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.2 9.2v5.6l4.8-2.8z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.3 6.7v.1"/>',
};

function svg(nome, classe, espessura) {
  return `<svg viewBox="0 0 24 24" class="${classe || 'h-6 w-6'} fill-none stroke-current" stroke-width="${espessura || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[nome] || ''}</svg>`;
}

module.exports = { ICONES, svg };
