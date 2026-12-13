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
 *   tools: ['Power BI', 'SQL', 'Star Schema'],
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
 *     pt: [{ page: 'Estratégico', question: '...', answer: '...', reasoning: '...' }],
 *     en: [{ page: 'Strategic', question: '...', answer: '...', reasoning: '...' }]
 *   },
 *   kpis: [
 *     { value: { pt: 'R$ 10 Mi', en: 'R$ 10M' }, label: { pt: 'Receita Líq.', en: 'Net Revenue' }, accent: 'gold' }
 *   ],
 *   thumbPath: './assets/img/thumbs/02-vendas-comerciais.jpg',
 *   previews: [
 *     { id: 'estrategico', label: { pt: 'Estratégico', en: 'Strategic' }, src: './projects/02-vendas-comerciais/docs/preview_1.jpg' }
 *   ],
 *   iframeUrl: 'https://app.powerbi.com/view?r=SEU_CODIGO_PUBLISH_TO_WEB',
 *   pbipFolderUrl: 'https://github.com/Habini86/habini86.github.io/tree/main/projects/02-vendas-comerciais/powerbi',
 *   scriptUrl: '',
 *   dataFolderUrl: 'https://github.com/Habini86/habini86.github.io/tree/main/projects/02-vendas-comerciais/data/raw',
 *   projectReadmeUrl: 'https://github.com/Habini86/habini86.github.io/blob/main/projects/02-vendas-comerciais/README.md',
 *   docHtmlPath: ''
 * }
 */

window.PORTFOLIO_CONFIG = {
  profile: {
    username: 'Habini86',
    email: 'vinicius11234585@gmail.com',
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
      heroEyebrow: 'Vinicius Zerbini • Business Intelligence e Dados',
      heroTitle: 'Transformo dados complexos em decisões claras de negócio.',
      heroSubtitle:
        'Sou profissional de Business Intelligence e Análise de Dados focado em estruturar bases, modelar indicadores confiáveis e construir painéis que respondem perguntas reais da operação e da diretoria. Aqui reúno meus projetos práticos, as descobertas de cada análise e a documentação técnica por trás das decisões.',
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
      auditScriptBtn: 'Script Python',
      auditDataBtn: 'Bases CSV',
      auditReadmeBtn: 'README do Projeto',
      auditDocBtn: 'Documentação do Modelo',
      jumpToStageBtn: 'Ver Telas do Painel',
      previewTabsAria: 'Prévia das páginas do painel',
      businessTitle: 'Sobre o Negócio e os Dados',
      businessLabel: 'O Negócio',
      dataScopeLabel: 'A Base de Dados',
      starContextTitle: 'O Contexto',
      starSolutionTitle: 'O Trabalho Feito',
      starFindingsTitle: 'O Que Descobri',
      questionsSectionTitle: 'Perguntas Que o Painel Responde',
      questionReasoningLabel: 'Como analisei',
      techDeepDiveEyebrow: 'Bastidores Técnicos',
      techDeepDiveTitle: 'Quer ver como cheguei a esses resultados?',
      techDeepDiveDesc:
        'Separei uma página dedicada às decisões técnicas deste projeto: lá você encontra minha linha de raciocínio analítico por aba, a estrutura de tabelas dimensões e fatos, os relacionamentos e as fórmulas DAX reais usadas no modelo.',
      techDeepDiveCta: 'Ver Detalhamento Técnico e DAX',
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
      footerContactTitle: 'Vamos conversar sobre dados e BI',
      copyEmailBtn: 'Copiar E-mail',
      emailCopiedBtn: 'E-mail copiado',
      contactLinkedinBtn: 'Falar no LinkedIn',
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
      heroEyebrow: 'Vinicius Zerbini • Business Intelligence & Data',
      heroTitle: 'Turning complex data into clear business decisions.',
      heroSubtitle:
        'I am a Business Intelligence and Data Analytics professional focused on structuring raw datasets, modeling reliable metrics, and building interactive dashboards that answer real operational and executive questions. Here I share my practical cases, key findings, and the technical documentation behind each decision.',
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
      auditScriptBtn: 'Python Script',
      auditDataBtn: 'CSV Datasets',
      auditReadmeBtn: 'Project README',
      auditDocBtn: 'Model Documentation',
      jumpToStageBtn: 'Jump to Dashboard',
      previewTabsAria: 'Dashboard page previews',
      businessTitle: 'About the Business & Data',
      businessLabel: 'The Business',
      dataScopeLabel: 'The Dataset',
      starContextTitle: 'The Context',
      starSolutionTitle: 'What I Delivered',
      starFindingsTitle: 'What I Found',
      questionsSectionTitle: 'Questions Answered by the Dashboard',
      questionReasoningLabel: 'How I analyzed it',
      techDeepDiveEyebrow: 'Technical Deep Dive',
      techDeepDiveTitle: 'Want to see how I reached these results?',
      techDeepDiveDesc:
        'I created a dedicated page for the technical decisions behind this project, covering my analytical reasoning per view, the dimensional table structure, relationships, and the actual DAX formulas used in the model.',
      techDeepDiveCta: 'View Technical Details & DAX',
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
      footerContactTitle: 'Let us talk about data and BI',
      copyEmailBtn: 'Copy Email',
      emailCopiedBtn: 'Email copied',
      contactLinkedinBtn: 'Message on LinkedIn',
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
      tools: ['Power BI', 'Python', 'Star Schema'],
      title: {
        pt: 'LH Nautical: Margem Real, Canais e Ciclo Financeiro',
        en: 'LH Nautical: Real Margin, Channels & Cash Cycle'
      },
      summary: {
        pt: 'Cruzei 24 tabelas do ERP de uma rede náutica entre 2020 e 2026 para medir lucro líquido real, gargalos de NF\u2011e e ciclo de caixa.',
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
            'As vendas no e\u2011commerce, que puxam cerca de 70% da receita, e nas lojas físicas ficavam espalhadas em tabelas do ERP sem cruzar impostos, devoluções e custo das mercadorias. Faltava clareza sobre quanto lucro realmente sobrava e onde estavam os atrasos de emissão de nota fiscal.',
          solution:
            'Unifiquei as 24 tabelas do ERP em um modelo único ligado por produto, loja, cliente, pedido e calendário, separando receita líquida real, prazos de pagamento e auditoria fiscal em três visões executivas para diretoria, operação e financeiro.',
          findings:
            'Consolidei R$ 1,13 Bi em receita líquida e R$ 302,4 Mi de lucro com margem próxima de 27%, identificando reação mensal acima de R$ 94 Mi no 4º trimestre. Também mapeei mais de 7,3 mil pedidos pagos ou confirmados ainda sem nota fiscal emitida e concentrei o foco nas devoluções concluídas.',
          howToTest:
            'Filtre por Unidade, Ano e Mês no topo das páginas, compare Lojas Físicas e Armazéns na matriz de performance e navegue entre as visões Estratégico, Operacional e Faturamento.'
        },
        en: {
          context:
            'E\u2011commerce sales, which drive around 70% of revenue, and physical store transactions lived in separate ERP tables without tying in taxes, completed returns, and product costs. Leadership lacked clarity on true net profit and where fiscal invoice bottlenecks were accumulating.',
          solution:
            'I unified all 24 ERP tables into a single analytical model connected by product, unit, customer, order, and calendar, separating real net margin, payment timing, and fiscal auditing into three executive views for leadership, operations, and finance.',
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
            question: 'Quanto sobra de lucro real, qual canal puxa a receita e existe sazonalidade?',
            answer:
              'Sobram R$ 302,4 Mi de lucro líquido com margem estável perto de 27% nas 6 unidades. O e\u2011commerce gera cerca de 70% da receita e a demanda segue forte sazonalidade náutica, com pico no verão em dezembro e janeiro e menor movimento no inverno em julho.',
            reasoning:
              'Cruzei receita bruta, ICMS, IPI, devoluções concluídas e CMV na curva mensal e na matriz entre armazéns e lojas físicas.'
          },
          {
            page: 'Operacional',
            question: 'Onde estão os gargalos de NF\u2011e, quais dias vendem mais e quem são os clientes mais fiéis?',
            answer:
              'Quase 18% dos pedidos pagos ou confirmados seguem sem nota emitida, gargalo que se repete em 2026. As vendas no balcão mantêm constância semanal com picos de quarta, sexta e sábado, e os 10 clientes mais fiéis compram em todas as 14 categorias com ticket acima de R$ 36,5 mil.',
            reasoning:
              'Comparei pedidos pagos com notas fiscais autorizadas, medi a média diária presencial por dia da semana e ranqueei clientes por variedade de categorias.'
          },
          {
            page: 'Faturamento',
            question: 'O que mais pesa na DRE, quais categorias lideram e o caixa fecha antes dos fornecedores?',
            answer:
              'Impostos levam cerca de 21% da receita bruta, enquanto devoluções ficam abaixo de 1%. Hélices lideram com R$ 107 Mi líquidos, os 6 meios de pagamento se equilibram perto de 17% cada e o ciclo financeiro fecha com 32 dias de folga no caixa.',
            reasoning:
              'Abri a DRE por unidade, categoria e meio de pagamento e calculei a diferença entre o prazo médio de recebimento em meio dia e o pagamento a fornecedores em 33 dias.'
          }
        ],
        en: [
          {
            page: 'Strategic',
            question: 'How much real profit remains, which channel leads revenue, and is there seasonality?',
            answer:
              'Net profit reaches R$ 302.4M with a steady margin near 27% across all 6 business units. E\u2011commerce drives roughly 70% of revenue and demand follows sharp marine seasonality, peaking in summer across December and January and dipping in winter in July.',
            reasoning:
              'I combined gross revenue, ICMS, IPI, completed returns, and COGS across the monthly trend and the warehouse-versus-store matrix.'
          },
          {
            page: 'Operational',
            question: 'Where are NF\u2011e bottlenecks, which weekdays sell best, and who are the most loyal buyers?',
            answer:
              'Nearly 18% of paid or confirmed orders still lack an issued invoice, a recurring bottleneck into 2026. Store sales stay consistent all week with peaks on Wednesday, Friday, and Saturday, while the top 10 loyal clients buy across all 14 categories with tickets above R$ 36.5K.',
            reasoning:
              'I cross-checked paid orders against authorized invoices, measured daily store revenue by weekday, and ranked clients by category breadth.'
          },
          {
            page: 'Billing',
            question: 'What weighs most on P&L, which categories lead, and does cash arrive before supplier bills?',
            answer:
              'Taxes take around 21% of gross revenue while returns stay under 1%. Propellers lead net sales at R$ 107M, all 6 payment methods balance near 17% each, and the cash cycle closes with 32 days of working-capital cushion.',
            reasoning:
              'I broke down P&L by unit, category, and payment method and subtracted the 33-day supplier payment term from the half-day customer collection average.'
          }
        ]
      },
      kpis: [
        { value: { pt: 'R$ 1,13 Bi', en: 'R$ 1.13B' }, label: { pt: 'Receita Líq.', en: 'Net Revenue' }, accent: 'gold' },
        { value: { pt: 'R$ 302,42 Mi', en: 'R$ 302.42M' }, label: { pt: 'Lucro Líq.', en: 'Net Profit' }, accent: 'emerald' },
        { value: { pt: '26,82%', en: '26.82%' }, label: { pt: 'Margem Real', en: 'Real Margin' }, accent: 'amber' },
        { value: { pt: '49 Mil', en: '49K' }, label: { pt: 'Pedidos', en: 'Orders' }, accent: 'slate' }
      ],
      thumbPath: './assets/img/thumbs/01-lh-nautical.jpg?v=20261221',
      previews: [
        {
          id: 'estrategico',
          label: { pt: 'Estratégico', en: 'Strategic' },
          src: './projects/01-lh-nautical/docs/preview_estrategico.jpg?v=20261221'
        },
        {
          id: 'operacional',
          label: { pt: 'Operacional', en: 'Operational' },
          src: './projects/01-lh-nautical/docs/preview_operacional.jpg?v=20261221'
        },
        {
          id: 'faturamento',
          label: { pt: 'Faturamento', en: 'Billing' },
          src: './projects/01-lh-nautical/docs/preview_faturamento.jpg?v=20261221'
        }
      ],
      iframeUrl:
        'https://app.powerbi.com/view?r=eyJrIjoiMmEzYjNiYzAtNDJmOS00NTE3LWE2MDctY2Q0OGQzYmQ3MDA4IiwidCI6ImJmYWNkMWU0LWM1M2EtNGEzNS04NTlmLTVhZjdmNDkwZjc2OSJ9&pageName=73cdb22a7d08270352b1',
      pbipFolderUrl:
        'https://github.com/Habini86/habini86.github.io/tree/main/projects/01-lh-nautical/powerbi',
      scriptUrl:
        'https://github.com/Habini86/habini86.github.io/blob/main/projects/01-lh-nautical/scripts/etl_lh_nautical.py',
      dataFolderUrl:
        'https://github.com/Habini86/habini86.github.io/tree/main/projects/01-lh-nautical/data/raw',
      projectReadmeUrl:
        'https://github.com/Habini86/habini86.github.io/blob/main/projects/01-lh-nautical/README.md',
      docHtmlPath: './projects/01-lh-nautical/docs/model-doc.html'
    }
  ]
};
