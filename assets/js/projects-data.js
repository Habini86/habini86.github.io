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
 *   kpis: [
 *     { value: { pt: 'R$ 10 Mi', en: 'R$ 10M' }, label: { pt: 'Receita', en: 'Revenue' }, accent: 'gold' }
 *   ],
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
    linkedinUrl: 'https://www.linkedin.com/in/vinicius-zerbini/'
  },

  i18n: {
    pt: {
      brandTitle: 'Habini86',
      brandSubtitle: 'BI Portfolio',
      navGithub: 'GitHub',
      navLinkedin: 'LinkedIn',
      langToggleLabel: 'EN',
      langToggleAria: 'Alternar idioma para Inglês',
      themeToLightAria: 'Alternar para tema claro editorial',
      themeToDarkAria: 'Alternar para tema escuro carvão',
      themeToggleLight: 'Claro',
      themeToggleDark: 'Escuro',
      skipToContent: 'Pular para o conteúdo principal',
      heroEyebrow: 'Analytics Engineering & Business Intelligence',
      heroTitle: 'Dashboards auditáveis do dado bruto à decisão executiva.',
      heroSubtitle:
        'Cada case combina visualização interativa no Power BI com modelagem Star Schema, medidas DAX em TMDL e bases versionadas em código aberto.',
      selectorLabel: 'Selecionar Case',
      catalogLabel: 'Projetos do Portfólio',
      catalogCountSingular: '1 case disponível',
      catalogCountPlural: 'cases disponíveis',
      projectActiveBadge: 'Selecionado',
      goToProjectBtn: 'Abrir case',
      backToCatalogBtn: 'Todos os projetos',
      backToProjectsBtn: 'Voltar aos projetos',
      backToTopBtn: 'Voltar ao início',
      auditPbipBtn: 'Auditar Projeto .pbip',
      auditDataBtn: 'Dados Raw',
      auditReadmeBtn: 'README Técnico',
      auditDocBtn: 'Documentação HTML',
      starProblemTitle: 'Dor de Negócio',
      starEngineeringTitle: 'Engenharia & Modelagem',
      starImpactTitle: 'Resultado & Insight',
      tipLabel: 'Onde clicar',
      stageBadge: 'Palco Interativo 16:9',
      facadeEyebrow: 'Preview Executivo • Power BI',
      facadeTitle: 'Relatório Power BI sob demanda',
      facadeSubtitle:
        'Carregue o dashboard apenas quando quiser explorar — zero peso inicial no navegador.',
      facadeLoadBtn: 'Carregar Dashboard Interativo',
      unloadBtn: 'Encerrar Embed',
      openFullscreenBtn: 'Abrir em Tela Cheia',
      openFullscreenMobileBtn: 'Abrir Relatório em Tela Cheia',
      mobileStageHint: 'Melhor visualização interativa no celular:',
      iframeTitlePrefix: 'Relatório Power BI interativo:',
      footerBuiltWith: 'Arquitetura estática pura para GitHub Pages • HTML5, Tailwind, Alpine.js & Power BI (.pbip)'
    },
    en: {
      brandTitle: 'Habini86',
      brandSubtitle: 'BI Portfolio',
      navGithub: 'GitHub',
      navLinkedin: 'LinkedIn',
      langToggleLabel: 'PT',
      langToggleAria: 'Switch language to Portuguese',
      themeToLightAria: 'Switch to light editorial theme',
      themeToDarkAria: 'Switch to dark charcoal theme',
      themeToggleLight: 'Light',
      themeToggleDark: 'Dark',
      skipToContent: 'Skip to main content',
      heroEyebrow: 'Analytics Engineering & Business Intelligence',
      heroTitle: 'Auditable dashboards from raw data to executive decision.',
      heroSubtitle:
        'Each case combines interactive Power BI storytelling with Star Schema modeling, TMDL DAX measures, and open-source versioned datasets.',
      selectorLabel: 'Select Case',
      catalogLabel: 'Portfolio Projects',
      catalogCountSingular: '1 case available',
      catalogCountPlural: 'cases available',
      projectActiveBadge: 'Active',
      goToProjectBtn: 'Open case',
      backToCatalogBtn: 'All projects',
      backToProjectsBtn: 'Back to projects',
      backToTopBtn: 'Back to top',
      auditPbipBtn: 'Audit .pbip Project',
      auditDataBtn: 'Raw Data',
      auditReadmeBtn: 'Technical README',
      auditDocBtn: 'HTML Documentation',
      starProblemTitle: 'Business Pain',
      starEngineeringTitle: 'Engineering & Modeling',
      starImpactTitle: 'Result & Insight',
      tipLabel: 'Where to click',
      stageBadge: '16:9 Interactive Stage',
      facadeEyebrow: 'Executive Preview • Power BI',
      facadeTitle: 'On-Demand Power BI Report',
      facadeSubtitle:
        'Load the live embed only when ready to explore — zero initial browser overhead.',
      facadeLoadBtn: 'Load Interactive Dashboard',
      unloadBtn: 'Close Embed',
      openFullscreenBtn: 'Open Fullscreen',
      openFullscreenMobileBtn: 'Open Report in Fullscreen',
      mobileStageHint: 'Best interactive experience on mobile:',
      iframeTitlePrefix: 'Interactive Power BI report:',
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
            'Falta de visão C-Level unificando E-commerce (29,54%) e Lojas/Armazéns (70,46%) para monitorar margem, sazonalidade e unidades.',
          engineering:
            'ETL em Python + Star Schema no Power BI com DAX de inteligência temporal e versionamento auditável em .pbip (TMDL/PBIR).',
          impact:
            'Visibilidade de R$ 1,13 Bi em receita, R$ 302,42 Mi de lucro (margem de 26,82%) e recuperação acima de R$ 94,0 Mi/mês no 4º tri.',
          howToTest:
            'Filtre por Loja, Ano e Mês no topo, compare Armazéns vs. Lojas Físicas na matriz e alterne entre Estratégico, Operacional e Faturamento.'
        },
        en: {
          problem:
            'No unified C-Level view across E-commerce (29.54%) and Physical Stores/Warehouses (70.46%) to track margin erosion and seasonality.',
          engineering:
            'Python ETL pipeline + Power BI Star Schema with time-intelligence DAX measures and open .pbip (TMDL/PBIR) version control.',
          impact:
            'Consolidated tracking of R$ 1.13B net revenue, R$ 302.42M profit (26.82% margin), and Q4 recovery above R$ 94.0M/month.',
          howToTest:
            'Filter by Store, Year, and Month at the top, compare Warehouses vs. Physical Stores in the matrix, and switch Strategic, Operational, and Billing views.'
        }
      },
      kpis: [
        { value: { pt: 'R$ 1,13 Bi', en: 'R$ 1.13B' }, label: { pt: 'Receita Líq.', en: 'Net Revenue' }, accent: 'gold' },
        { value: { pt: 'R$ 302,42 Mi', en: 'R$ 302.42M' }, label: { pt: 'Lucro', en: 'Net Profit' }, accent: 'emerald' },
        { value: { pt: '26,82%', en: '26.82%' }, label: { pt: 'Margem', en: 'Margin' }, accent: 'amber' },
        { value: { pt: '49 Mil', en: '49K' }, label: { pt: 'Pedidos', en: 'Orders' }, accent: 'slate' }
      ],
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
