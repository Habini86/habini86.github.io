document.addEventListener('alpine:init', () => {
  const LANG_STORAGE_KEY = 'habini86_bi_lang';
  const THEME_STORAGE_KEY = 'habini86_bi_theme';

  function getSavedLang() {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'en' ? 'en' : 'pt';
    } catch (_) {
      return 'pt';
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage restrictions in private browsing modes.
    }
  }

  function getSavedTheme() {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'light' ? 'light' : 'dark';
    } catch (_) {
      return 'dark';
    }
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (_) {
      // Ignore storage restrictions in private browsing modes.
    }
  }

  const PROFILE = {
    email: 'vinicius11234585@gmail.com',
    githubUrl: 'https://github.com/Habini86',
    linkedinUrl: 'https://www.linkedin.com/in/vinicius-zerbini/'
  };

  const I18N = {
    pt: {
      brandTitle: 'Habini86',
      brandSubtitle: 'Portfólio BI',
      navAria: 'Links principais',
      skipToContent: 'Pular para o conteúdo principal',
      navGithub: 'GitHub',
      navLinkedin: 'LinkedIn',
      documentTitle: 'Nome do Projeto — Documentação do Modelo Semântico',
      repoPbipBtn: 'Repositório .pbip',
      backPortfolioBtn: 'Voltar ao Portfólio',
      langToggleLabel: 'EN',
      langToggleAria: 'Alternar idioma para Inglês',
      themeToLightAria: 'Alternar para tema claro editorial',
      themeToDarkAria: 'Alternar para tema escuro carvão',
      themeToggleLight: 'Claro',
      themeToggleDark: 'Escuro',
      eyebrow: 'nome_projeto.SemanticModel • Power BI em formato .pbip',
      pageTitle: 'Nome do Projeto — Documentação do Modelo Semântico',
      introPrefix: 'Estruturei os arquivos brutos versionados em',
      introSuffix:
        'em um modelo Star Schema para responder perguntas de negócio, margem e operação.',
      businessHeading: 'Decisões Analíticas e Como Cheguei aos Resultados',
      questionReasoningLabel: 'Como analisei',
      questionFindingLabel: 'Resultado obtido',
      businessSummary:
        'Descreva aqui em 2 ou 3 frases quem é a empresa, o período coberto pela base e como os dados alimentam a tomada de decisão sem parênteses explicativos.',
      pagesOverview: [
        {
          name: 'Executivo',
          question: 'Qual pergunta principal abre a primeira página do relatório?',
          answer:
            'Resuma o resultado numérico principal encontrado na página e o impacto prático revelado pelos dados.',
          reasoning:
            'Explique em primeira pessoa quais colunas, métricas e quebras temporais ou regionais você cruzou.'
        },
        {
          name: 'Operacional',
          question: 'Qual gargalo operacional ou fiscal esta segunda página expõe?',
          answer:
            'Descreva o volume ou percentual crítico descoberto na operação e onde a equipe deve atuar primeiro.',
          reasoning:
            'Mostre como comparou tabelas fato, filtros ou classificações para isolar o gargalo.'
        }
      ],
      dimensionsLabel: 'Dimensões',
      dimensionsCount: '3',
      dimensionsDesc: 'Calendário, Produto e Cliente',
      factsLabel: 'Tabelas Fato',
      factsCount: '1',
      factsDesc: 'Vendas e movimentações principais',
      pagesLabel: 'Páginas do Relatório',
      pagesCount: '2',
      pagesDesc: 'Executivo e Operacional',
      rawLabel: 'Bases Raw',
      rawCount: 'X CSVs',
      rawDesc: 'Ingestão parametrizada via Power Query M',
      structureHeading: 'Estrutura Dimensional: 3 Dimensões e 1 Tabela Fato',
      structureIntro:
        'Explique em 1ª pessoa sua estratégia de tempo (__PBI_TimeIntelligenceEnabled), total de relacionamentos ativos e inativos em relationships.tmdl, direção de filtro (*:1), dimensão compartilhada e eventuais cuidados contra ambiguidade ou propagação unidirecional.',
      colTable: 'Tabela',
      colType: 'Papel no Modelo',
      colKeys: 'Chaves de Relacionamento em relationships.tmdl',
      daxHeadingPrefix: 'Catálogo de Medidas DAX em',
      daxSectionIntro:
        'Organizei as medidas do modelo por pastas para separar indicadores exibidos nos visuais, medidas auxiliares que alimentam terceiras e formatação dinâmica.',
      measuresCountSuffix: 'medidas',
      feedsLabel: 'Alimenta',
      roleLabels: {
        visual: 'Exibida no painel',
        helper: 'Auxiliar de cálculo',
        format: 'Rótulo e cor dinâmica',
        audit: 'Apoio analítico'
      },
      measureGroups: [
        {
          folder: '01 - DRE e Margem Real',
          accent: 'amber',
          items: [
            {
              name: 'Faturamento_Liquido',
              role: 'visual',
              feeds: 'Base para Lucro_Liquido_Real e Margem Lucro (%)',
              why: 'Subtraí impostos e devoluções concluídas de Faturamento_Bruto para isolar a receita retida pela empresa. Explique aqui se houver propagação via TREATAS entre fatos.',
              code: 'Faturamento_Liquido =\n[Faturamento_Bruto] - [Impostos_Vendas] - [Total_Devolucoes]'
            },
            {
              name: 'CMV_Total',
              role: 'helper',
              feeds: 'Deduzida para calcular Lucro_Liquido_Real',
              why: 'Iterei fVendas com SUMX buscando cost_price via RELATED(dProdutos[cost_price]) pelo relacionamento ativo *:1 para preservar o custo unitário exato de cada item.',
              code: 'CMV_Total =\nSUMX(\n    fVendas,\n    fVendas[quantity] * RELATED(dProdutos[cost_price])\n)'
            }
          ]
        },
        {
          folder: '02 - Dashboard e Auditoria',
          accent: 'amber',
          items: [
            {
              name: 'Status_Semaforo',
              role: 'format',
              feeds: 'Rótulo dinâmico no cartão de desempenho',
              why: 'Converti a comparação frente à meta em texto executivo direto para evitar interpretação manual no cartão.',
              code: 'Status_Semaforo =\nIF([Margem_Real] >= 0.25, "Margem dentro da meta", "Margem abaixo da meta")'
            },
            {
              name: 'Pedidos_Pendentes',
              role: 'audit',
              feeds: '',
              why: 'Apliquei EXCEPT entre conjuntos de order_id em fVendas e fNotasFiscais para isolar pendências sem habilitar filtro bidirecional global.',
              code: 'Pedidos_Pendentes =\nCOUNTROWS(EXCEPT(VALUES(fVendas[order_id]), VALUES(fNotasFiscais[order_id])))'
            }
          ]
        }
      ],
      footerContactTitle: 'Vamos conversar sobre dados e BI',
      copyEmailBtn: 'Copiar E-mail',
      emailCopiedBtn: 'E-mail copiado',
      contactLinkedinBtn: 'Falar no LinkedIn',
      footerText: 'Projeto BI • Documentação extraída do modelo TMDL versionado no GitHub Pages',
      tables: [
        { name: 'dCalendario', isFact: false, type: 'Dimensão', keys: 'Date liga com created_at na tabela fato' },
        { name: 'dProdutos', isFact: false, type: 'Dimensão', keys: 'id_produto conecta com fVendas.id_produto' },
        { name: 'dClientes', isFact: false, type: 'Dimensão', keys: 'id_cliente conecta com fVendas.id_cliente' },
        { name: 'fVendas', isFact: true, type: 'Fato', keys: 'created_at, id_produto, id_cliente' }
      ]
    },
    en: {
      brandTitle: 'Habini86',
      brandSubtitle: 'BI Portfolio',
      navAria: 'Main links',
      skipToContent: 'Skip to main content',
      navGithub: 'GitHub',
      navLinkedin: 'LinkedIn',
      documentTitle: 'Project Name — Semantic Model Documentation',
      repoPbipBtn: '.pbip Repo',
      backPortfolioBtn: 'Back to Portfolio',
      langToggleLabel: 'PT',
      langToggleAria: 'Switch language to Portuguese',
      themeToLightAria: 'Switch to light editorial theme',
      themeToDarkAria: 'Switch to dark charcoal theme',
      themeToggleLight: 'Light',
      themeToggleDark: 'Dark',
      eyebrow: 'project_name.SemanticModel • Power BI .pbip Project',
      pageTitle: 'Project Name — Semantic Model Documentation',
      introPrefix: 'I structured the raw source tables stored in',
      introSuffix:
        'into a Star Schema semantic model built to answer margin, operations, and business performance questions.',
      businessHeading: 'Analytical Decisions and How I Reached the Results',
      questionReasoningLabel: 'How I analyzed it',
      questionFindingLabel: 'Key finding',
      businessSummary:
        'Summarize in 2 or 3 crisp sentences who the company is, the dataset date range, and how the report supports daily decisions without explanatory parentheses.',
      pagesOverview: [
        {
          name: 'Executive',
          question: 'Which core business question opens the first report page?',
          answer:
            'State the headline numeric finding surfaced on the page and the practical business decision it supports.',
          reasoning:
            'Explain in first person which columns, metrics, and time or unit breakdowns you combined.'
        },
        {
          name: 'Operational',
          question: 'Which operational or compliance bottleneck does this second page reveal?',
          answer:
            'Highlight the critical count or percentage uncovered and where teams should act first.',
          reasoning:
            'Describe how you cross-checked fact tables, filters, or classifications to isolate the gap.'
        }
      ],
      dimensionsLabel: 'Dimensions',
      dimensionsCount: '3',
      dimensionsDesc: 'Calendar, Product, and Customer',
      factsLabel: 'Fact Tables',
      factsCount: '1',
      factsDesc: 'Core sales and transactions',
      pagesLabel: 'Report Pages',
      pagesCount: '2',
      pagesDesc: 'Executive and Operational',
      rawLabel: 'Raw Sources',
      rawCount: 'X CSVs',
      rawDesc: 'Parameterized ingestion via Power Query M',
      structureHeading: 'Dimensional Structure: 3 Dimensions and 1 Fact Table',
      structureIntro:
        'Explain in first person your time-intelligence strategy (__PBI_TimeIntelligenceEnabled), total active and inactive relationships in relationships.tmdl, *:1 filter direction, shared dimensions, and any ambiguity or single-direction propagation caveats.',
      colTable: 'Table',
      colType: 'Model Role',
      colKeys: 'Join Keys in relationships.tmdl',
      daxHeadingPrefix: 'Catalog of DAX Measures in',
      daxSectionIntro:
        'I grouped semantic measures into folders to separate visual KPIs, intermediate helper calculations that feed downstream formulas, and dynamic report formatting.',
      measuresCountSuffix: 'measures',
      feedsLabel: 'Feeds',
      roleLabels: {
        visual: 'Shown in visuals',
        helper: 'Helper measure',
        format: 'Dynamic label & color',
        audit: 'Analytical support'
      },
      measureGroups: [
        {
          folder: '01 - P&L and Real Margin',
          accent: 'amber',
          items: [
            {
              name: 'Faturamento_Liquido',
              role: 'visual',
              feeds: 'Base for Lucro_Liquido_Real and Margem Lucro (%)',
              why: 'I subtracted taxes and completed returns from Faturamento_Bruto to isolate net retained revenue. Note here if TREATAS propagates filters between facts.',
              code: 'Faturamento_Liquido =\n[Faturamento_Bruto] - [Impostos_Vendas] - [Total_Devolucoes]'
            },
            {
              name: 'CMV_Total',
              role: 'helper',
              feeds: 'Subtracted to compute Lucro_Liquido_Real',
              why: 'I iterated fVendas with SUMX pulling cost_price via RELATED(dProdutos[cost_price]) across the active *:1 join to preserve exact unit cost per item.',
              code: 'CMV_Total =\nSUMX(\n    fVendas,\n    fVendas[quantity] * RELATED(dProdutos[cost_price])\n)'
            }
          ]
        },
        {
          folder: '02 - Dashboard & Auditing',
          accent: 'amber',
          items: [
            {
              name: 'Status_Semaforo',
              role: 'format',
              feeds: 'Dynamic label inside performance KPI card',
              why: 'I mapped target variance into plain executive wording so readers do not need to interpret thresholds manually.',
              code: 'Status_Semaforo =\nIF([Margem_Real] >= 0.25, "Margin on target", "Margin below target")'
            },
            {
              name: 'Pedidos_Pendentes',
              role: 'audit',
              feeds: '',
              why: 'I applied EXCEPT between order_id sets in fVendas and fNotasFiscais to flag missing invoices without enabling model-wide bidirectional filtering.',
              code: 'Pedidos_Pendentes =\nCOUNTROWS(EXCEPT(VALUES(fVendas[order_id]), VALUES(fNotasFiscais[order_id])))'
            }
          ]
        }
      ],
      footerContactTitle: "Let's talk about data and BI",
      copyEmailBtn: 'Copy Email',
      emailCopiedBtn: 'Email copied',
      contactLinkedinBtn: 'Message on LinkedIn',
      footerText: 'BI Project • Documentation extracted from the versioned TMDL model on GitHub Pages',
      tables: [
        { name: 'dCalendario', isFact: false, type: 'Dimension', keys: 'Date links to created_at in fact table' },
        { name: 'dProdutos', isFact: false, type: 'Dimension', keys: 'id_produto links to fVendas.id_produto' },
        { name: 'dClientes', isFact: false, type: 'Dimension', keys: 'id_cliente links to fVendas.id_cliente' },
        { name: 'fVendas', isFact: true, type: 'Fact', keys: 'created_at, id_produto, id_cliente' }
      ]
    }
  };

  Alpine.data('modelDocApp', () => ({
    lang: getSavedLang(),
    theme: getSavedTheme(),
    openDaxFolder: null,
    emailCopied: false,

    init() {
      this.syncDocumentTheme();
      this.syncDocumentMeta();
      this.refreshIcons();
    },

    get t() {
      return I18N[this.lang] || I18N.pt;
    },

    get profile() {
      return PROFILE;
    },

    measureAccentClass(accent) {
      if (accent === 'success') return 'text-semantic-success';
      if (accent === 'gold') return 'text-kpi-gold';
      return 'text-accent-link';
    },

    roleBadgeClass(role) {
      if (role === 'helper') return 'bg-canvas text-kpi-gold border-subtle';
      if (role === 'format') return 'bg-canvas text-semantic-success border-subtle';
      if (role === 'audit') return 'bg-canvas text-ink-secondary border-subtle';
      return 'bg-accent-surface text-accent-link border-accent-border';
    },

    toggleDaxFolder(folder, detailsEl) {
      const willOpen = this.openDaxFolder !== folder;
      this.openDaxFolder = willOpen ? folder : null;
      this.refreshIcons();
      if (willOpen && detailsEl) {
        this.$nextTick(() => {
          const headerOffset = 84;
          const targetTop = detailsEl.getBoundingClientRect().top + window.scrollY - headerOffset;
          window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
        });
      }
    },

    copyEmail() {
      const email = this.profile && this.profile.email;
      if (!email) return;
      const done = () => {
        this.emailCopied = true;
        this.refreshIcons();
        window.setTimeout(() => {
          this.emailCopied = false;
        }, 2500);
      };
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(email).then(done).catch(() => this.fallbackCopy(email, done));
      } else {
        this.fallbackCopy(email, done);
      }
    },

    fallbackCopy(text, onDone) {
      try {
        const el = document.createElement('textarea');
        el.value = text;
        el.setAttribute('readonly', '');
        el.style.position = 'absolute';
        el.style.left = '-9999px';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        onDone();
      } catch (_) {
        // Ignore clipboard errors in restricted contexts.
      }
    },

    toggleTheme() {
      this.theme = this.theme === 'dark' ? 'light' : 'dark';
      saveTheme(this.theme);
      this.syncDocumentTheme();
      this.refreshIcons();
    },

    syncDocumentTheme() {
      document.documentElement.classList.toggle('dark', this.theme === 'dark');
      document.documentElement.classList.toggle('light', this.theme === 'light');
    },

    toggleLang() {
      this.lang = this.lang === 'pt' ? 'en' : 'pt';
      saveLang(this.lang);
      this.syncDocumentMeta();
      this.refreshIcons();
    },

    syncDocumentMeta() {
      document.documentElement.lang = this.lang === 'en' ? 'en' : 'pt-BR';
      document.title = this.t.documentTitle;
    },

    refreshIcons() {
      this.$nextTick(() => {
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
          window.lucide.createIcons();
        }
      });
    }
  }));
});
