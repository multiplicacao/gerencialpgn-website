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
  // Resultados que o Primavera P6 ajuda a gerar (seção "Onde o P6 gera resultado" em /consultoria).
  resultados: [
    {
      resultado: 'Prazo cumprido',
      texto: 'O caminho crítico mostra quais atividades definem a data de término. Com folgas coerentes e simulações de cenário, a equipe reprograma antes do atraso, e não depois.',
      recursos: ['Caminho crítico', 'Folga total', 'Cenários "e se"'],
      icone: 'alvo',
    },
    {
      resultado: 'Custos previsíveis',
      texto: 'Com o orçamento carregado nas atividades, a curva S de custo e o valor agregado revelam desvios cedo e projetam quanto a obra vai custar ao final.',
      recursos: ['Curva S de custo', 'Valor agregado (IDC, IDP)', 'Estimativa no término'],
      icone: 'moedas',
    },
    {
      resultado: 'Equipes e equipamentos na medida',
      texto: 'Histogramas e nivelamento de recursos evitam picos de mobilização, ociosidade de equipes e aluguel de equipamentos parados.',
      recursos: ['Histogramas', 'Nivelamento', 'Curvas de mão de obra'],
      icone: 'recursos',
    },
    {
      resultado: 'Contratos protegidos',
      texto: 'Linhas de base e atualizações preservadas formam o histórico que comprova o impacto de eventos do cliente, sustenta pleitos e reduz o risco de multas.',
      recursos: ['Linhas de base', 'Histórico de atualizações', 'Análise de atrasos'],
      icone: 'escudo',
    },
    {
      resultado: 'Decisões mais rápidas',
      texto: 'Layouts, filtros e relatórios padronizados levam a mesma informação para a obra, a diretoria e o cliente, com visão de cada projeto e do portfólio inteiro.',
      recursos: ['Relatórios padronizados', 'Visão de portfólio (EPS)', 'Previsto x realizado'],
      icone: 'decisao',
    },
    {
      resultado: 'Cronograma aprovado de primeira',
      texto: 'Estrutura, codificação e calendários no padrão exigido pelo contratante, exportados em .XER, reduzem devoluções e aceleram a aprovação de medições.',
      recursos: ['Padrão do contratante', 'Exportação .XER', 'Códigos de atividade'],
      icone: 'certificado',
    },
  ],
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
  // Resultados que a mentoria em Primavera P6 ajuda a gerar (seção "Do conhecimento ao resultado" em /mentoria).
  resultados: [
    {
      resultado: 'Cronogramas aprovados sem retrabalho',
      texto: 'Revisamos juntos a lógica, as restrições e a estrutura dos seus cronogramas antes da entrega, para que passem pela análise do cliente e da fiscalização sem devoluções.',
      recursos: ['Lógica e restrições', 'Padrão do contratante', 'Exportação .XER'],
      icone: 'certificado',
    },
    {
      resultado: 'Atrasos vistos com antecedência',
      texto: 'Você aprende a ler o caminho crítico e as folgas do seu projeto e a simular cenários, para propor a recuperação antes que o atraso chegue à data contratual.',
      recursos: ['Caminho crítico', 'Folga total', 'Cenários "e se"'],
      icone: 'alvo',
    },
    {
      resultado: 'Relatórios que a diretoria entende',
      texto: 'Curva S, valor agregado e previsto x realizado transformados em relatórios claros, que sustentam decisões e reforçam a sua credibilidade como planejador.',
      recursos: ['Curva S', 'Valor agregado', 'Layouts e relatórios'],
      icone: 'relatorio',
    },
    {
      resultado: 'Mais produtividade na rotina',
      texto: 'Atalhos, códigos, filtros e alterações em massa que reduzem horas de atualização semanal e liberam tempo para analisar o projeto, e não só para alimentá-lo.',
      recursos: ['Códigos de atividade', 'Filtros e layouts', 'Alteração global'],
      icone: 'relogio',
    },
    {
      resultado: 'Equipe no mesmo padrão',
      texto: 'Na mentoria para equipes, definimos estrutura, codificação e modelos de projeto da empresa, para que todos planejem e reportem da mesma forma.',
      recursos: ['EPS e OBS', 'Modelos de projeto', 'Padrões da empresa'],
      icone: 'equipe',
    },
    {
      resultado: 'Evolução na carreira',
      texto: 'Com projetos reais revisados e domínio técnico comprovado, você se prepara para assumir obras maiores, cargos de coordenação e processos seletivos em grandes empresas.',
      recursos: ['Projetos reais revisados', 'Padrões de mercado', 'Preparação para seleções'],
      icone: 'resultado',
    },
  ],
};

// Treinamento in company (/in-company).
const IN_COMPANY = {
  numeros: [
    { valor: '100%', rotulo: 'conteúdo adaptado à realidade da empresa' },
    { valor: '3', rotulo: 'formatos: online, presencial ou híbrido' },
    { valor: '1 dia útil', rotulo: 'para o primeiro retorno da proposta' },
  ],
  porQue: [
    { titulo: 'Padrão único de planejamento', texto: 'Toda a equipe passa a estruturar EAP, codificação, calendários e relatórios do mesmo jeito, o que facilita a consolidação de portfólio e a troca de pessoas entre obras.', icone: 'estrutura' },
    { titulo: 'Exercícios com os seus projetos', texto: 'Em vez de casos genéricos, usamos cronogramas, contratos e exigências reais da empresa, com dados sigilosos tratados sob acordo de confidencialidade.', icone: 'cronograma' },
    { titulo: 'Menor custo por participante', texto: 'Uma turma fechada costuma custar menos do que inscrições avulsas e evita deslocamentos, diárias e horas fora da obra.', icone: 'moedas' },
    { titulo: 'Agenda da empresa', texto: 'Datas, horários e carga horária definidos com a sua equipe, inclusive em módulos espaçados para não parar a operação.', icone: 'calendario' },
    { titulo: 'Nivelamento da equipe', texto: 'Um diagnóstico antes da turma mostra quem precisa de base e quem pode avançar, e o conteúdo é calibrado para os dois públicos.', icone: 'nivel' },
    { titulo: 'Resultado mensurável', texto: 'Avaliação no início e no fim, entregas práticas durante a turma e relatório final para o RH e a gestão.', icone: 'resultado' },
  ],
  trilhas: [
    {
      titulo: 'Oracle Primavera P6',
      texto: 'Do cadastro do projeto aos relatórios gerenciais, no padrão de codificação da empresa.',
      topicos: ['EPS, OBS, EAP e códigos de atividade', 'Lógica, restrições, folgas e caminho crítico', 'Recursos, custos, curva S e nivelamento', 'Linha de base, atualização e reprogramação', 'Layouts, filtros e relatórios padronizados'],
      icone: 'cronograma',
    },
    {
      titulo: 'Planejamento de obras',
      texto: 'Fundamentos e técnicas para planejar obras com método, independentemente do software.',
      topicos: ['Escopo, EAP e plano de ataque', 'Produtividade, durações e sequenciamento', 'Linha de balanço e obras repetitivas', 'Físico-financeiro e histograma de mão de obra', 'Last Planner e planejamento de curto prazo'],
      icone: 'capacete',
    },
    {
      titulo: 'Controle de prazos, custos e recursos',
      texto: 'Rotina de acompanhamento, indicadores e tomada de decisão a partir do cronograma.',
      topicos: ['Medição de avanço físico e critérios', 'Previsto x realizado e tendências', 'Valor agregado (EVM): IDP, IDC e projeções', 'Análise de atrasos e impactos', 'Relatórios para diretoria, cliente e fiscalização'],
      icone: 'relatorio',
    },
  ],
  formatos: [
    { titulo: 'Online ao vivo', texto: 'Aulas síncronas com a equipe conectada de obras e escritórios diferentes, gravações para consulta e exercícios entre os encontros.', itens: ['Turmas em várias cidades ao mesmo tempo', 'Encontros de 2 a 4 horas', 'Gravações disponíveis à equipe'], icone: 'monitor' },
    { titulo: 'Presencial', texto: 'Instrutor na sua empresa ou no canteiro, com imersão total e prática acompanhada de perto em cada computador.', itens: ['Imersão em dias corridos ou módulos', 'Ideal para equipes iniciantes', 'Prática supervisionada no P6'], icone: 'predio' },
    { titulo: 'Híbrido', texto: 'Abertura e fechamento presenciais e módulos técnicos online, combinando proximidade e flexibilidade de agenda.', itens: ['Menos deslocamento', 'Acompanhamento entre módulos', 'Bom para turmas grandes'], icone: 'camadas' },
  ],
  etapas: [
    { titulo: 'Diagnóstico', texto: 'Conversa com a gestão e, se desejado, avaliação rápida do nível da equipe e dos padrões atuais.' },
    { titulo: 'Proposta sob medida', texto: 'Ementa, carga horária, formato, cronograma das aulas e investimento por escrito.' },
    { titulo: 'Preparação', texto: 'Adaptação do material com os projetos, códigos e modelos de relatório da empresa.' },
    { titulo: 'Turma', texto: 'Aulas práticas, exercícios aplicados e acompanhamento de presença e desempenho.' },
    { titulo: 'Fechamento', texto: 'Avaliação final, certificados e relatório com recomendações para a equipe.' },
  ],
  entregas: ['Material didático com a identidade dos projetos da empresa', 'Base de exercícios e modelos (layouts, filtros, relatórios) para reutilizar', 'Avaliação de entrada e de saída por participante', 'Certificado de conclusão da Gerencial PGN', 'Relatório final com evolução da turma e próximos passos', 'Canal de dúvidas com o instrutor após o término'],
  paraQuem: ['Construtoras e incorporadoras', 'Indústrias com obras de expansão e paradas', 'Gerenciadoras, projetistas e fiscalizadoras', 'Óleo e gás, energia, mineração e infraestrutura', 'Órgãos e empresas públicas'],
  faq: [
    { pergunta: 'Qual é o número mínimo e máximo de participantes?', resposta: 'Montamos turmas a partir de 5 participantes. Para manter a prática individual no P6, recomendamos até 20 pessoas por turma; equipes maiores são divididas em turmas paralelas.' },
    { pergunta: 'A empresa precisa ter licenças do Primavera P6?', resposta: 'Para a trilha de P6, cada participante precisa de acesso ao software. Se a empresa ainda não tem licenças, orientamos sobre as opções de licença para treinamento antes do início.' },
    { pergunta: 'Podemos usar os nossos próprios cronogramas nas aulas?', resposta: 'Sim, e recomendamos. Os dados são usados apenas em sala e tratados com sigilo; se necessário, assinamos um acordo de confidencialidade.' },
    { pergunta: 'Qual é a carga horária?', resposta: 'Depende do objetivo e do nível da equipe. Turmas típicas vão de 16 a 42 horas, divididas em encontros que cabem na rotina da obra.' },
    { pergunta: 'Atendem empresas de outras cidades e estados?', resposta: 'Sim. No formato online atendemos qualquer cidade; no presencial, as despesas de deslocamento entram na proposta.' },
    { pergunta: 'Os participantes recebem certificado?', resposta: 'Sim. Cada participante com a frequência mínima recebe o certificado de conclusão, com a carga horária e o conteúdo da turma.' },
  ],
};

// Perguntas frequentes (página de contato e curso).
const FAQ = [
  { pergunta: 'Os cursos são online ou presenciais?', resposta: 'Os cursos abertos são online, com aulas práticas e suporte para tirar dúvidas. Para empresas, oferecemos turmas in company online ou presenciais.' },
  { pergunta: 'Preciso ter o Primavera P6 instalado?', resposta: 'Para o curso de P6, sim. Na inscrição orientamos sobre a instalação e as opções de licença para estudo.' },
  { pergunta: 'Os cursos têm certificado?', resposta: 'Sim. Ao concluir o curso você recebe o certificado de conclusão da Gerencial PGN.' },
  { pergunta: 'Como funciona a consultoria?', resposta: 'Começamos com um diagnóstico sem compromisso. A partir dele, propomos o escopo, o prazo e o formato de atuação para a sua obra.' },
];

module.exports = { SLIDES, SERVICOS, BENEFICIOS, TEMAS, METODO, CONSULTORIA, MENTORIA, IN_COMPANY, FAQ };
