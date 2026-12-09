// Cursos publicados em /cursos e /cursos/<slug> (views/paginas/curso.ejs), na ordem da vitrine.
// `capa` escolhe a ilustração da capa (views/ilustracoes/capa-curso.ejs): 'p6', 'obra' ou 'tubos'.
// `imagem` (opcional): caminho em public/ para usar uma foto no lugar da ilustração.
// `checkoutId`: id do curso no banco do checkout (tabela cursos). O botão de compra leva para
//   <checkoutUrl>/comprar?cursos=<checkoutId>; preço, promoção e cupom são calculados pelo checkout.
// `preco`: texto exibido no botão. Escrito à mão: se o preço mudar no painel, mude aqui também.
// Dúvidas: o formulário lateral e o modal enviam interesse "curso:<slug>" → lead na conta 10.

const CURSOS = [
  {
    slug: 'oracle-primavera-p6',
    checkoutId: 1,
    preco: 'R$ 997,00',
    titulo: 'Oracle Primavera P6',
    subtitulo: 'Planejamento e Controle',
    destaque: 'Curso principal',
    capa: 'p6',
    icone: 'cronograma',
    imagem: null,
    carga: '42 horas',
    modalidade: 'Online',
    nivel: 'Intermediário',
    chamada: 'Aprenda na prática o software mais utilizado em grandes obras e projetos de engenharia.',
    resumo: 'Do básico ao avançado, com foco na aplicação prática do Primavera P6 em obras reais: EAP, cronograma, recursos, custos, linha de base, acompanhamento e relatórios.',
    aprendizados: [
      'Estruturar o projeto e a EAP',
      'Montar e encadear logicamente o cronograma',
      'Trabalhar com recursos, custos e prazos',
      'Acompanhar e atualizar o cronograma',
      'Analisar o caminho crítico e cenários',
      'Gerar relatórios e apresentações',
    ],
    publico: 'Engenheiros, gestores, planejadores e profissionais da área de projetos que desejam dominar o Primavera P6 e aplicar o planejamento de forma prática e eficiente.',
    modulos: [
      { titulo: 'Introdução ao P6', topicos: ['Conceitos de planejamento e controle', 'Interface, bancos de dados e perfis de usuário', 'Configurações iniciais e calendários'] },
      { titulo: 'Estrutura do projeto (EAP)', topicos: ['EPS, OBS e EAP', 'Códigos de atividade e de projeto', 'Boas práticas de decomposição do escopo'] },
      { titulo: 'Cronograma e lógica', topicos: ['Atividades, durações e marcos', 'Relações de precedência, lags e restrições', 'Cálculo do cronograma e folgas'] },
      { titulo: 'Recursos e custos', topicos: ['Cadastro de recursos e funções', 'Alocação, curvas e nivelamento', 'Orçamento, despesas e curva S'] },
      { titulo: 'Acompanhamento e controle', topicos: ['Linha de base e comparação', 'Atualização de progresso e reprogramação', 'Valor agregado (EVM) aplicado'] },
      { titulo: 'Relatórios e análise de cenários', topicos: ['Layouts, filtros e agrupamentos', 'Relatórios gerenciais e exportações', 'Análise de caminho crítico e what-if'] },
    ],
  },
  {
    slug: 'planejamento-de-obras-na-pratica',
    checkoutId: 2,
    preco: 'R$ 997,00',
    titulo: 'Planejamento de Obras',
    subtitulo: 'na Prática',
    capa: 'obra',
    icone: 'predio',
    imagem: null,
    carga: '24 horas',
    modalidade: 'Online',
    nivel: 'Iniciante',
    chamada: 'O método completo para sair do papel e planejar obras com previsibilidade, do levantamento ao cronograma físico-financeiro.',
    resumo: 'Fundamentos e ferramentas para planejar obras de qualquer porte: leitura de projeto, levantamento de quantitativos, produtividade, sequenciamento executivo e cronograma físico-financeiro.',
    aprendizados: [
      'Ler o projeto e definir o escopo da obra',
      'Levantar quantitativos e produtividades',
      'Sequenciar os serviços de forma executiva',
      'Montar o cronograma físico-financeiro',
      'Planejar a obra em linha de balanço',
      'Definir indicadores e rotina de acompanhamento',
    ],
    publico: 'Engenheiros e arquitetos em início de carreira, estagiários, mestres de obra e empreendedores da construção civil que querem estruturar o planejamento das suas obras.',
    modulos: [
      { titulo: 'Fundamentos do planejamento', topicos: ['Por que obras atrasam', 'Níveis de planejamento: estratégico, tático e operacional', 'Papéis e responsabilidades'] },
      { titulo: 'Escopo e quantitativos', topicos: ['Leitura de projetos', 'Levantamento de quantitativos', 'Produtividade e composição de equipes'] },
      { titulo: 'Sequenciamento e cronograma', topicos: ['Sequência executiva', 'Cronograma de barras e marcos', 'Linha de balanço'] },
      { titulo: 'Físico-financeiro e controle', topicos: ['Cronograma físico-financeiro', 'Curva S e medições', 'Indicadores e reuniões de acompanhamento'] },
    ],
  },
  {
    slug: 'controle-de-prazos-custos-e-recursos',
    checkoutId: 3,
    preco: 'R$ 997,00',
    titulo: 'Controle de Prazos,',
    subtitulo: 'Custos e Recursos',
    capa: 'tubos',
    icone: 'moedas',
    imagem: null,
    carga: '16 horas',
    modalidade: 'Online',
    nivel: 'Intermediário',
    chamada: 'Domine as técnicas de controle que mostram cedo o desvio e dão base para decidir antes que o problema vire atraso.',
    resumo: 'Técnicas de controle integrado de prazo, custo e recursos: linha de base, medição de avanço, valor agregado, previsões de término e tomada de decisão baseada em dados.',
    aprendizados: [
      'Definir a linha de base do projeto',
      'Medir avanço físico com critério',
      'Aplicar a gestão do valor agregado (EVM)',
      'Prever prazo e custo no término',
      'Controlar histograma e produtividade',
      'Apresentar desvios e planos de ação',
    ],
    publico: 'Planejadores, coordenadores de obra, engenheiros de custos e gestores de contratos que precisam controlar desempenho e reportar resultados com segurança.',
    modulos: [
      { titulo: 'Linha de base e critérios de medição', topicos: ['Congelamento da linha de base', 'Critérios de avanço físico', 'Pesos e marcos de medição'] },
      { titulo: 'Valor agregado (EVM)', topicos: ['VP, VA e CR', 'Índices IDP e IDC', 'Estimativas no término (ENT)'] },
      { titulo: 'Recursos e produtividade', topicos: ['Histograma de mão de obra e equipamentos', 'Produtividade real x planejada', 'Ações de recuperação'] },
      { titulo: 'Relatórios e decisão', topicos: ['Painéis de desempenho', 'Análise de desvios', 'Planos de ação e comunicação com a liderança'] },
    ],
  },
];

const PORSLUG = new Map(CURSOS.map((c) => [c.slug, c]));

module.exports = {
  CURSOS,
  buscar: (slug) => PORSLUG.get(slug) || null,
};
