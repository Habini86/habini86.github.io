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
      brandSubtitle: 'BI Portfolio',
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
      introPrefix: 'Neste documento mostro como transformei os arquivos brutos versionados em',
      introSuffix:
        'em um modelo Star Schema pronto para responder perguntas de negócio, margem e operação sem depender de planilhas isoladas.',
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
              feeds: 'Base para Lucro_Liquido_Real e Margem Lucro %',
              why: 'Calcula a receita líquida efetiva descontando impostos e devoluções concluídas.',
              code: 'Faturamento_Liquido =\n[Faturamento_Bruto] - [Impostos_Vendas] - [Total_Devolucoes]'
            },
            {
              name: 'CMV_Total',
              role: 'helper',
              feeds: 'Deduzida para calcular Lucro_Liquido_Real',
              why: 'Multiplica a quantidade vendida pelo custo unitário cadastrado na dimensão de produtos.',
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
              why: 'Traduz a variação frente à meta em uma mensagem direta para leitura executiva.',
              code: 'Status_Semaforo =\nIF([Margem_Real] >= 0.25, "Margem dentro da meta", "Margem abaixo da meta")'
            },
            {
              name: 'Pedidos_Pendentes',
              role: 'audit',
              feeds: '',
              why: 'Isola pedidos pagos que ainda aguardam emissão fiscal ou confirmação operacional.',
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
      introPrefix: 'Here I document how I transformed raw source tables stored in',
      introSuffix:
        'into a Star Schema semantic model built to answer margin, operations, and business performance questions without relying on standalone spreadsheets.',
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
              feeds: 'Base for Lucro_Liquido_Real and Margem Lucro %',
              why: 'Calculates true net revenue retained after deducting sales taxes and completed returns.',
              code: 'Faturamento_Liquido =\n[Faturamento_Bruto] - [Impostos_Vendas] - [Total_Devolucoes]'
            },
            {
              name: 'CMV_Total',
              role: 'helper',
              feeds: 'Subtracted to compute Lucro_Liquido_Real',
              why: 'Multiplies sold quantities by unit cost from the product dimension table.',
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
              why: 'Translates target variance into clear executive wording inside the summary card.',
              code: 'Status_Semaforo =\nIF([Margem_Real] >= 0.25, "Margin on target", "Margin below target")'
            },
            {
              name: 'Pedidos_Pendentes',
              role: 'audit',
              feeds: '',
              why: 'Isolates paid orders that are still waiting for fiscal invoicing or fulfillment.',
              code: 'Pedidos_Pendentes =\nCOUNTROWS(EXCEPT(VALUES(fVendas[order_id]), VALUES(fNotasFiscais[order_id])))'
            }
          ]
        }
      ],
      footerContactTitle: 'Let us talk about data and BI',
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
