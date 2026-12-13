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

  const I18N = {
    pt: {
      documentTitle: 'LH Nautical — Documentação do Modelo Semântico (TMDL / DAX)',
      docBadge: 'TMDL / DAX',
      headerTitle: 'LH Nautical — Modelo Semântico',
      repoPbipBtn: 'Repositório .pbip',
      backPortfolioBtn: 'Voltar ao Portfólio',
      langToggleLabel: 'EN',
      langToggleAria: 'Alternar idioma para Inglês',
      themeToLightAria: 'Alternar para tema claro editorial',
      themeToDarkAria: 'Alternar para tema escuro carvão',
      themeToggleLight: 'Claro',
      themeToggleDark: 'Escuro',
      eyebrow: 'lh_nautical.SemanticModel • Auditável',
      pageTitle: 'LH Nautical — Documentação do Modelo Semântico (TMDL / DAX)',
      introPrefix: 'Especificação técnica extraída diretamente dos arquivos TMDL e PBIR em',
      introSuffix:
        'cobrindo tabelas dimensionais, fatos, chaves de relacionamento e medidas DAX de DRE, fluxo de caixa e auditoria fiscal.',
      dimensionsLabel: 'Dimensões',
      dimensionsDesc: 'Calendário, Cliente, Produto, Loja, Pedido',
      factsLabel: 'Tabelas Fato',
      factsDesc: 'Vendas, Compras, Devoluções, NF-e, Estoque',
      pagesLabel: 'Páginas PBIR',
      pagesDesc: 'Estratégico, Operacional, Faturamento',
      rawLabel: 'Bases Raw',
      rawCount: '24 CSVs',
      rawDesc: 'Ingestão parametrizada via Power Query M',
      structureHeading: 'Estrutura Dimensional (8 Dimensões & 9 Fatos)',
      colTable: 'Tabela',
      colType: 'Tipo',
      colKeys: 'Chaves de Junção (relationships.tmdl)',
      daxHeadingPrefix: 'Principais Medidas DAX',
      daxFolderDre: '01 - DRE & Margem Real',
      daxFolderCashflow: '02 - Prazos Médios Ponderados (Fluxo de Caixa)',
      daxFolderPareto: '04 - Curva de Pareto (Devoluções)',
      daxFolderDashboard: '05 - Dashboard',
      footerText: 'LH Nautical • Documentação gerada a partir do modelo TMDL versionado em GitHub Pages',
      tables: [
        { name: 'dCalendario', isFact: false, type: 'Dimensão', keys: 'Date → created_at / placed_at / paid_at / updated_at nas fatos' },
        { name: 'dCliente', isFact: false, type: 'Dimensão', keys: 'customer_id → fVendas, fDevolucoes' },
        { name: 'dProduto', isFact: false, type: 'Dimensão', keys: 'id_product_variants → product_variant_id (fVendas, fCompras, Estoque, Catálogo, dCaracteristicasProduto)' },
        { name: 'dCaracteristicasProduto', isFact: false, type: 'Dimensão (Snowflake)', keys: 'product_variant_id → dProduto.id_product_variants' },
        { name: 'dLoja', isFact: false, type: 'Dimensão', keys: 'id_locations → location_id / destination_location_id / received_at_location_id' },
        { name: 'dFuncionario', isFact: false, type: 'Dimensão', keys: 'id_employees → fVendas.salesperson_id, fCompras.buyer_id' },
        { name: 'dFornecedor', isFact: false, type: 'Dimensão', keys: 'id_suppliers → fCompras.supplier_id, fCatalogoFornecedor.supplier_id' },
        { name: 'dPedido', isFact: false, type: 'Dimensão', keys: 'order_id → fVendas, fPagamentos, fNotasFiscais, fDevolucoes' },
        { name: 'fVendas', isFact: true, type: 'Fato', keys: 'created_at, customer_id, product_variant_id, location_id, salesperson_id, order_id' },
        { name: 'fCompras', isFact: true, type: 'Fato', keys: 'created_at, product_variant_id, destination_location_id, supplier_id, buyer_id' },
        { name: 'fDevolucoes', isFact: true, type: 'Fato', keys: 'created_at, customer_id, received_at_location_id, order_id' },
        { name: 'fNotasFiscais', isFact: true, type: 'Fato', keys: 'created_at, order_id' },
        { name: 'fPagamentos', isFact: true, type: 'Fato', keys: 'created_at, order_id' },
        { name: 'fMovimentacaoEstoque', isFact: true, type: 'Fato', keys: 'created_at, product_variant_id, location_id' },
        { name: 'fPosicaoEstoque', isFact: true, type: 'Fato', keys: 'updated_at, product_variant_id, location_id' },
        { name: 'fRecebimentos', isFact: true, type: 'Fato', keys: 'created_at, received_at (inativo) → dCalendario.Date' },
        { name: 'fCatalogoFornecedor', isFact: true, type: 'Fato', keys: 'created_at, product_variant_id, supplier_id' }
      ]
    },
    en: {
      documentTitle: 'LH Nautical — Semantic Model Documentation (TMDL / DAX)',
      docBadge: 'TMDL / DAX',
      headerTitle: 'LH Nautical — Semantic Model',
      repoPbipBtn: '.pbip Repo',
      backPortfolioBtn: 'Back to Portfolio',
      langToggleLabel: 'PT',
      langToggleAria: 'Switch language to Portuguese',
      themeToLightAria: 'Switch to light editorial theme',
      themeToDarkAria: 'Switch to dark charcoal theme',
      themeToggleLight: 'Light',
      themeToggleDark: 'Dark',
      eyebrow: 'lh_nautical.SemanticModel • Auditable',
      pageTitle: 'LH Nautical — Semantic Model Documentation (TMDL / DAX)',
      introPrefix: 'Technical specification extracted directly from the TMDL and PBIR files in',
      introSuffix:
        'covering dimensional tables, fact tables, relationship keys, and DAX measures for P&L, cash flow, and tax auditing.',
      dimensionsLabel: 'Dimensions',
      dimensionsDesc: 'Calendar, Customer, Product, Store, Order',
      factsLabel: 'Fact Tables',
      factsDesc: 'Sales, Purchases, Returns, Invoices, Inventory',
      pagesLabel: 'PBIR Pages',
      pagesDesc: 'Strategic, Operational, Billing',
      rawLabel: 'Raw Sources',
      rawCount: '24 CSVs',
      rawDesc: 'Parameterized ingestion via Power Query M',
      structureHeading: 'Dimensional Structure (8 Dimensions & 9 Facts)',
      colTable: 'Table',
      colType: 'Type',
      colKeys: 'Join Keys (relationships.tmdl)',
      daxHeadingPrefix: 'Core DAX Measures',
      daxFolderDre: '01 - P&L & Real Margin',
      daxFolderCashflow: '02 - Weighted Average Terms (Cash Flow)',
      daxFolderPareto: '04 - Pareto Curve (Returns)',
      daxFolderDashboard: '05 - Dashboard',
      footerText: 'LH Nautical • Documentation generated from the versioned TMDL model on GitHub Pages',
      tables: [
        { name: 'dCalendario', isFact: false, type: 'Dimension', keys: 'Date → created_at / placed_at / paid_at / updated_at across fact tables' },
        { name: 'dCliente', isFact: false, type: 'Dimension', keys: 'customer_id → fVendas, fDevolucoes' },
        { name: 'dProduto', isFact: false, type: 'Dimension', keys: 'id_product_variants → product_variant_id (fVendas, fCompras, Inventory, Catalog, dCaracteristicasProduto)' },
        { name: 'dCaracteristicasProduto', isFact: false, type: 'Dimension (Snowflake)', keys: 'product_variant_id → dProduto.id_product_variants' },
        { name: 'dLoja', isFact: false, type: 'Dimension', keys: 'id_locations → location_id / destination_location_id / received_at_location_id' },
        { name: 'dFuncionario', isFact: false, type: 'Dimension', keys: 'id_employees → fVendas.salesperson_id, fCompras.buyer_id' },
        { name: 'dFornecedor', isFact: false, type: 'Dimension', keys: 'id_suppliers → fCompras.supplier_id, fCatalogoFornecedor.supplier_id' },
        { name: 'dPedido', isFact: false, type: 'Dimension', keys: 'order_id → fVendas, fPagamentos, fNotasFiscais, fDevolucoes' },
        { name: 'fVendas', isFact: true, type: 'Fact', keys: 'created_at, customer_id, product_variant_id, location_id, salesperson_id, order_id' },
        { name: 'fCompras', isFact: true, type: 'Fact', keys: 'created_at, product_variant_id, destination_location_id, supplier_id, buyer_id' },
        { name: 'fDevolucoes', isFact: true, type: 'Fact', keys: 'created_at, customer_id, received_at_location_id, order_id' },
        { name: 'fNotasFiscais', isFact: true, type: 'Fact', keys: 'created_at, order_id' },
        { name: 'fPagamentos', isFact: true, type: 'Fact', keys: 'created_at, order_id' },
        { name: 'fMovimentacaoEstoque', isFact: true, type: 'Fact', keys: 'created_at, product_variant_id, location_id' },
        { name: 'fPosicaoEstoque', isFact: true, type: 'Fact', keys: 'updated_at, product_variant_id, location_id' },
        { name: 'fRecebimentos', isFact: true, type: 'Fact', keys: 'created_at, received_at (inactive) → dCalendario.Date' },
        { name: 'fCatalogoFornecedor', isFact: true, type: 'Fact', keys: 'created_at, product_variant_id, supplier_id' }
      ]
    }
  };

  Alpine.data('modelDocApp', () => ({
    lang: getSavedLang(),
    theme: getSavedTheme(),

    init() {
      this.syncDocumentTheme();
      this.syncDocumentMeta();
      this.refreshIcons();
    },

    get t() {
      return I18N[this.lang] || I18N.pt;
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
