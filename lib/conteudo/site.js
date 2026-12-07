// Textos fixos da home e das páginas de serviço (Consultoria e Mentoria).

// Banners da home (carrossel). `cena` escolhe o destaque visual do slide (views/ilustracoes/hero.ejs).
const SLIDES = [
  {
    sobretitulo: 'Planejamento · Controle · Resultados',
    titulo: 'Transforme planejamento em resultados.',
    texto: 'Cursos, consultoria e mentoria em planejamento e controle de projetos, com foco no Oracle Primavera P6.',
    botoes: [
      { rotulo: 'Conheça os cursos', href: '/cursos', tipo: 'primario' },
      { rotulo: 'Fale com um especialista', href: '/contato', tipo: 'claro', icone: 'chat' },
    ],
    cena: 'gantt',
  },
  {
    sobretitulo: 'Oracle Primavera P6',
    titulo: 'Planejamento de obras com método, ferramentas e resultado.',
    texto: 'Domine o software mais utilizado em grandes obras e projetos de engenharia, com aulas práticas e aplicação real.',
    botoes: [
      { rotulo: 'Ver o curso de P6', href: '/cursos/oracle-primavera-p6', tipo: 'primario' },
      { rotulo: 'Materiais gratuitos', href: '/materiais', tipo: 'claro', icone: 'download' },
    ],
    cena: 'p6',
  },
  {
    sobretitulo: 'Consultoria · Mentoria',
    titulo: 'Sua obra no prazo, com controle de verdade.',
    texto: 'Estruturamos o planejamento da sua obra e desenvolvemos a sua equipe para decidir com base em dados.',
    botoes: [
      { rotulo: 'Conheça a consultoria', href: '/consultoria', tipo: 'primario' },
      { rotulo: 'Quero uma mentoria', href: '/mentoria', tipo: 'claro', icone: 'pessoas' },
    ],
    cena: 'kpi',
  },
];

// Cards logo abaixo do banner.
const SERVICOS = [
  { titulo: 'Cursos', texto: 'Formação prática em planejamento e controle.', icone: 'capelo', href: '/cursos' },
  { titulo: 'Consultoria', texto: 'Estruturação e melhoria do planejamento da sua obra.', icone: 'barras', href: '/consultoria' },
  { titulo: 'Mentoria', texto: 'Acompanhamento especializado para a sua evolução profissional.', icone: 'equipe', href: '/mentoria' },
  { titulo: 'Materiais', texto: 'Guias, e-books, templates e conteúdos aplicáveis.', icone: 'camadas', href: '/materiais' },
  { titulo: 'Blog', texto: 'Artigos, dicas e análises sobre planejamento e P6.', icone: 'documento', href: '/blog' },
];

// Faixa vinho de benefícios.
const BENEFICIOS = [
  { titulo: 'Mais previsibilidade nos prazos', icone: 'alvo' },
  { titulo: 'Melhor controle de custos', icone: 'moedas' },
  { titulo: 'Decisões com base em dados', icone: 'decisao' },
  { titulo: 'Mais resultado para o seu projeto', icone: 'resultado' },
];

// Letreiro de temas (faixa animada).
const TEMAS = ['Oracle Primavera P6', 'EAP', 'Caminho crítico', 'Curva S', 'Linha de base', 'Valor agregado', 'Histograma', 'Linha de balanço', 'Físico-financeiro', 'Gestão de riscos', 'Relatórios gerenciais', 'Last Planner'];

// Etapas do método (Consultoria).
const METODO = [
  { titulo: 'Diagnóstico', texto: 'Entendemos a obra, o contrato, as restrições e como o planejamento é feito hoje.', icone: 'diagnostico' },
  { titulo: 'Estruturação', texto: 'Definimos EAP, codificação, calendários e o padrão de planejamento da empresa.', icone: 'estrutura' },
  { titulo: 'Cronograma', texto: 'Montamos o cronograma executivo no Primavera P6, com recursos, custos e linha de base.', icone: 'cronograma' },
  { titulo: 'Controle', texto: 'Implantamos a rotina de atualização, indicadores e relatórios para a tomada de decisão.', icone: 'acompanha' },
];

const CONSULTORIA = {
  entregas: [
    { titulo: 'Cronograma executivo', texto: 'Cronograma completo no Primavera P6, com lógica validada e caminho crítico confiável.', icone: 'cronograma' },
    { titulo: 'Linha de base e controle', texto: 'Linha de base aprovada e rotina de atualização com previsto x realizado.', icone: 'caminho' },
    { titulo: 'Recursos e custos', texto: 'Histogramas, curva S e orçamento integrado ao cronograma.', icone: 'recursos' },
    { titulo: 'Relatórios gerenciais', texto: 'Painéis e relatórios para a diretoria, o cliente e a fiscalização.', icone: 'relatorio' },
    { titulo: 'Análise de pleitos', texto: 'Apoio técnico na análise de atrasos, impactos e pleitos contratuais.', icone: 'escudo' },
    { titulo: 'Capacitação da equipe', texto: 'Transferência de conhecimento para que a equipe mantenha o padrão.', icone: 'capelo' },
  ],
  paraQuem: ['Construtoras e incorporadoras', 'Indústrias com obras de expansão', 'Gerenciadoras e fiscalizadoras', 'Empresas de óleo, gás, energia e infraestrutura'],
};

const MENTORIA = {
  formatos: [
    {
      titulo: 'Mentoria individual',
      texto: 'Encontros 1:1 focados nos seus desafios reais: carreira, projetos em andamento e evolução técnica no P6.',
      itens: ['Plano de desenvolvimento personalizado', 'Revisão dos seus cronogramas', 'Encontros online com horário flexível'],
      icone: 'pessoas',
    },
    {
      titulo: 'Mentoria para equipes',
      texto: 'Acompanhamento da equipe de planejamento da sua empresa, com padronização e evolução contínua.',
      itens: ['Diagnóstico do nível da equipe', 'Padrões e boas práticas da empresa', 'Acompanhamento de projetos reais'],
      icone: 'equipe',
    },
  ],
  jornada: [
    { titulo: 'Conversa inicial', texto: 'Entendemos o seu momento, objetivos e desafios.' },
    { titulo: 'Plano de evolução', texto: 'Traçamos metas claras e o caminho para chegar lá.' },
    { titulo: 'Encontros práticos', texto: 'Sessões com exercícios e aplicação nos seus projetos.' },
    { titulo: 'Resultado', texto: 'Autonomia para planejar, controlar e apresentar com segurança.' },
  ],
};

// Perguntas frequentes (página de contato e curso).
const FAQ = [
  { pergunta: 'Os cursos são online ou presenciais?', resposta: 'Os cursos abertos são online, com aulas práticas e suporte para tirar dúvidas. Para empresas, oferecemos turmas in company online ou presenciais.' },
  { pergunta: 'Preciso ter o Primavera P6 instalado?', resposta: 'Para o curso de P6, sim. Na inscrição orientamos sobre a instalação e as opções de licença para estudo.' },
  { pergunta: 'Os cursos têm certificado?', resposta: 'Sim. Ao concluir o curso você recebe o certificado de conclusão da Gerencial PGN.' },
  { pergunta: 'Como funciona a consultoria?', resposta: 'Começamos com um diagnóstico sem compromisso. A partir dele, propomos o escopo, o prazo e o formato de atuação para a sua obra.' },
];

module.exports = { SLIDES, SERVICOS, BENEFICIOS, TEMAS, METODO, CONSULTORIA, MENTORIA, FAQ };
