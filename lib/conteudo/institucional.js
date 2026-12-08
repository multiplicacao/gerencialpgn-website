const fs = require('fs');
const path = require('path');

// Conteúdo da página /quem-somos (views/paginas/quem-somos.ejs): identidade da Gerencial PGN,
// fundador, clientes atendidos e trajetória profissional.

const IDENTIDADE = {
  proposito: 'Transformar planejamento em resultado: fazer com que cada projeto termine no prazo, no custo e com a qualidade prometidos.',
  missao: 'Desenvolver pessoas e empresas em planejamento e controle de projetos, com capacitação, consultoria e mentoria baseadas na prática de grandes empreendimentos e no domínio do Oracle Primavera P6.',
  visao: 'Ser referência nacional em formação e apoio ao planejamento de projetos industriais e de infraestrutura, reconhecida pela experiência real de campo e pelos resultados dos seus alunos e clientes.',
  valores: [
    { titulo: 'Experiência de campo', texto: 'Ensinamos e aplicamos o que funciona em obras reais, não apenas o que está nos manuais.', icone: 'capacete' },
    { titulo: 'Rigor técnico', texto: 'Lógica correta, dados confiáveis e métodos consistentes em cada cronograma.', icone: 'alvo' },
    { titulo: 'Transparência', texto: 'Informação clara para quem decide: o planejamento mostra a realidade, mesmo quando ela é difícil.', icone: 'documento' },
    { titulo: 'Compromisso com o resultado', texto: 'O sucesso é medido pelo prazo cumprido e pela evolução de quem aprende conosco.', icone: 'resultado' },
    { titulo: 'Transferência de conhecimento', texto: 'Formar equipes autônomas, capazes de manter e aprimorar o padrão de planejamento.', icone: 'capelo' },
    { titulo: 'Ética e confiança', texto: 'Sigilo, respeito e responsabilidade com as informações e os projetos dos clientes.', icone: 'escudo' },
  ],
};

const FUNDADOR = {
  nome: 'Pedro Gariglio Neto',
  cargo: 'Engenheiro Mecânico · Planejamento e controle de projetos industriais',
  foto: null, // ex.: '/imagens/equipe/pedro-gariglio-neto.jpg' (retrato 4:5)
  numeros: [
    { valor: '45+', rotulo: 'anos em projetos industriais de grande porte' },
    { valor: '6', rotulo: 'segmentos da indústria pesada e da infraestrutura' },
    { valor: '15+', rotulo: 'grandes organizações nacionais e multinacionais' },
  ],
  bio: [
    'Pedro Gariglio Neto é engenheiro mecânico e dedicou a carreira ao planejamento, à implantação e ao gerenciamento de projetos industriais de grande porte. Sua trajetória, iniciada em 1977, atravessa os segmentos de mineração, siderurgia, metalurgia, óleo e gás, energia e infraestrutura ferroviária, sempre em ambientes EPC e EPCM, onde conduziu planejamento estratégico, programação, controle físico-financeiro, governança de projetos e gestão de implantação industrial.',
    'Ao longo de mais de quatro décadas, liderou equipes multidisciplinares, estruturou cronogramas executivos e integrados, controlou CAPEX e OPEX, administrou contratos, analisou riscos e acompanhou indicadores de desempenho, integrando engenharia, suprimentos, fabricação, construção e comissionamento. É especialista em planejamento estratégico e controle de projetos industriais, com domínio avançado do Primavera P6, do MS Project e de metodologias de governança voltadas para prazo, custo e produtividade.',
  ],
  segmentos: ['Mineração', 'Siderurgia', 'Metalurgia', 'Óleo e gás', 'Energia', 'Infraestrutura ferroviária'],
};

// Empresas e projetos em que o fundador atuou. A marca é lida de public/imagens/clientes/<slug>.(svg|png|webp|jpg)
// quando o arquivo existe; sem arquivo, a página mostra o nome em tipografia. As marcas atuais são .webp
// 400x150 com fundo transparente, recortadas e com tamanho ajustado para terem peso visual parecido.
const CLIENTES = [
  'Vale', 'Petrobras', 'Nexa Resources', 'VALEC', 'Samarco', 'Gerdau', 'Usiminas', 'CSN', 'Votorantim Metais',
  'CBMM', 'CSP', 'Magnesita', 'Albras', 'Alunorte', 'Piauí Níquel',
].map((nome) => ({ nome, slug: slugificar(nome) }));

const TRAJETORIA = [
  { periodo: '2024 – 2025', cargo: 'Consultor em Planejamento e Controle', empresa: 'Piauí Níquel — Projeto PPN', texto: 'Planejamento e controle da implantação de projeto industrial de mineração, com acompanhamento executivo e controle físico e financeiro.' },
  { periodo: '2024 – 2025', cargo: 'Coordenador de Planejamento', empresa: 'Progen — Projeto Magnesita, Brumado/BA', texto: 'Coordenação do planejamento executivo da implantação industrial, integração entre engenharia, suprimentos e construção, estruturação de EAP e cronogramas no Primavera e controle de progresso físico.' },
  { periodo: '2023 – 2024', cargo: 'Gestor de Projetos e PMO', empresa: 'Tenax — Petrobras RPBC, Cubatão/SP', texto: 'Gestão de projetos industriais em refinaria, estruturação de processos de PMO e governança, cronogramas integrados, KPIs estratégicos e gestão de fornecedores e empreiteiras.' },
  { periodo: '2022 – 2023', cargo: 'Consultor em Planejamento de Empreendimentos OPEX e CAPEX', empresa: 'Blossom — Albras, Barcarena/PA', texto: 'Planejamento e controle de investimentos industriais, cronogramas físico-financeiros, controle de custos, análise de desvios e relatórios gerenciais.' },
  { periodo: '2022', cargo: 'Consultor de Análise de Riscos', empresa: 'Blossom Consult', texto: 'Análise e mitigação de riscos na implantação de empreendimento minerário, com planos de contingência e avaliação de impactos em custos e cronogramas.' },
  { periodo: '2019 – 2020', cargo: 'Gerente de Planejamento de Projetos', empresa: 'Nexa Resources — Belo Horizonte/MG', texto: 'Planejamento, programação e controle da implantação de empreendimento minerário de grande porte: cronogramas integrados, controle de CAPEX, EAP e linhas de base, riscos e caminho crítico.' },
  { periodo: '2015 – 2018', cargo: 'Consultor de Planejamento — Projetos Ferroviários', empresa: 'VALEC — Engenharia, Construções e Ferrovias S.A., Bahia', texto: 'Cronogramas master e executivos de obras ferroviárias de grande porte, controle de progresso físico e relatórios executivos para a alta administração.' },
  { periodo: '1977 – 2015', cargo: 'Consultor / Gerente de Planejamento — Projetos Industriais', empresa: 'Vale e grandes empresas da indústria', texto: 'Quase quatro décadas em planejamento, controle e gerenciamento de projetos industriais para Vale, Samarco, Gerdau, CSN, Usiminas, Albras, Alunorte, Petrobras, Votorantim, CBMM e outras, em ambientes EPC/EPCM.' },
];

function slugificar(texto) {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// Caminho público da marca do cliente (ex.: '/imagens/clientes/vale.svg') ou null se não houver arquivo.
// Lido a cada chamada para que uma marca nova apareça sem reiniciar o servidor.
const PASTA_MARCAS = path.join(__dirname, '..', '..', 'public', 'imagens', 'clientes');
function marcaCliente(slug) {
  for (const ext of ['webp', 'svg', 'png', 'jpg']) {
    if (fs.existsSync(path.join(PASTA_MARCAS, `${slug}.${ext}`))) return `/imagens/clientes/${slug}.${ext}`;
  }
  return null;
}

// Clientes com o caminho da marca (`marca`: string ou null). Usado em /quem-somos e na home.
function clientesComMarca() {
  return CLIENTES.map((c) => ({ ...c, marca: marcaCliente(c.slug) }));
}

module.exports = { IDENTIDADE, FUNDADOR, CLIENTES, TRAJETORIA, marcaCliente, clientesComMarca, slugificar };
