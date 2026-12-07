// Materiais gratuitos (/materiais). Cada item é pedido pelo formulário (interesse "material:<slug>")
// e vira lead na conta 10; a equipe envia o material por e-mail/WhatsApp.
// `tipo` agrupa nas 4 categorias do layout: ebook, planilha, template, ferramenta.

const TIPOS = [
  { slug: 'ebook', nome: 'E-books', icone: 'livro', descricao: 'Guias completos sobre planejamento e P6.' },
  { slug: 'planilha', nome: 'Planilhas', icone: 'planilha', descricao: 'Modelos prontos para planejamento e controle.' },
  { slug: 'template', nome: 'Templates', icone: 'template', descricao: 'Estruturas úteis que aceleram a sua rotina.' },
  { slug: 'ferramenta', nome: 'Ferramentas', icone: 'ferramentas', descricao: 'Recursos úteis para melhorar a gestão do projeto.' },
];

const MATERIAIS = [
  { slug: 'guia-primavera-p6', tipo: 'ebook', titulo: 'Guia de primeiros passos no Primavera P6', descricao: 'Do cadastro do projeto ao primeiro cronograma calculado, passo a passo.' },
  { slug: 'ebook-eap', tipo: 'ebook', titulo: 'EAP sem mistério', descricao: 'Como decompor o escopo da obra em uma EAP clara, controlável e útil para o planejamento.' },
  { slug: 'planilha-fisico-financeiro', tipo: 'planilha', titulo: 'Cronograma físico-financeiro', descricao: 'Modelo com curva S automática para acompanhar o previsto x realizado.' },
  { slug: 'planilha-histograma', tipo: 'planilha', titulo: 'Histograma de mão de obra', descricao: 'Distribua e acompanhe as equipes ao longo da obra em uma única tela.' },
  { slug: 'template-relatorio-mensal', tipo: 'template', titulo: 'Relatório mensal de obra', descricao: 'Estrutura de relatório gerencial pronta para apresentar avanço, desvios e ações.' },
  { slug: 'template-ata-reuniao', tipo: 'template', titulo: 'Ata de reunião de planejamento', descricao: 'Registre decisões, responsáveis e prazos de forma objetiva.' },
  { slug: 'checklist-cronograma', tipo: 'ferramenta', titulo: 'Checklist de qualidade do cronograma', descricao: 'Pontos de verificação para validar lógica, folgas e restrições antes da linha de base.' },
  { slug: 'calculadora-evm', tipo: 'ferramenta', titulo: 'Calculadora de valor agregado', descricao: 'Informe VP, VA e CR e obtenha índices e previsões de término.' },
];

const PORSLUG = new Map(MATERIAIS.map((m) => [m.slug, m]));

module.exports = {
  TIPOS,
  MATERIAIS,
  buscar: (slug) => PORSLUG.get(slug) || null,
  tipo: (slug) => TIPOS.find((t) => t.slug === slug) || null,
};
