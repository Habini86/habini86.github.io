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

  analytics: {
    // Cole aqui a URL do App da Web do Google Apps Script (termina com /exec).
    // Enquanto estiver vazio, nenhum dado é enviado pela rede.
    endpointUrl: 'https://script.google.com/macros/s/AKfycbxJypTRjhow9H6FATEumzA9fMV2_z_x9tBv6RQIMTw6OkO4cx2faga9eDcrbmVgLibSoQ/exec',
    allowedHosts: ['habini86.github.io'],
    enableOnLocalhost: false
  },

  i18n: {
    pt: {
      documentTitle: 'Portfólio BI | Habini86',
      brandTitle: 'Habini86',
      brandSubtitle: 'Portfólio BI',
      navAria: 'Links principais',
      catalogAria: 'Catálogo de projetos',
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
        'Estruturo bases de dados, modelo indicadores em Power BI e construo painéis para decisões operacionais e executivas. Em cada projeto, apresento os números encontrados e a documentação técnica do modelo.',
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
      auditDataBtn: 'Bases de Dados',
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
        'Documentei em uma página técnica o raciocínio analítico de cada aba, a estrutura de dimensões e fatos, os relacionamentos do modelo e todas as fórmulas DAX.',
      techDeepDiveCta: 'Ver Detalhamento Técnico e DAX',
      tipLabel: 'Como explorar',
      stageBadge: 'Palco Interativo 16:9',
      facadeEyebrow: 'Preview Executivo • Power BI',
      facadeTitle: 'Relatório Power BI sob demanda',
      facadeSubtitle:
        'Carregue o relatório ao vivo sob demanda, sem pesar na abertura da página.',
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
      footerBuiltWith: 'Site estático no GitHub Pages com HTML5, Tailwind, Alpine.js e Power BI em formato .pbip',
      cookieBannerTitle: 'Aviso de cookies',
      cookieBannerText: 'Este site coleta alguns dados de navegação. Você aceita o uso de cookies?',
      cookieAcceptBtn: 'Aceitar',
      cookieDeclineBtn: 'Recusar',
      footerCookiePrefsBtn: 'Preferências de cookies'
    },
    en: {
      documentTitle: 'BI Portfolio | Habini86',
      brandTitle: 'Habini86',
      brandSubtitle: 'BI Portfolio',
      navAria: 'Main links',
      catalogAria: 'Project catalog',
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
        'I structure datasets, model Power BI metrics, and build dashboards for operational and executive decisions. Each case pairs the business findings with full technical model documentation.',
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
      auditDataBtn: 'Raw Datasets',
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
        'Read the technical page for my analytical reasoning per view, table structure, relationships, and every DAX formula in the model.',
      techDeepDiveCta: 'View Technical Details & DAX',
      tipLabel: 'How to explore',
      stageBadge: '16:9 Interactive Stage',
      facadeEyebrow: 'Executive Preview • Power BI',
      facadeTitle: 'On-Demand Power BI Report',
      facadeSubtitle:
        'Load the live report on demand without slowing down page load.',
      facadeLoadBtn: 'Load Interactive Dashboard',
      unloadBtn: 'Close Embed',
      openFullscreenBtn: 'Open Fullscreen',
      openFullscreenMobileBtn: 'Open Report in Fullscreen',
      mobileStageHint: 'Best interactive experience on mobile:',
      iframeTitlePrefix: 'Interactive Power BI report:',
      footerContactTitle: "Let's talk about data and BI",
      copyEmailBtn: 'Copy Email',
      emailCopiedBtn: 'Email copied',
      contactLinkedinBtn: 'Message on LinkedIn',
      footerBuiltWith: 'Static site on GitHub Pages built with HTML5, Tailwind, Alpine.js & Power BI .pbip',
      cookieBannerTitle: 'Cookie notice',
      cookieBannerText: 'This site collects some browsing data. Do you accept cookies?',
      cookieAcceptBtn: 'Accept',
      cookieDeclineBtn: 'Decline',
      footerCookiePrefsBtn: 'Cookie preferences'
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
            'As vendas do e\u2011commerce, que geram 70% da receita, e das lojas físicas ficavam separadas no ERP sem cruzar impostos, devoluções e custo dos produtos. A gestão não enxergava o lucro real nem os pedidos pagos ainda sem nota fiscal.',
          solution:
            'Unifiquei os 24 CSVs do ERP em um Star Schema conectado por produto, unidade, cliente, pedido e calendário. Organizei DRE líquida, ciclo de caixa e auditoria de NF\u2011e em três visões: Estratégico, Operacional e Faturamento.',
          findings:
            'Consolidei R$ 1,13 Bi em receita líquida e R$ 302,42 Mi de lucro real, com margem de 26,82% e forte alta no 4º trimestre, superando a média mensal acumulada dos 7 anos de R$ 94 Mi. Na auditoria fiscal, expus 7.335 pedidos pagos ou confirmados sem NF\u2011e emitida.',
          howToTest:
            'Filtre por Unidade, Ano e Mês no topo das páginas, compare Lojas Físicas e Armazéns na matriz de performance e navegue entre as visões Estratégico, Operacional e Faturamento.'
        },
        en: {
          context:
            'E\u2011commerce sales, which generate 70% of revenue, and physical store transactions sat in separate ERP tables without tying in taxes, completed returns, and product costs. Management lacked visibility into real net profit and paid orders missing fiscal invoices.',
          solution:
            'I unified all 24 ERP CSVs into a Star Schema linked by product, unit, customer, order, and calendar. I organized net P&L, cash cycle, and NF\u2011e auditing into three views: Strategic, Operational, and Billing.',
          findings:
            'I consolidated R$ 1.13B in net revenue and R$ 302.42M in net profit at a 26.82% margin, with Q4 volume rising above the R$ 94M seven-year monthly average. In fiscal auditing, I flagged 7,335 paid or confirmed orders without an issued invoice.',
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
              'O lucro líquido soma R$ 302,42 Mi, com margem estável de 26,82% nas 6 unidades. O e\u2011commerce gera 70% da receita e a demanda acompanha a sazonalidade náutica: pico no verão entre dezembro e janeiro e menor movimento em julho.',
            reasoning:
              'Cruzei receita bruta, ICMS, IPI, devoluções concluídas e CMV na curva mensal e na matriz entre armazéns e lojas físicas.'
          },
          {
            page: 'Operacional',
            question: 'Onde estão os gargalos de NF\u2011e, quais dias vendem mais e quem são os clientes mais fiéis?',
            answer:
              '17,59% dos pedidos pagos ou confirmados, somando 7.335 pedidos, estão sem NF\u2011e emitida, gargalo recorrente até 2026. No balcão, quarta, sexta e sábado lideram o faturamento diário, e os 10 clientes mais fiéis compram nas 14 categorias com ticket acima de R$ 36,5 mil.',
            reasoning:
              'Comparei pedidos pagos ou confirmados com notas fiscais emitidas e registradas, medi a média diária presencial por dia da semana e ranqueei clientes por variedade de categorias.'
          },
          {
            page: 'Faturamento',
            question: 'O que mais pesa na DRE, quais categorias lideram e o caixa fecha antes dos fornecedores?',
            answer:
              'Impostos consomem 21% da receita bruta, enquanto devoluções concluídas ficam em 0,5%. Hélices lideram a receita líquida com R$ 107 Mi e o ciclo financeiro fecha com 32 dias de folga, recebendo em 0,5 dia e pagando fornecedores em 32,8 dias.',
            reasoning:
              'Abri a DRE por unidade e categoria e calculei a diferença entre o prazo médio de recebimento em 0,5 dia e o pagamento a fornecedores em 32,8 dias.'
          }
        ],
        en: [
          {
            page: 'Strategic',
            question: 'How much real profit remains, which channel leads revenue, and is there seasonality?',
            answer:
              'Net profit totals R$ 302.42M with a steady 26.82% margin across all 6 business units. E\u2011commerce generates 70% of revenue and demand follows marine seasonality: peaking in summer across December and January and dipping in July.',
            reasoning:
              'I combined gross revenue, ICMS, IPI, completed returns, and COGS across the monthly trend and the warehouse-versus-store matrix.'
          },
          {
            page: 'Operational',
            question: 'Where are NF\u2011e bottlenecks, which weekdays sell best, and who are the most loyal buyers?',
            answer:
              '17.59% of paid or confirmed orders, totaling 7,335 orders, lack an issued invoice, a recurring bottleneck through 2026. Store sales peak on Wednesday, Friday, and Saturday, while the top 10 loyal clients buy across all 14 categories with tickets above R$ 36.5K.',
            reasoning:
              'I cross-checked paid or confirmed orders against issued invoice records, measured daily store revenue by weekday, and ranked clients by category breadth.'
          },
          {
            page: 'Billing',
            question: 'What weighs most on P&L, which categories lead, and does cash arrive before supplier bills?',
            answer:
              'Taxes take 21% of gross revenue while completed returns represent 0.5%. Propellers lead net revenue at R$ 107M, and the cash cycle leaves a 32-day working-capital cushion, collecting in 0.5 days versus 32.8 days to pay suppliers.',
            reasoning:
              'I broke down P&L by unit and category and subtracted the 32.8-day supplier payment average from the 0.5-day customer collection average.'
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
    },
    {
      id: 'consumo-papel-disbrava',
      slug: 'consumo-papel-disbrava',
      category: {
        pt: 'Eficiência Operacional e Custos',
        en: 'Operational Efficiency & Costs'
      },
      tools: ['Power BI', 'DAX', 'Power Query'],
      title: {
        pt: 'Grupo Disbrava: Diagnóstico de Consumo de Papel e Processos Manuais',
        en: 'Grupo Disbrava: Paper Consumption & Manual Process Diagnostics'
      },
      summary: {
        pt: 'Diagnostiquei 191.695 páginas impressas em 396 dias para localizar gargalos manuais, normalizar leituras irregulares e medir carga per capita.',
        en: 'I diagnosed 191,695 printed pages over 396 days to locate manual bottlenecks, normalize irregular meter cycles, and measure per-capita load.'
      },
      businessContext: {
        pt: {
          aboutBusiness:
            'O Grupo Disbrava atua no setor automotivo em Araguaína e acompanha o uso físico de papel como indicador direto de rotinas manuais e dispersão de informações entre os setores Financeiro Ford, Pós-Venda Ford e Hyundai Venda.',
          aboutData:
            'Estruturei 13 leituras acumuladas das impressoras formando 12 ciclos de medição ao longo de 396 dias corridos, de julho de 2024 a agosto de 2025. A base reúne contadores separados de impressões via PC e cópias físicas para as 3 localidades e os 32 colaboradores do setor líder.'
        },
        en: {
          aboutBusiness:
            'Grupo Disbrava operates automotive dealerships in Araguaína and tracks physical paper consumption as a direct indicator of manual routines and scattered data across Financeiro Ford, Pós-Venda Ford, and Hyundai Venda.',
          aboutData:
            'I structured 13 cumulative printer meter readings covering 12 measurement cycles over 396 calendar days from July 2024 to August 2025. The dataset separates PC print counters from physical photocopy counters across the 3 units and the 32 employees in the leading department.'
        }
      },
      storytelling: {
        pt: {
          context:
            'Os contadores das impressoras eram coletados em janelas irregulares de 25 a 55 dias corridos. Isso distorcia a comparação mensal e ocultava se o gasto vinha de documentos externos ou de telas impressas no dia a dia.',
          solution:
            'Padronizei as leituras para ciclos equivalentes de 30 dias via coluna calculada em DAX, separei impressões de PC de cópias físicas e criei um painel em duas páginas para auditar custo por resma e carga diária por colaborador.',
          findings:
            'Identifiquei que o Financeiro Ford concentra 66% das 191.695 páginas e que 99% saem direto do computador. O gasto estimado fica entre R$ 5.732 em frente e verso e R$ 11.463 só frente, sinal de rotinas manuais elimináveis.',
          howToTest:
            'Filtre por Localidade, Ano e Mês/Ano no topo das páginas, compare os cenários só frente e frente e verso na Visão Geral e audite cada leitura bruta versus normalizada na Análise Per Capita.'
        },
        en: {
          context:
            'Printer meters were read at irregular intervals from 25 to 55 calendar days. That distorted monthly comparisons and hid whether paper spend came from external paperwork or daily PC printing.',
          solution:
            'I standardized all readings onto a 30-day equivalent baseline using a DAX calculated column, separated PC prints from physical copies, and built a two-page report to audit ream costs and per-employee daily load.',
          findings:
            'I found that Financeiro Ford accounts for 66% of all 191,695 pages, and 99% come straight from PCs. Estimated paper spend ranges from R$ 5,732 with duplex printing to R$ 11,463 single-sided. That points to avoidable manual routines.',
          howToTest:
            'Filter by Location, Year, and Month/Year at the top of each page, compare single-sided versus duplex savings in Overview, and audit raw versus normalized readings in Per Capita Analysis.'
        }
      },
      questions: {
        pt: [
          {
            page: 'Visão Geral',
            question: 'Onde o processo manual se concentra, quanto custa e qual é a origem do papel?',
            answer:
              'O Financeiro Ford responde por 66% com 127.250 páginas, seguido por Pós-Venda Ford com 25% e Hyundai Venda com 8%. Como 99% são impressões de PC contra 1% de cópias, a adoção de frente e verso ou digitalização corta até metade das 383 resmas e dos R$ 11.463 estimados.',
            reasoning:
              'Somei os incrementos mensais por localidade ao longo de 396 dias, calculei a diferença acumulada entre contadores de PC e xerox e precifiquei o custo de R$ 29,90 por resma de 500 folhas.'
          },
          {
            page: 'Análise Per Capita',
            question: 'Qual é o ritmo real por colaborador no Financeiro Ford após corrigir intervalos desiguais?',
            answer:
              'Com os ciclos normalizados para 30 dias, o pico real ocorreu em fevereiro de 2025 com 384 folhas por pessoa, 29% acima da média de 297, e o menor uso em julho com 185 folhas. O setor soma média mensal de 9.490 páginas e ritmo diário de 13,5 folhas por pessoa.',
            reasoning:
              'Normalizei cada ciclo proporcionalmente para 30 dias, dividi o volume pelos 32 colaboradores e por 22 dias úteis e cruzei os valores brutos e ajustados na tabela mensal de auditoria.'
          }
        ],
        en: [
          {
            page: 'Overview',
            question: 'Where are manual processes concentrated, what do they cost, and where do sheets originate?',
            answer:
              'Financeiro Ford accounts for 66% with 127,250 pages, followed by Pós-Venda Ford at 25% and Hyundai Venda at 8%. Because 99% come from PC prints versus 1% physical copies, duplex defaults or digital workflows can cut up to half of the 383 reams and R$ 11,463 estimated cost.',
            reasoning:
              'I summed monthly meter increments per location across 396 days, compared cumulative deltas between PC and copy counters, and modeled costs at R$ 29.90 per 500-sheet ream.'
          },
          {
            page: 'Per Capita Analysis',
            question: 'What is the true workload per employee in Financeiro Ford after fixing uneven intervals?',
            answer:
              'With cycles normalized to 30 days, the real peak occurred in February 2025 at 384 sheets per person, 29% above the 297 average, and the lowest month was July at 185 sheets. The unit averages 9,490 pages per month and 13.5 sheets per person per business day.',
            reasoning:
              'I scaled each reading cycle proportionally to 30 days, divided across 32 employees and 22 business days, and paired raw and normalized metrics inside the monthly audit table.'
          }
        ]
      },
      kpis: [
        { value: { pt: '191.695', en: '191,695' }, label: { pt: 'Páginas Totais', en: 'Total Pages' }, accent: 'gold' },
        { value: { pt: '66%', en: '66%' }, label: { pt: 'Financeiro Ford', en: 'Ford Finance' }, accent: 'amber' },
        { value: { pt: '99%', en: '99%' }, label: { pt: 'Impressão PC', en: 'PC Prints' }, accent: 'emerald' },
        { value: { pt: 'R$ 11.463', en: 'R$ 11,463' }, label: { pt: 'Custo Máximo', en: 'Max Paper Cost' }, accent: 'slate' }
      ],
      thumbPath: './assets/img/thumbs/consumo-papel-disbrava.jpg?v=20261222',
      previews: [
        {
          id: 'visao-geral',
          label: { pt: 'Visão Geral', en: 'Overview' },
          src: './projects/consumo-papel-disbrava/docs/preview_visao_geral.jpg?v=20261222'
        },
        {
          id: 'per-capita',
          label: { pt: 'Análise Per Capita', en: 'Per Capita Analysis' },
          src: './projects/consumo-papel-disbrava/docs/preview_per_capita.jpg?v=20261222'
        }
      ],
      iframeUrl:
        'https://app.powerbi.com/view?r=eyJrIjoiNmQ0MjE2ZmMtZDlkOS00N2I0LWI3ODAtZGIzNzY0ZWFkN2VkIiwidCI6ImJmYWNkMWU0LWM1M2EtNGEzNS04NTlmLTVhZjdmNDkwZjc2OSJ9',
      pbipFolderUrl:
        'https://github.com/Habini86/habini86.github.io/tree/main/projects/consumo-papel-disbrava/powerbi',
      scriptUrl: '',
      dataFolderUrl:
        'https://github.com/Habini86/habini86.github.io/tree/main/projects/consumo-papel-disbrava/data/raw',
      projectReadmeUrl:
        'https://github.com/Habini86/habini86.github.io/blob/main/projects/consumo-papel-disbrava/README.md',
      docHtmlPath: './projects/consumo-papel-disbrava/docs/model-doc.html'
    }
  ]
};
