/**
 * COMO ADICIONAR UM NOVO PROJETO:
 * 1. Duplique a pasta `projects/01-template-bi/` para `projects/02-nome-do-projeto/`
 *    mantendo `data/raw/`, `powerbi/`, `scripts/`, `docs/` e atualizando o `README.md`.
 * 2. Copie a estrutura abaixo para `window.PORTFOLIO_CONFIG.projects`, ajuste `id`, `slug`,
 *    textos bilíngues `pt`/`en`, links do GitHub para a nova pasta e a `iframeUrl`.
 * 3. Escreva em primeira pessoa, com verbos de ação, explicando o negócio antes dos números
 *    e sem usar parênteses explicativos no texto corrido.
 *
 * Exemplo de bloco para o Projeto 02:
 * {
 *   id: '02-vendas-comerciais',
 *   slug: '02-vendas-comerciais',
 *   category: { pt: 'Comercial e Margem', en: 'Sales and Margin' },
 *   tools: ['Power BI', 'Star Schema', 'DAX', 'TMDL', 'Power Query M', 'PBIP'],
 *   title: { pt: 'Painel Executivo de Vendas', en: 'Executive Sales Dashboard' },
 *   summary: {
 *     pt: 'Resumo de 2 linhas sobre o negócio, o período dos dados e o que o painel resolve.',
 *     en: '2-line summary of the business, data timeframe, and what the report solves.'
 *   },
 *   businessContext: {
 *     pt: { aboutBusiness: '...', aboutData: '...' },
 *     en: { aboutBusiness: '...', aboutData: '...' }
 *   },
 *   storytelling: {
 *     pt: { context: '...', solution: '...', findings: '...', howToTest: '...' },
 *     en: { context: '...', solution: '...', findings: '...', howToTest: '...' }
 *   },
 *   questions: {
 *     pt: [{ page: 'Estratégico', question: '...', answer: '...' }],
 *     en: [{ page: 'Strategic', question: '...', answer: '...' }]
 *   },
 *   kpis: [
 *     { value: { pt: 'R$ 10 Mi', en: 'R$ 10M' }, label: { pt: 'Receita Líq.', en: 'Net Revenue' }, accent: 'gold' }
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
      heroEyebrow: 'Analytics Engineering e Business Intelligence',
      heroTitle: 'Do dado bruto no ERP às decisões que movem o negócio.',
      heroSubtitle:
        'Projetos de Power BI construídos de ponta a ponta: trato os dados em Python e Power Query, modelo em Star Schema e versiono cada painel no Git com arquivos .pbip, DAX e bases abertas.',
      selectorLabel: 'Selecionar Case',
      catalogLabel: 'Projetos do Portfólio',
      catalogCountSingular: '1 case disponível',
      catalogCountPlural: 'cases disponíveis',
      projectActiveBadge: 'Selecionado',
      goToProjectBtn: 'Abrir case',
      backToCatalogBtn: 'Todos os projetos',
      backToProjectsBtn: 'Voltar aos projetos',
      backToTopBtn: 'Voltar ao início',
      auditPbipBtn: 'Código .pbip no GitHub',
      auditDataBtn: 'Bases CSV',
      auditReadmeBtn: 'README do Projeto',
      auditDocBtn: 'Documentação do Modelo',
      businessTitle: 'Sobre o Negócio e os Dados',
      businessLabel: 'O Negócio',
      dataScopeLabel: 'A Base de Dados',
      starContextTitle: 'O Contexto',
      starSolutionTitle: 'Como Construí',
      starFindingsTitle: 'O Que Descobri',
      questionsSectionTitle: 'Perguntas Que o Painel Responde',
      tipLabel: 'Como explorar',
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
      footerBuiltWith: 'Site estático no GitHub Pages com HTML5, Tailwind, Alpine.js e Power BI em formato .pbip'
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
      heroTitle: 'From raw ERP data to decisions that move the business.',
      heroSubtitle:
        'End-to-end Power BI projects: I clean data with Python and Power Query, model Star Schemas, and version every report in Git with .pbip files, DAX, and open datasets.',
      selectorLabel: 'Select Case',
      catalogLabel: 'Portfolio Projects',
      catalogCountSingular: '1 case available',
      catalogCountPlural: 'cases available',
      projectActiveBadge: 'Active',
      goToProjectBtn: 'Open case',
      backToCatalogBtn: 'All projects',
      backToProjectsBtn: 'Back to projects',
      backToTopBtn: 'Back to top',
      auditPbipBtn: '.pbip Code on GitHub',
      auditDataBtn: 'CSV Datasets',
      auditReadmeBtn: 'Project README',
      auditDocBtn: 'Model Documentation',
      businessTitle: 'About the Business & Data',
      businessLabel: 'The Business',
      dataScopeLabel: 'The Dataset',
      starContextTitle: 'The Context',
      starSolutionTitle: 'How I Built It',
      starFindingsTitle: 'What I Found',
      questionsSectionTitle: 'Questions Answered by the Dashboard',
      tipLabel: 'How to explore',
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
      footerBuiltWith: 'Static site on GitHub Pages built with HTML5, Tailwind, Alpine.js & Power BI .pbip'
    }
  },

  projects: [
    {
      id: '01-lh-nautical',
      slug: '01-lh-nautical',
      category: {
        pt: 'Varejo Náutico e Operações',
        en: 'Marine Retail & Operations'
      },
      tools: ['Power BI', 'Star Schema', 'DAX', 'TMDL', 'Python', 'Power Query M', 'PBIP'],
      title: {
        pt: 'LH Nautical: Margem Real, Canais e Ciclo Financeiro',
        en: 'LH Nautical: Real Margin, Channels & Cash Cycle'
      },
      summary: {
        pt: 'Cruzei 24 tabelas do ERP de uma rede náutica entre 2020 e 2026 para medir lucro líquido real, gargalos de NF-e e ciclo de caixa.',
        en: 'I joined 24 ERP tables from a marine retail network covering 2020 to 2026 to track real net profit, invoice gaps, and cash cycle.'
      },
      businessContext: {
        pt: {
          aboutBusiness:
            'A LH Nautical vende equipamentos e peças náuticas para pessoas físicas e empresas em todo o Brasil, atuando em 14 categorias como motores de popa, eletrônica embarcada, velas, âncoras e segurança. A operação une vendas digitais com 3 lojas físicas e 3 armazéns regionais.',
          aboutData:
            'Trabalhei sobre 24 arquivos CSV exportados do ERP cobrindo 7 anos de histórico, de 2020 a 2026. A base soma 49 mil pedidos, 810 mil itens vendidos, 500 produtos em 1.009 variantes de 12 marcas, 2 mil clientes ativos e 25 fornecedores, incluindo pagamentos, notas fiscais, compras e devoluções.'
        },
        en: {
          aboutBusiness:
            'LH Nautical sells marine equipment and parts to consumers and businesses across Brazil across 14 categories including outboard engines, marine electronics, sails, anchors, and safety gear. Operations combine digital sales with 3 physical stores and 3 regional warehouses.',
          aboutData:
            'I worked with 24 ERP CSV exports spanning 7 years from 2020 to 2026. The dataset covers 49K orders, 810K items sold, 500 products across 1,009 variants from 12 brands, 2K active customers, and 25 suppliers, alongside payments, fiscal invoices, purchasing, and returns.'
        }
      },
      storytelling: {
        pt: {
          context:
            'As vendas no e-commerce, que puxam cerca de 70% da receita, e nas lojas físicas ficavam espalhadas em tabelas do ERP sem cruzar impostos, devoluções e custo das mercadorias. Faltava clareza sobre quanto lucro realmente sobrava e onde estavam os atrasos de emissão de nota fiscal.',
          solution:
            'Validei o esquema dos 24 CSVs em Python com DuckDB e PostgreSQL, tratei a ingestão em Power Query M e modelei um Star Schema com 8 dimensões e 9 tabelas fato no Power BI. Escrevi medidas DAX para DRE real, prazos ponderados de caixa e auditoria de NF-e com código versionado em .pbip.',
          findings:
            'Consolidei R$ 1,13 Bi em receita líquida e R$ 302,4 Mi de lucro com margem próxima de 27%, identificando reação mensal acima de R$ 94 Mi no 4º trimestre. Também mapeei mais de 7,3 mil pedidos pagos ou confirmados ainda sem nota fiscal emitida e concentrei o foco nas devoluções concluídas.',
          howToTest:
            'Filtre por Unidade, Ano e Mês no topo das páginas, compare Lojas Físicas e Armazéns na matriz de performance e navegue entre as visões Estratégico, Operacional e Faturamento.'
        },
        en: {
          context:
            'E-commerce sales, which drive around 70% of revenue, and physical store transactions lived in separate ERP tables without tying in taxes, completed returns, and product costs. Leadership lacked clarity on true net profit and where fiscal invoice bottlenecks were accumulating.',
          solution:
            'I validated all 24 CSV schemas in Python using DuckDB and PostgreSQL, built parameterized Power Query M ingestion, and modeled a Star Schema with 8 dimensions and 9 fact tables in Power BI. I wrote DAX measures for real P&L, cash flow timing, and invoice auditing under Git .pbip version control.',
          findings:
            'The model consolidated R$ 1.13B in net revenue and R$ 302.4M in net profit at a margin near 27%, revealing a strong fourth-quarter rebound above R$ 94M per month. It also exposed over 7.3K paid or confirmed orders missing fiscal invoices and isolated the impact of completed returns.',
          howToTest:
            'Slice by Store or Warehouse, Year, and Month at the top of each page, compare business units in the profitability matrix, and switch across Strategic, Operational, and Billing views.'
        }
      },
      questions: {
        pt: [
          {
            page: 'Estratégico',
            question: 'Quanto sobra de lucro real após impostos, devoluções e custo, e qual canal puxa o resultado?',
            answer:
              'Cruzei a evolução mensal de receita versus lucro com o faturamento por canal e a matriz entre lojas físicas e armazéns, revelando margem próxima de 27% e forte retomada no último trimestre.'
          },
          {
            page: 'Operacional',
            question: 'Onde estão os gargalos de emissão de NF-e e qual é o ritmo de vendas no balcão?',
            answer:
              'Isolei os pedidos pagos ou confirmados sem nota emitida, comparei a média diária das lojas por dia da semana e listei os 10 clientes fiéis que compram em 13 ou mais categorias náuticas.'
          },
          {
            page: 'Faturamento',
            question: 'Como os clientes pagam, quais categorias lideram e o caixa fecha antes dos fornecedores?',
            answer:
              'Quebrei a receita por meio de pagamento e pelas 14 categorias, detalhei ICMS e IPI por unidade e calculei o prazo médio de recebimento frente ao pagamento a fornecedores.'
          }
        ],
        en: [
          {
            page: 'Strategic',
            question: 'How much real profit remains after taxes, returns, and COGS, and which channel leads?',
            answer:
              'I tracked monthly revenue versus profit alongside channel share and a store-versus-warehouse matrix, highlighting a margin near 27% and a fourth-quarter surge above R$ 94M a month.'
          },
          {
            page: 'Operational',
            question: 'Where are fiscal invoice bottlenecks building up and how do physical stores perform daily?',
            answer:
              'I isolated paid or confirmed orders without an issued NF-e, mapped average store sales by weekday, and ranked the top 10 loyal customers buying across 13 or more marine categories.'
          },
          {
            page: 'Billing',
            question: 'Which payment methods and categories lead revenue, and does cash arrive before supplier bills?',
            answer:
              'I broke down revenue by payment method and all 14 categories, detailed ICMS and IPI taxes by unit, and compared weighted customer collection days against supplier payment terms.'
          }
        ]
      },
      kpis: [
        { value: { pt: 'R$ 1,13 Bi', en: 'R$ 1.13B' }, label: { pt: 'Receita Líq.', en: 'Net Revenue' }, accent: 'gold' },
        { value: { pt: 'R$ 302,42 Mi', en: 'R$ 302.42M' }, label: { pt: 'Lucro Líq.', en: 'Net Profit' }, accent: 'emerald' },
        { value: { pt: '26,82%', en: '26.82%' }, label: { pt: 'Margem Real', en: 'Real Margin' }, accent: 'amber' },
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
