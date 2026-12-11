/**
 * COMO ADICIONAR UM NOVO PROJETO (ex.: Projeto 02):
 * 1. Duplique a pasta `projects/01-template-bi/` para `projects/02-nome-do-projeto/`
 *    mantendo `data/raw/`, `powerbi/`, `scripts/`, `docs/` e atualizando o `README.md`.
 * 2. Copie o objeto abaixo dentro de `window.PORTFOLIO_CONFIG.projects`, ajuste `id`, `slug`,
 *    textos bilíngues (`pt`/`en`), links do GitHub para a nova pasta e a `iframeUrl` (Publish to Web).
 *
 * Exemplo de bloco para o Projeto 02:
 * {
 *   id: '02-vendas-comerciais',
 *   slug: '02-vendas-comerciais',
 *   category: { pt: 'Comercial & Margem', en: 'Sales & Margin' },
 *   tools: ['Power BI', 'Star Schema', 'DAX', 'Power Query M', 'Excel', 'PBIP'],
 *   title: { pt: 'Painel Executivo de Vendas', en: 'Executive Sales Dashboard' },
 *   storytelling: {
 *     pt: { problem: '...', engineering: '...', impact: '...', howToTest: '...' },
 *     en: { problem: '...', engineering: '...', impact: '...', howToTest: '...' }
 *   },
 *   iframeUrl: 'https://app.powerbi.com/view?r=SEU_CODIGO_PUBLISH_TO_WEB',
 *   pbipFolderUrl: 'https://github.com/Habini86/habini86.github.io/tree/main/projects/02-vendas-comerciais/powerbi',
 *   dataFolderUrl: 'https://github.com/Habini86/habini86.github.io/tree/main/projects/02-vendas-comerciais/data/raw',
 *   projectReadmeUrl: 'https://github.com/Habini86/habini86.github.io/blob/main/projects/02-vendas-comerciais/README.md',
 *   docHtmlPath: ''
 * }
 */

window.PORTFOLIO_CONFIG = {
  profile: {
    username: 'Habini86',
    githubUrl: 'https://github.com/Habini86',
    linkedinUrl: '#'
  },

  i18n: {
    pt: {
      brandTitle: 'Habini86',
      brandSubtitle: 'BI Portfolio',
      navGithub: 'GitHub',
      navLinkedin: 'LinkedIn',
      langToggleLabel: 'EN',
      heroEyebrow: 'Analytics Engineering & Business Intelligence',
      heroTitle: 'Dashboards auditáveis do dado bruto à decisão executiva.',
      heroSubtitle:
        'Cada case combina visualização interativa no Power BI com modelagem Star Schema, medidas DAX em TMDL e bases versionadas em código aberto.',
      selectorLabel: 'Selecionar Case',
      auditPbipBtn: 'Auditar Projeto .pbip',
      auditDataBtn: 'Base de Dados Excel/Raw',
      auditReadmeBtn: 'README Técnico',
      auditDocBtn: 'Documentação HTML',
      starProblemTitle: 'Dor de Negócio',
      starEngineeringTitle: 'Engenharia & Modelagem',
      starImpactTitle: 'Resultado & Insight',
      tipLabel: 'Onde clicar',
      stageBadge: 'Palco Interativo 16:9',
      facadeTitle: 'Relatório Power BI sob demanda',
      facadeSubtitle:
        'O embed permanece suspenso até o seu clique para economizar memória do navegador.',
      facadeLoadBtn: 'Carregar Dashboard Interativo',
      unloadBtn: 'Encerrar Embed',
      openFullscreenBtn: 'Abrir em Tela Cheia',
      footerBuiltWith: 'Arquitetura estática pura para GitHub Pages • HTML5, Tailwind, Alpine.js & Power BI (.pbip)'
    },
    en: {
      brandTitle: 'Habini86',
      brandSubtitle: 'BI Portfolio',
      navGithub: 'GitHub',
      navLinkedin: 'LinkedIn',
      langToggleLabel: 'PT',
      heroEyebrow: 'Analytics Engineering & Business Intelligence',
      heroTitle: 'Auditable dashboards from raw data to executive decision.',
      heroSubtitle:
        'Each case combines interactive Power BI storytelling with Star Schema modeling, TMDL DAX measures, and open-source versioned datasets.',
      selectorLabel: 'Select Case',
      auditPbipBtn: 'Audit .pbip Project',
      auditDataBtn: 'Excel / Raw Dataset',
      auditReadmeBtn: 'Technical README',
      auditDocBtn: 'HTML Documentation',
      starProblemTitle: 'Business Pain',
      starEngineeringTitle: 'Engineering & Modeling',
      starImpactTitle: 'Result & Insight',
      tipLabel: 'Where to click',
      stageBadge: '16:9 Interactive Stage',
      facadeTitle: 'On-Demand Power BI Report',
      facadeSubtitle:
        'The embed stays unloaded until you click to save browser memory and bandwidth.',
      facadeLoadBtn: 'Load Interactive Dashboard',
      unloadBtn: 'Close Embed',
      openFullscreenBtn: 'Open Fullscreen',
      footerBuiltWith: 'Pure static architecture for GitHub Pages • HTML5, Tailwind, Alpine.js & Power BI (.pbip)'
    }
  },

  projects: [
    {
      id: '01-lh-nautical',
      slug: '01-lh-nautical',
      category: {
        pt: 'Inteligência Executiva & Multicanal',
        en: 'Executive & Omnichannel Intelligence'
      },
      tools: ['Power BI', 'Star Schema', 'DAX / TMDL', 'Python', 'Power Query M', 'PBIP'],
      title: {
        pt: 'LH Nautical: Inteligência Executiva, Canais & Rentabilidade',
        en: 'LH Nautical: Executive Intelligence, Channels & Profitability'
      },
      storytelling: {
        pt: {
          problem:
            'Falta de visão unificada C-Level entre E-commerce (29,54%) e Lojas Físicas/Armazéns (70,46%) para rastrear erosão de margem, sazonalidade mensal e performance por unidade de negócio.',
          engineering:
            'Pipeline analítico combinando preparação em Python com modelagem Star Schema no Power BI, medidas DAX de inteligência temporal e versionamento aberto em .pbip (TMDL/PBIR).',
          impact:
            'Monitoramento consolidado de R$ 1,13 Bi em receita líquida e R$ 302,42 Mi de lucro (margem estável de 26,82% em 49 mil pedidos), revelando recuperação de faturamento acima da média (R$ 94,0 Mi/mês) no 4º trimestre.',
          howToTest:
            'Filtre por Loja, Ano e Mês no topo, compare Armazéns vs. Lojas Físicas na matriz lateral e alterne entre as visões Estratégico, Operacional e Faturamento.'
        },
        en: {
          problem:
            'Lack of a unified C-Level view across E-commerce (29.54%) and Physical Stores/Warehouses (70.46%) to track margin erosion, monthly seasonality, and business-unit performance.',
          engineering:
            'Analytics pipeline combining Python data preparation with Star Schema modeling in Power BI, time-intelligence DAX measures, and open .pbip (TMDL/PBIR) version control.',
          impact:
            'Consolidated tracking of R$ 1.13B in net revenue and R$ 302.42M in net profit (stable 26.82% margin across 49k orders), revealing above-average revenue recovery (R$ 94.0M/month) in Q4.',
          howToTest:
            'Filter by Store, Year, and Month at the top, compare Warehouses vs. Physical Stores in the side matrix, and switch between the Strategic, Operational, and Billing views.'
        }
      },
      iframeUrl:
        'https://app.powerbi.com/view?r=eyJrIjoiMmEzYjNiYzAtNDJmOS00NTE3LWE2MDctY2Q0OGQzYmQ3MDA4IiwidCI6ImJmYWNkMWU0LWM1M2EtNGEzNS04NTlmLTVhZjdmNDkwZjc2OSJ9&pageName=73cdb22a7d08270352b1',
      pbipFolderUrl:
        'https://github.com/Habini86/habini86.github.io/tree/main/projects/01-lh-nautical/powerbi',
      dataFolderUrl:
        'https://github.com/Habini86/habini86.github.io/tree/main/projects/01-lh-nautical/data/raw',
      projectReadmeUrl:
        'https://github.com/Habini86/habini86.github.io/blob/main/projects/01-lh-nautical/README.md',
      docHtmlPath: './projects/01-lh-nautical/docs/model-doc.html'
    }
  ]
};
