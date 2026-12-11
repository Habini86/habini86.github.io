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
      id: '01-template-bi',
      slug: '01-template-bi',
      category: {
        pt: 'Template Executivo BI',
        en: 'Executive BI Template'
      },
      tools: ['Power BI', 'Star Schema', 'DAX', 'Power Query M', 'Excel', 'PBIP'],
      title: {
        pt: '01. Template Executivo de Analytics & Governança (.pbip)',
        en: '01. Executive Analytics & Governance Template (.pbip)'
      },
      storytelling: {
        pt: {
          problem:
            'Diretorias frequentemente dependem de planilhas isoladas sem histórico confiável, gerando divergência de KPIs entre áreas e retrabalho semanal de consolidação.',
          engineering:
            'Ingestão automatizada via Power Query M conectado ao GitHub Raw, modelagem dimensional Star Schema com dCalendario e medidas DAX versionadas em formato aberto .pbip (TMDL/PBIR).',
          impact:
            'Padroniza a governança analítica de ponta a ponta: qualquer Tech Lead pode auditar regras de cálculo, linhagem de dados e métricas de margem ou eficiência em minutos.',
          howToTest:
            'Substitua a URL Publish to Web em projects-data.js, carregue o palco abaixo e navegue pelos segmentadores temporais e drill-down de categorias.'
        },
        en: {
          problem:
            'Leadership teams often rely on fragmented spreadsheets without reliable history, causing KPI discrepancies across departments and weekly manual consolidation.',
          engineering:
            'Automated ingestion via Power Query M connected to GitHub Raw, Star Schema dimensional modeling with a dedicated calendar table, and DAX measures versioned in open .pbip (TMDL/PBIR) format.',
          impact:
            'Standardizes end-to-end analytics governance: any Tech Lead can audit calculation rules, data lineage, and margin or efficiency metrics in minutes.',
          howToTest:
            'Replace the Publish to Web URL in projects-data.js, load the stage below, and explore time slicers and category drill-downs.'
        }
      },
      iframeUrl: 'https://app.powerbi.com/view?r=SUBSTITUIR_PELO_LINK_PUBLISH_TO_WEB',
      pbipFolderUrl:
        'https://github.com/Habini86/habini86.github.io/tree/main/projects/01-template-bi/powerbi',
      dataFolderUrl:
        'https://github.com/Habini86/habini86.github.io/tree/main/projects/01-template-bi/data/raw',
      projectReadmeUrl:
        'https://github.com/Habini86/habini86.github.io/blob/main/projects/01-template-bi/README.md',
      docHtmlPath: ''
    }
  ]
};
