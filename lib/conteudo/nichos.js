// Nichos de obras em que o Oracle Primavera P6 é praticamente padrão. A ordem do array é a de exibição
// (carrossel da home e "Outros nichos"): mineração e siderurgia fica sempre em primeiro.
// Home: seção "Onde o P6 é padrão" (cards). Página de cada nicho: /nichos/<slug> (views/paginas/nicho.ejs).
// `cena` escolhe a ilustração (views/ilustracoes/cena-nicho.ejs). `imagem` (opcional): foto em public/
// para usar no lugar da ilustração. `pgn.cursos` lista slugs de lib/conteudo/cursos.js.

const NICHOS = [
  {
    slug: 'mineracao-e-siderurgia',
    titulo: 'Mineração e siderurgia',
    cena: 'mineracao',
    imagem: null,
    icone: 'engrenagem',
    resumo: 'Implantação e expansão de plantas, barragens e correias transportadoras, com grandes pacotes de montagem e interfaces complexas.',
    chamada: 'Projetos de mineração e siderurgia combinam obras civis pesadas, montagem eletromecânica e plantas em operação. O P6 é a base para integrar contratadas, interfaces e marcos de partida.',
    exemplos: ['Plantas de beneficiamento e pelotização', 'Expansão de usinas siderúrgicas', 'Correias transportadoras de longa distância', 'Barragens, pilhas e descaracterizações', 'Ferrovias e pátios internos'],
    contexto: [
      'Grandes mineradoras e siderúrgicas contratam seus projetos de capital em vários pacotes: terraplenagem, civil, estruturas metálicas, montagem eletromecânica, elétrica e automação. O dono do projeto precisa consolidar tudo em um cronograma mestre e cobrar cada contratada com base nele.',
      'O Primavera P6 é o padrão para essa integração: cada contratada entrega e atualiza o seu cronograma, e a gerenciadora consolida as interfaces para enxergar o caminho crítico do empreendimento como um todo.',
      'Muitas dessas obras acontecem dentro de plantas em operação, com áreas liberadas em janelas, permissões de trabalho e regras rígidas de segurança. Planejar bem é também planejar o acesso, a interferência com a produção e a partida sem riscos.',
    ],
    desafios: [
      { titulo: 'Múltiplas contratadas', texto: 'Cada pacote tem o seu cronograma, mas o atraso de um impacta os outros. Sem interfaces modeladas, o cronograma mestre não reflete a realidade.' },
      { titulo: 'Obras em planta operando', texto: 'Liberação de áreas, interligações e paradas da produção precisam ser planejadas junto com a operação.' },
      { titulo: 'Montagem eletromecânica pesada', texto: 'Estruturas, equipamentos e tubulações exigem sequência de montagem bem definida e controle por toneladas e unidades.' },
      { titulo: 'Segurança e geotecnia', texto: 'Obras em barragens e pilhas têm exigências técnicas e regulatórias que condicionam o sequenciamento e a liberação de etapas.' },
    ],
    comoAjuda: [
      { titulo: 'Cronograma mestre integrado', texto: 'Consolidação dos cronogramas das contratadas em uma visão única, com interfaces modeladas como marcos de entrega entre pacotes.', icone: 'camadas' },
      { titulo: 'Controle por quantidades', texto: 'Avanço medido por toneladas montadas, metros de correia ou volumes executados, com pesos que tornam a curva S confiável.', icone: 'barras' },
      { titulo: 'Sequência de montagem', texto: 'Lógica de montagem por área e por equipamento, ligada à chegada de estruturas e equipamentos no canteiro.', icone: 'ferramentas' },
      { titulo: 'Janelas de interligação', texto: 'Paradas da planta e interligações planejadas com antecedência, com tudo pronto para executar no tempo disponível.', icone: 'calendario' },
      { titulo: 'Gestão das contratadas', texto: 'Padrão de cronograma e de atualização exigido de cada contratada, permitindo comparar desempenho e cobrar planos de recuperação.', icone: 'equipe' },
      { titulo: 'Partida e comissionamento', texto: 'Transição da construção por área para a entrega por sistemas, com marcos de pré-operação e partida controlados.', icone: 'engrenagem' },
    ],
    exigencias: ['Cronograma de cada contratada no padrão do dono do projeto', 'Marcos de interface entre pacotes', 'Medição de avanço por quantidades e critérios de peso', 'Relatórios consolidados para a gerenciadora e o dono', 'Planejamento de paradas e interligações com a operação'],
    indicadores: ['Avanço físico por pacote e consolidado', 'Toneladas montadas x previstas', 'Cumprimento dos marcos de interface', 'Desempenho (SPI) por contratada', 'Previsão de partida por área'],
    pgn: {
      cursos: ['oracle-primavera-p6', 'controle-de-prazos-custos-e-recursos'],
      cursoTexto: 'Aprenda a integrar cronogramas, medir avanço por quantidades e acompanhar contratadas com indicadores objetivos.',
      mentoria: 'Apoio a planejadores de gerenciadoras e donos de projeto na consolidação de cronogramas e na análise crítica das contratadas.',
      inCompany: 'Treinamento para a equipe do dono do projeto e das contratadas no mesmo padrão de cronograma, reduzindo retrabalho na consolidação.',
      consultoria: 'Cronograma mestre que consolida as contratadas, marcos de interface entre pacotes e medição por quantidades, para o dono do projeto enxergar a partida de cada área.',
    },
  },
  {
    slug: 'oleo-e-gas',
    titulo: 'Óleo e gás',
    cena: 'oleo-gas',
    imagem: null,
    icone: 'raio',
    resumo: 'Refinarias, plataformas, dutos e terminais. A Petrobras e as grandes EPCistas costumam exigir o cronograma em P6, no formato .XER.',
    chamada: 'Em óleo e gás, o cronograma é documento contratual: precisa ser entregue no P6, auditável e atualizado com rigor. Veja como estruturar o planejamento para atender o cliente e controlar de verdade a obra.',
    exemplos: ['Refinarias e unidades de processo', 'Plataformas, FPSOs e módulos offshore', 'Dutos e gasodutos', 'Terminais e bases de armazenamento', 'Revamps e ampliações de plantas'],
    contexto: [
      'Projetos de óleo e gás reúnem engenharia, suprimentos, construção, montagem e comissionamento em um mesmo contrato, normalmente no modelo EPC. São dezenas de milhares de atividades, várias disciplinas trabalhando em paralelo e uma cadeia de fornecedores com prazos longos para equipamentos críticos.',
      'Por isso as operadoras e as grandes EPCistas padronizaram o Oracle Primavera P6. É comum o contrato exigir a entrega do cronograma em arquivo .XER, com EAP, codificação de atividades, recursos e linha de base no padrão do cliente, além de atualizações periódicas que são importadas e auditadas pela fiscalização.',
      'Quem domina o P6 nesse ambiente consegue responder rápido a perguntas que valem muito dinheiro: qual é o caminho crítico real, quanto um atraso de fornecimento impacta a data de partida e se a obra tem argumentos técnicos para um pleito de prazo.',
    ],
    desafios: [
      { titulo: 'Exigências contratuais de cronograma', texto: 'Especificações do cliente definem estrutura da EAP, codificação, calendários, níveis de detalhe e regras de atualização. Um cronograma fora do padrão é devolvido.' },
      { titulo: 'Integração EPC', texto: 'Engenharia, suprimentos e construção precisam estar ligados por lógica real: sem o documento aprovado não há compra, e sem o material não há montagem.' },
      { titulo: 'Itens de longo prazo de entrega', texto: 'Compressores, vasos, turbinas e válvulas especiais definem o caminho crítico desde o início e exigem acompanhamento de fabricação.' },
      { titulo: 'Comissionamento por sistemas', texto: 'A obra é construída por área, mas é entregue por sistema. O cronograma precisa mudar de lógica na reta final sem perder o controle.' },
    ],
    comoAjuda: [
      { titulo: 'Padrão do cliente desde o início', texto: 'EPS, EAP, códigos de atividade e de projeto configurados conforme a especificação contratual, prontos para exportar em .XER sem retrabalho.', icone: 'estrutura' },
      { titulo: 'Cronograma EPC integrado', texto: 'Atividades de engenharia, suprimentos, construção e comissionamento ligadas por lógica, mostrando como cada documento e cada compra afetam a obra.', icone: 'caminho' },
      { titulo: 'Caminho crítico confiável', texto: 'Lógica sem restrições artificiais e folgas coerentes, para enxergar o que realmente define a data de partida da unidade.', icone: 'alvo' },
      { titulo: 'Recursos e histogramas', texto: 'Curvas de mão de obra direta e indireta por disciplina, base para mobilização, alojamento e logística do canteiro.', icone: 'recursos' },
      { titulo: 'Avanço físico e curva S', texto: 'Critérios de medição por etapa (pesos), comparação previsto x realizado e projeções que a fiscalização consegue auditar.', icone: 'resultado' },
      { titulo: 'Análise de atrasos e pleitos', texto: 'Linhas de base e atualizações preservadas permitem demonstrar o impacto de eventos do cliente com técnicas de análise de atraso.', icone: 'escudo' },
    ],
    exigencias: ['Entrega do cronograma em .XER, compatível com a versão do cliente', 'EAP e codificação conforme a especificação contratual', 'Linha de base aprovada antes da primeira medição', 'Atualizações periódicas com data de corte e relatório de desvios', 'Curva S física e histograma de mão de obra', 'Plano de recuperação quando houver atraso'],
    indicadores: ['Avanço físico previsto x realizado', 'SPI e CPI (valor agregado)', 'Folga total do caminho crítico', 'Status dos itens de longo prazo de entrega', 'Efetivo previsto x real por disciplina'],
    pgn: {
      cursos: ['oracle-primavera-p6', 'controle-de-prazos-custos-e-recursos'],
      cursoTexto: 'Domine o P6 do cadastro à exportação em .XER e aprenda a controlar avanço, custos e recursos como as fiscalizações exigem.',
      mentoria: 'Revisão dos seus cronogramas antes da entrega ao cliente, preparação para processos seletivos em EPCistas e apoio na leitura de especificações de planejamento.',
      inCompany: 'Turma fechada para a equipe de planejamento da obra, usando a especificação do seu cliente e o seu próprio cronograma como base dos exercícios.',
      consultoria: 'Cronograma EPC no padrão do cliente e pronto em .XER, caminho crítico dos itens de longo prazo e linhas de base preservadas para defender pleitos.',
    },
  },
  {
    slug: 'energia',
    titulo: 'Energia',
    cena: 'energia',
    imagem: null,
    icone: 'raio',
    resumo: 'Usinas hidrelétricas, termelétricas, parques eólicos e solares, linhas de transmissão e subestações. Leilões e contratos EPC cobram marcos rigorosos.',
    chamada: 'Nos projetos de energia, a data de entrada em operação é o coração do negócio. Um planejamento bem feito no P6 protege a receita do empreendimento e mostra cedo onde agir.',
    exemplos: ['Parques eólicos e usinas solares', 'Usinas hidrelétricas e PCHs', 'Termelétricas', 'Linhas de transmissão', 'Subestações e conexões à rede'],
    contexto: [
      'Empreendimentos de geração e transmissão nascem com datas comprometidas: contratos de venda de energia, outorgas e contratos de concessão definem quando o ativo precisa estar pronto. Cada mês de atraso significa receita que deixa de entrar e, muitas vezes, penalidades.',
      'Esses projetos têm características próprias: muitas frentes repetitivas (aerogeradores, mesas de módulos, torres de linha), forte dependência de licenças ambientais, fundiário e acesso, janelas climáticas e grandes equipamentos importados.',
      'O Primavera P6 é a ferramenta usada por investidores, EPCistas e financiadores para acompanhar esses marcos. Um cronograma bem estruturado mostra, em uma única base, o avanço por frente, o impacto das licenças e a previsão real de energização.',
    ],
    desafios: [
      { titulo: 'Marcos regulatórios e contratuais', texto: 'Datas de energização e de operação comercial são compromissos firmes. O cronograma precisa mostrar com antecedência qualquer risco a elas.' },
      { titulo: 'Frentes repetitivas', texto: 'Centenas de fundações, torres ou mesas exigem modelagem eficiente, sem multiplicar atividades sem controle.' },
      { titulo: 'Licenças, fundiário e acesso', texto: 'Liberação de áreas, licenças de instalação e servidões condicionam o início das frentes e costumam ser o verdadeiro caminho crítico.' },
      { titulo: 'Clima e logística pesada', texto: 'Períodos de chuva, ventos e transporte de cargas especiais (pás, transformadores) exigem calendários e restrições bem definidos.' },
    ],
    comoAjuda: [
      { titulo: 'Marcos sob controle', texto: 'Marcos contratuais e regulatórios ligados à lógica do cronograma, com alerta claro de folga negativa antes que o atraso se materialize.', icone: 'alvo' },
      { titulo: 'Modelagem por frentes', texto: 'Estrutura por aerogerador, bloco solar ou trecho de linha, com códigos de atividade que permitem agrupar, filtrar e medir cada frente.', icone: 'estrutura' },
      { titulo: 'Calendários e janelas climáticas', texto: 'Calendários por tipo de serviço e período do ano, para que as durações reflitam a produtividade real em campo.', icone: 'calendario' },
      { titulo: 'Licenças como atividades', texto: 'Licenciamento, fundiário e acessos entram no cronograma com responsáveis e prazos, deixando visível o que trava cada frente.', icone: 'documento' },
      { titulo: 'Produtividade e recursos', texto: 'Equipes, guindastes e equipamentos alocados e nivelados, mostrando gargalos de recursos que atrasam a sequência das frentes.', icone: 'recursos' },
      { titulo: 'Relatórios para investidores', texto: 'Curva S, marcos e previsão de operação comercial em relatórios padronizados para o dono, o financiador e o engenheiro independente.', icone: 'relatorio' },
    ],
    exigencias: ['Cronograma com marcos de energização e operação comercial', 'Relatórios mensais para o financiador e o engenheiro independente', 'Curva S física por frente e consolidada', 'Acompanhamento de fabricação e logística de equipamentos principais', 'Matriz de licenças e condicionantes vinculada ao cronograma'],
    indicadores: ['Folga até a data de operação comercial', 'Avanço por frente (fundações, montagem, comissionamento)', 'Produtividade real x planejada por equipe', 'Status de licenças e liberação de áreas', 'Previsão de energização por unidade geradora'],
    pgn: {
      cursos: ['oracle-primavera-p6', 'planejamento-de-obras-na-pratica'],
      cursoTexto: 'Aprenda a estruturar frentes repetitivas, calendários e marcos no P6 e a planejar obras com produtividade e lógica realistas.',
      mentoria: 'Acompanhamento de planejadores que assumem parques eólicos, solares ou linhas de transmissão, com revisão de cronograma e dos relatórios ao investidor.',
      inCompany: 'Capacitação da equipe de implantação com um modelo de cronograma padrão para os seus parques ou linhas, reutilizável nos próximos projetos.',
      consultoria: 'Marcos de energização e de operação comercial ligados à lógica, frentes repetitivas modeladas com eficiência e alerta antecipado de folga negativa.',
    },
  },
  {
    slug: 'paradas-de-manutencao',
    titulo: 'Paradas de manutenção industrial',
    cena: 'paradas',
    imagem: null,
    icone: 'relogio',
    resumo: 'Refinarias, papel e celulose, químicas e siderúrgicas. São milhares de atividades em poucos dias, controladas hora a hora: um dos usos mais fortes do P6.',
    chamada: 'Em uma parada, cada hora de planta desligada custa caro. O Primavera P6 permite planejar milhares de atividades, controlar o avanço turno a turno e devolver a planta no prazo.',
    exemplos: ['Paradas de refinarias e petroquímicas', 'Paradas gerais de fábricas de papel e celulose', 'Manutenção de caldeiras, fornos e altos-fornos', 'Paradas de plantas químicas e de fertilizantes', 'Trocas de catalisador e inspeções obrigatórias'],
    contexto: [
      'Uma parada de manutenção (também chamada de shutdown ou turnaround) concentra em poucos dias o que não pode ser feito com a planta em operação: inspeções obrigatórias, troca de equipamentos, limpezas e melhorias. O prazo é curto, o volume de trabalho é enorme e o custo de cada hora a mais é muito alto.',
      'Nesse ambiente, o planejamento não é por semana nem por dia: é por hora. O Primavera P6 é a ferramenta de referência porque suporta calendários de 24 horas, milhares de atividades com lógica detalhada, recursos por especialidade e atualização a cada turno.',
      'O sucesso de uma parada começa meses antes, na preparação: definição do escopo congelado, pacotes de trabalho, materiais, andaimes, guindastes e permissões. O cronograma é a espinha dorsal que liga tudo isso.',
    ],
    desafios: [
      { titulo: 'Prazo curtíssimo e caro', texto: 'Cada hora de atraso na partida representa produção perdida. O caminho crítico precisa ser conhecido e protegido o tempo todo.' },
      { titulo: 'Escopo que cresce', texto: 'Inspeções revelam trabalhos não previstos. É preciso avaliar rapidamente o impacto de cada serviço adicional no prazo.' },
      { titulo: 'Concentração de recursos', texto: 'Centenas de profissionais, andaimes e guindastes no mesmo espaço exigem nivelamento e sequenciamento cuidadosos.' },
      { titulo: 'Atualização em tempo real', texto: 'O avanço precisa ser coletado e atualizado a cada turno para que a liderança decida com base em dados do momento.' },
    ],
    comoAjuda: [
      { titulo: 'Planejamento hora a hora', texto: 'Calendários de 24 horas, durações em horas e lógica detalhada por equipamento, do bloqueio à liberação para partida.', icone: 'relogio' },
      { titulo: 'Caminho crítico da parada', texto: 'Identificação dos equipamentos que definem a duração total, para concentrar recursos e atenção onde realmente importa.', icone: 'caminho' },
      { titulo: 'Escopo adicional sob controle', texto: 'Inclusão rápida de trabalhos novos com análise imediata do impacto no prazo, apoiando a decisão de executar ou postergar.', icone: 'decisao' },
      { titulo: 'Nivelamento de especialidades', texto: 'Caldeireiros, soldadores, montadores e andaimes alocados por turno, evitando picos impossíveis e ociosidade.', icone: 'recursos' },
      { titulo: 'Atualização por turno', texto: 'Rotina de coleta de avanço e reprogramação a cada turno, com relatórios rápidos para as reuniões de acompanhamento.', icone: 'acompanha' },
      { titulo: 'Aprendizado para a próxima', texto: 'Linha de base e realizado preservados geram dados de produtividade e duração reais para planejar a próxima parada.', icone: 'lampada' },
    ],
    exigencias: ['Escopo congelado com antecedência definida', 'Cronograma detalhado em horas, por equipamento', 'Histograma de recursos por especialidade e turno', 'Reuniões e relatórios de avanço por turno', 'Curva de avanço da parada e previsão de partida'],
    indicadores: ['Avanço físico por turno', 'Folga do caminho crítico em horas', 'Horas de escopo adicional aprovadas', 'Efetivo por especialidade x planejado', 'Previsão de liberação para partida'],
    pgn: {
      cursos: ['oracle-primavera-p6', 'controle-de-prazos-custos-e-recursos'],
      cursoTexto: 'Aprenda a trabalhar com calendários de 24 horas, recursos por especialidade e atualização frequente no P6.',
      mentoria: 'Apoio ao planejador na preparação da parada: revisão da lógica, do caminho crítico e da rotina de atualização por turno.',
      inCompany: 'Treinamento da equipe de manutenção e de planejamento de paradas com o histórico das suas paradas anteriores como base.',
      consultoria: 'Cronograma de parada detalhado em horas, caminho crítico por equipamento e controle turno a turno, para devolver a planta à operação no prazo.',
    },
  },
  {
    slug: 'infraestrutura-e-concessoes',
    titulo: 'Infraestrutura pública e concessões',
    cena: 'infraestrutura',
    imagem: null,
    icone: 'caminho',
    resumo: 'Rodovias, ferrovias, metrô, portos, aeroportos e saneamento. Contratos de concessão e PPPs costumam pedir cronograma físico-financeiro com linha de base e medição.',
    chamada: 'Em infraestrutura, o cronograma é a base da medição, do pagamento e da prestação de contas ao poder concedente. O P6 dá a estrutura e a rastreabilidade que esses contratos exigem.',
    exemplos: ['Rodovias e duplicações', 'Ferrovias e metrôs', 'Portos e terminais', 'Aeroportos', 'Saneamento: água e esgoto'],
    contexto: [
      'Obras de infraestrutura são longas, distribuídas por quilômetros e sujeitas a desapropriações, licenças, interferências com redes existentes e manutenção do tráfego. Em concessões e PPPs, os investimentos têm prazos definidos em contrato e são acompanhados pela agência reguladora ou pelo poder concedente.',
      'Esses contratos costumam pedir cronograma físico-financeiro com linha de base, medições periódicas e justificativas para cada desvio. O Primavera P6 permite integrar prazo e custo, controlar o avanço por trecho e manter o histórico necessário para reequilíbrios e auditorias.',
      'Para construtoras, concessionárias e gerenciadoras, um planejamento estruturado no P6 é também a forma de demonstrar, com dados, o impacto de eventos fora do seu controle, como atrasos em desapropriações ou licenças.',
    ],
    desafios: [
      { titulo: 'Obras lineares e longas', texto: 'Quilômetros de frentes simultâneas exigem estrutura por trecho e técnicas como a linha de balanço para visualizar o avanço.' },
      { titulo: 'Físico-financeiro e medição', texto: 'O pagamento depende do avanço medido. Cronograma e orçamento precisam estar integrados e coerentes com os critérios de medição.' },
      { titulo: 'Desapropriações e interferências', texto: 'Liberação de áreas, remanejamento de redes e licenças condicionam frentes e são fonte frequente de atrasos e pleitos.' },
      { titulo: 'Prestação de contas', texto: 'Agências, tribunais de contas e verificadores independentes exigem rastreabilidade das versões e justificativas dos desvios.' },
    ],
    comoAjuda: [
      { titulo: 'Estrutura por trecho', texto: 'EAP e códigos por segmento, estaca ou lote, permitindo filtrar, medir e apresentar o avanço de forma geográfica.', icone: 'estrutura' },
      { titulo: 'Físico-financeiro integrado', texto: 'Custos e quantidades vinculados às atividades, gerando a curva de desembolso e a previsão de medição do contrato.', icone: 'moedas' },
      { titulo: 'Linha de base e versões', texto: 'Linha de base aprovada e histórico de atualizações preservado, base para relatórios ao poder concedente e para reequilíbrios.', icone: 'documento' },
      { titulo: 'Restrições externas visíveis', texto: 'Desapropriações, licenças e interferências modeladas como restrições, mostrando com clareza o que impede cada frente.', icone: 'escudo' },
      { titulo: 'Produtividade de frentes', texto: 'Equipes e equipamentos de terraplenagem, pavimentação ou via permanente com produtividades realistas e acompanhadas.', icone: 'capacete' },
      { titulo: 'Relatórios ao concedente', texto: 'Relatórios padronizados de avanço físico e financeiro, desvios e planos de ação, prontos para fiscalização e auditoria.', icone: 'relatorio' },
    ],
    exigencias: ['Cronograma físico-financeiro com linha de base aprovada', 'Medições periódicas vinculadas ao avanço físico', 'Relatórios ao poder concedente ou à agência reguladora', 'Justificativa documentada de desvios e reprogramações', 'Histórico de versões para auditoria e reequilíbrio'],
    indicadores: ['Avanço físico por trecho e consolidado', 'Medido x previsto no físico-financeiro', 'Áreas liberadas x necessárias', 'Cumprimento dos marcos contratuais de investimento', 'Desvio de prazo por frente'],
    pgn: {
      cursos: ['planejamento-de-obras-na-pratica', 'oracle-primavera-p6'],
      cursoTexto: 'Aprenda a planejar obras lineares, montar o físico-financeiro e estruturar o cronograma no P6 com linha de base e medição.',
      mentoria: 'Apoio a planejadores de construtoras, concessionárias e gerenciadoras na estruturação do físico-financeiro e dos relatórios ao concedente.',
      inCompany: 'Capacitação da equipe de contrato com o seu cronograma e os critérios de medição do seu contrato como material de aula.',
      consultoria: 'Cronograma físico-financeiro alinhado às medições e ao contrato, controle por trechos e obras de arte e relatórios para o poder concedente e a fiscalização.',
    },
  },
];

const POR_SLUG = new Map(NICHOS.map((n) => [n.slug, n]));

// Nicho pelo slug, ou null.
function buscar(slug) {
  return POR_SLUG.get(slug) || null;
}

module.exports = { NICHOS, buscar };
