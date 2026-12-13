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
      documentTitle: 'LH Nautical — Documentação do Modelo Semântico',
      docBadge: 'TMDL • DAX',
      headerTitle: 'LH Nautical — Modelo Semântico',
      repoPbipBtn: 'Repositório .pbip',
      backPortfolioBtn: 'Voltar ao Portfólio',
      langToggleLabel: 'EN',
      langToggleAria: 'Alternar idioma para Inglês',
      themeToLightAria: 'Alternar para tema claro editorial',
      themeToDarkAria: 'Alternar para tema escuro carvão',
      themeToggleLight: 'Claro',
      themeToggleDark: 'Escuro',
      eyebrow: 'lh_nautical.SemanticModel • Power BI em formato .pbip',
      pageTitle: 'LH Nautical — Documentação do Modelo Semântico',
      introPrefix: 'Neste documento mostro como transformei os 24 arquivos CSV do ERP versionados em',
      introSuffix:
        'em um modelo Star Schema pronto para responder perguntas de margem, operação e fluxo de caixa sem depender de planilhas soltas.',
      businessHeading: 'O Negócio e as Páginas do Painel',
      businessSummary:
        'A LH Nautical vende peças e equipamentos náuticos em 14 categorias e 12 marcas para clientes pessoa física e jurídica. A base cobre 7 anos entre 2020 e 2026 com 3 lojas físicas, 3 armazéns regionais e o canal de e-commerce, que concentra cerca de 70% da receita.',
      pagesOverview: [
        {
          name: 'Estratégico',
          question: 'Quanto sobra de lucro real após impostos, devoluções e custo das mercadorias?',
          visuals:
            'Reúne a curva mensal de faturamento versus lucro, participação por canal, matriz de unidades entre lojas e armazéns e os cartões de pedidos, itens e clientes ativos.'
        },
        {
          name: 'Operacional',
          question: 'Onde estão os atrasos de NF-e e qual é o ritmo diário do balcão?',
          visuals:
            'Cruza pedidos pagos ou confirmados com notas autorizadas para expor mais de 7,3 mil pendências, mostra a média diária de vendas por dia da semana e lista os 10 clientes fiéis presentes em 13 ou mais categorias.'
        },
        {
          name: 'Faturamento',
          question: 'Como os clientes pagam, quais categorias lideram e como fecha o ciclo de caixa?',
          visuals:
            'Detalha faturamento por meio de pagamento, receita líquida pelas 14 categorias, matriz de ICMS e IPI por unidade e prazos médios ponderados de recebimento e pagamento.'
        }
      ],
      dimensionsLabel: 'Dimensões',
      dimensionsDesc: 'Calendário, Cliente, Produto, Loja e Pedido',
      factsLabel: 'Tabelas Fato',
      factsDesc: 'Vendas, Compras, Devoluções, NF-e e Estoque',
      pagesLabel: 'Páginas do Relatório',
      pagesDesc: 'Estratégico, Operacional e Faturamento',
      rawLabel: 'Bases CSV',
      rawCount: '24 CSVs',
      rawDesc: 'Ingestão parametrizada via Power Query M',
      structureHeading: 'Estrutura Dimensional: 8 Dimensões e 9 Tabelas Fato',
      colTable: 'Tabela',
      colType: 'Papel no Modelo',
      colKeys: 'Chaves de Relacionamento em relationships.tmdl',
      daxHeadingPrefix: 'Principais Medidas DAX em',
      measures: [
        {
          folder: 'DRE e Margem Real',
          name: 'Faturamento_Liquido',
          accent: 'amber',
          why: 'Calculei a receita efetiva que fica na empresa após descontar impostos sobre vendas e devoluções concluídas.',
          code: 'Faturamento_Liquido =\n    [Faturamento_Bruto] - [Impostos_Vendas] - [Total_Devolucoes]'
        },
        {
          folder: 'DRE e Margem Real',
          name: 'Margem Lucro %',
          accent: 'amber',
          why: 'Medi quanto do faturamento líquido vira lucro real após abater o custo das mercadorias vendidas, protegendo divisões por zero.',
          code: 'Margem Lucro (%) =\nVAR vFatLiquido = [Faturamento_Liquido]\nVAR vLucroLiquido = [Lucro_Liquido_Real]\nRETURN\nIF(\n    ISBLANK(vFatLiquido) || vFatLiquido <= 0,\n    0,\n    DIVIDE(vLucroLiquido, vFatLiquido, 0)\n)'
        },
        {
          folder: 'Fluxo de Caixa',
          name: 'PMR_Dias',
          accent: 'gold',
          why: 'Descobri em quantos dias em média o pagamento aprovado entra no caixa desde o pedido, ponderando pelo valor de cada parcela.',
          code: 'PMR_Dias =\nVAR TabPag =\n    FILTER(\n        fPagamentos,\n        NOT(ISBLANK(fPagamentos[paid_at])) && fPagamentos[status] = "approved"\n    )\nRETURN\nDIVIDE(\n    SUMX(\n        TabPag,\n        VAR DataVenda = LOOKUPVALUE(fVendas[placed_at], fVendas[order_id], fPagamentos[order_id])\n        RETURN\n        IF(\n            NOT(ISBLANK(DataVenda)),\n            DATEDIFF(DataVenda, fPagamentos[paid_at], DAY) * fPagamentos[amount],\n            0\n        )\n    ),\n    SUMX(TabPag, fPagamentos[amount]),\n    0\n)'
        },
        {
          folder: 'Curva de Pareto de Devoluções',
          name: 'Pareto_Acumulado_Devolucoes_%',
          accent: 'success',
          why: 'Ordenei os produtos que mais geram reembolso concluído para priorizar onde atuar na qualidade e logística.',
          code: 'Pareto_Acumulado_Devolucoes_% =\nVAR ValorAtual = [Valor_Devolucao_Produto]\n\nRETURN\nIF(\n    ISBLANK(ValorAtual) || ValorAtual <= 0,\n    BLANK(),\n    VAR TabelaProdutos =\n        ADDCOLUMNS(\n            ALLSELECTED(dProduto[name_products]),\n            "@ValorDev", [Valor_Devolucao_Produto]\n        )\n    VAR TotalGeral = SUMX(TabelaProdutos, [@ValorDev])\n    VAR Acumulado =\n        SUMX(\n            FILTER(\n                TabelaProdutos,\n                [@ValorDev] >= ValorAtual\n            ),\n            [@ValorDev]\n        )\n    RETURN\n    DIVIDE(Acumulado, TotalGeral, 0)\n)'
        },
        {
          folder: 'Auditoria Fiscal',
          name: 'Pedidos_Pendentes_NFe',
          accent: 'amber',
          why: 'Cruzei pedidos pagos ou confirmados com as notas autorizadas para apontar quantos ainda aguardam emissão de NF-e.',
          code: 'Pedidos_Pendentes_NFe =\nVAR vPedidosPagos =\n    CALCULATETABLE(\n        VALUES(fVendas[order_id]),\n        fVendas[status] IN {"paid", "confirmed"}\n    )\nVAR vPedidosComNF =\n    VALUES(fNotasFiscais[order_id])\nVAR vPedidosSemNF =\n    EXCEPT(vPedidosPagos, vPedidosComNF)\nRETURN\nCOUNTROWS(vPedidosSemNF)'
        }
      ],
      footerText: 'LH Nautical • Documentação extraída do modelo TMDL versionado no GitHub Pages',
      tables: [
        { name: 'dCalendario', isFact: false, type: 'Dimensão', keys: 'Date liga com created_at, placed_at, paid_at e updated_at nas fatos' },
        { name: 'dCliente', isFact: false, type: 'Dimensão', keys: 'customer_id conecta fVendas e fDevolucoes' },
        { name: 'dProduto', isFact: false, type: 'Dimensão', keys: 'id_product_variants conecta fVendas, fCompras, estoque, catálogo e dCaracteristicasProduto' },
        { name: 'dCaracteristicasProduto', isFact: false, type: 'Dimensão auxiliar', keys: 'product_variant_id conecta com dProduto.id_product_variants' },
        { name: 'dLoja', isFact: false, type: 'Dimensão', keys: 'id_locations conecta location_id, destination_location_id e received_at_location_id' },
        { name: 'dFuncionario', isFact: false, type: 'Dimensão', keys: 'id_employees conecta fVendas.salesperson_id e fCompras.buyer_id' },
        { name: 'dFornecedor', isFact: false, type: 'Dimensão', keys: 'id_suppliers conecta fCompras.supplier_id e fCatalogoFornecedor.supplier_id' },
        { name: 'dPedido', isFact: false, type: 'Dimensão', keys: 'order_id conecta fVendas, fPagamentos, fNotasFiscais e fDevolucoes' },
        { name: 'fVendas', isFact: true, type: 'Fato', keys: 'created_at, customer_id, product_variant_id, location_id, salesperson_id, order_id' },
        { name: 'fCompras', isFact: true, type: 'Fato', keys: 'created_at, product_variant_id, destination_location_id, supplier_id, buyer_id' },
        { name: 'fDevolucoes', isFact: true, type: 'Fato', keys: 'created_at, customer_id, received_at_location_id, order_id' },
        { name: 'fNotasFiscais', isFact: true, type: 'Fato', keys: 'created_at, order_id' },
        { name: 'fPagamentos', isFact: true, type: 'Fato', keys: 'created_at, order_id' },
        { name: 'fMovimentacaoEstoque', isFact: true, type: 'Fato', keys: 'created_at, product_variant_id, location_id' },
        { name: 'fPosicaoEstoque', isFact: true, type: 'Fato', keys: 'updated_at, product_variant_id, location_id' },
        { name: 'fRecebimentos', isFact: true, type: 'Fato', keys: 'created_at ativo e received_at inativo ligados a dCalendario.Date' },
        { name: 'fCatalogoFornecedor', isFact: true, type: 'Fato', keys: 'created_at, product_variant_id, supplier_id' }
      ]
    },
    en: {
      documentTitle: 'LH Nautical — Semantic Model Documentation',
      docBadge: 'TMDL • DAX',
      headerTitle: 'LH Nautical — Semantic Model',
      repoPbipBtn: '.pbip Repo',
      backPortfolioBtn: 'Back to Portfolio',
      langToggleLabel: 'PT',
      langToggleAria: 'Switch language to Portuguese',
      themeToLightAria: 'Switch to light editorial theme',
      themeToDarkAria: 'Switch to dark charcoal theme',
      themeToggleLight: 'Light',
      themeToggleDark: 'Dark',
      eyebrow: 'lh_nautical.SemanticModel • Power BI .pbip Project',
      pageTitle: 'LH Nautical — Semantic Model Documentation',
      introPrefix: 'Here I document how I transformed 24 raw ERP CSV tables stored in',
      introSuffix:
        'into a Star Schema semantic model built to answer margin, operations, and cash cycle questions without relying on manual spreadsheets.',
      businessHeading: 'The Business and Report Pages',
      businessSummary:
        'LH Nautical retails marine equipment and parts across 14 categories and 12 brands to both individual and corporate buyers. The dataset covers 7 years from 2020 to 2026 across 3 physical stores, 3 regional warehouses, and an e-commerce channel that drives roughly 70% of revenue.',
      pagesOverview: [
        {
          name: 'Strategic',
          question: 'How much real net profit remains after taxes, returns, and product costs?',
          visuals:
            'Brings together monthly revenue versus profit curves, channel share, a store-versus-warehouse profitability matrix, and order, item, and active customer KPIs.'
        },
        {
          name: 'Operational',
          question: 'Where are fiscal invoice bottlenecks building up and how do stores perform daily?',
          visuals:
            'Cross-checks paid or confirmed orders against authorized invoices to expose over 7.3K pending orders, tracks average store sales by weekday, and ranks top 10 customers buying in 13 or more categories.'
        },
        {
          name: 'Billing',
          question: 'How do customers pay, which categories lead, and how does the cash cycle close?',
          visuals:
            'Breaks down revenue by payment method, net revenue across all 14 categories, a tax matrix for ICMS and IPI by unit, and weighted collection versus supplier payment days.'
        }
      ],
      dimensionsLabel: 'Dimensions',
      dimensionsDesc: 'Calendar, Customer, Product, Store, and Order',
      factsLabel: 'Fact Tables',
      factsDesc: 'Sales, Purchases, Returns, Invoices, and Stock',
      pagesLabel: 'Report Pages',
      pagesDesc: 'Strategic, Operational, and Billing',
      rawLabel: 'CSV Sources',
      rawCount: '24 CSVs',
      rawDesc: 'Parameterized ingestion via Power Query M',
      structureHeading: 'Dimensional Structure: 8 Dimensions and 9 Fact Tables',
      colTable: 'Table',
      colType: 'Model Role',
      colKeys: 'Join Keys in relationships.tmdl',
      daxHeadingPrefix: 'Core DAX Measures in',
      measures: [
        {
          folder: 'P&L and Real Margin',
          name: 'Faturamento_Liquido',
          accent: 'amber',
          why: 'I calculated the real net revenue retained after deducting sales taxes and completed customer returns.',
          code: 'Faturamento_Liquido =\n    [Faturamento_Bruto] - [Impostos_Vendas] - [Total_Devolucoes]'
        },
        {
          folder: 'P&L and Real Margin',
          name: 'Margem Lucro %',
          accent: 'amber',
          why: 'I measured how much of net revenue becomes true profit after subtracting cost of goods sold, guarding against division by zero.',
          code: 'Margem Lucro (%) =\nVAR vFatLiquido = [Faturamento_Liquido]\nVAR vLucroLiquido = [Lucro_Liquido_Real]\nRETURN\nIF(\n    ISBLANK(vFatLiquido) || vFatLiquido <= 0,\n    0,\n    DIVIDE(vLucroLiquido, vFatLiquido, 0)\n)'
        },
        {
          folder: 'Cash Flow',
          name: 'PMR_Dias',
          accent: 'gold',
          why: 'I found the weighted average number of days between order placement and approved payment arrival.',
          code: 'PMR_Dias =\nVAR TabPag =\n    FILTER(\n        fPagamentos,\n        NOT(ISBLANK(fPagamentos[paid_at])) && fPagamentos[status] = "approved"\n    )\nRETURN\nDIVIDE(\n    SUMX(\n        TabPag,\n        VAR DataVenda = LOOKUPVALUE(fVendas[placed_at], fVendas[order_id], fPagamentos[order_id])\n        RETURN\n        IF(\n            NOT(ISBLANK(DataVenda)),\n            DATEDIFF(DataVenda, fPagamentos[paid_at], DAY) * fPagamentos[amount],\n            0\n        )\n    ),\n    SUMX(TabPag, fPagamentos[amount]),\n    0\n)'
        },
        {
          folder: 'Returns Pareto Curve',
          name: 'Pareto_Acumulado_Devolucoes_%',
          accent: 'success',
          why: 'I ranked products driving the highest completed refund value to prioritize quality and logistics fixes.',
          code: 'Pareto_Acumulado_Devolucoes_% =\nVAR ValorAtual = [Valor_Devolucao_Produto]\n\nRETURN\nIF(\n    ISBLANK(ValorAtual) || ValorAtual <= 0,\n    BLANK(),\n    VAR TabelaProdutos =\n        ADDCOLUMNS(\n            ALLSELECTED(dProduto[name_products]),\n            "@ValorDev", [Valor_Devolucao_Produto]\n        )\n    VAR TotalGeral = SUMX(TabelaProdutos, [@ValorDev])\n    VAR Acumulado =\n        SUMX(\n            FILTER(\n                TabelaProdutos,\n                [@ValorDev] >= ValorAtual\n            ),\n            [@ValorDev]\n        )\n    RETURN\n    DIVIDE(Acumulado, TotalGeral, 0)\n)'
        },
        {
          folder: 'Tax Auditing',
          name: 'Pedidos_Pendentes_NFe',
          accent: 'amber',
          why: 'I cross-checked paid or confirmed orders against authorized fiscal invoices to count how many still await NF-e issuance.',
          code: 'Pedidos_Pendentes_NFe =\nVAR vPedidosPagos =\n    CALCULATETABLE(\n        VALUES(fVendas[order_id]),\n        fVendas[status] IN {"paid", "confirmed"}\n    )\nVAR vPedidosComNF =\n    VALUES(fNotasFiscais[order_id])\nVAR vPedidosSemNF =\n    EXCEPT(vPedidosPagos, vPedidosComNF)\nRETURN\nCOUNTROWS(vPedidosSemNF)'
        }
      ],
      footerText: 'LH Nautical • Documentation extracted from the versioned TMDL model on GitHub Pages',
      tables: [
        { name: 'dCalendario', isFact: false, type: 'Dimension', keys: 'Date links to created_at, placed_at, paid_at, and updated_at in facts' },
        { name: 'dCliente', isFact: false, type: 'Dimension', keys: 'customer_id links to fVendas and fDevolucoes' },
        { name: 'dProduto', isFact: false, type: 'Dimension', keys: 'id_product_variants links to fVendas, fCompras, inventory, catalog, and dCaracteristicasProduto' },
        { name: 'dCaracteristicasProduto', isFact: false, type: 'Helper dimension', keys: 'product_variant_id links to dProduto.id_product_variants' },
        { name: 'dLoja', isFact: false, type: 'Dimension', keys: 'id_locations links to location_id, destination_location_id, and received_at_location_id' },
        { name: 'dFuncionario', isFact: false, type: 'Dimension', keys: 'id_employees links to fVendas.salesperson_id and fCompras.buyer_id' },
        { name: 'dFornecedor', isFact: false, type: 'Dimension', keys: 'id_suppliers links to fCompras.supplier_id and fCatalogoFornecedor.supplier_id' },
        { name: 'dPedido', isFact: false, type: 'Dimension', keys: 'order_id links to fVendas, fPagamentos, fNotasFiscais, and fDevolucoes' },
        { name: 'fVendas', isFact: true, type: 'Fact', keys: 'created_at, customer_id, product_variant_id, location_id, salesperson_id, order_id' },
        { name: 'fCompras', isFact: true, type: 'Fact', keys: 'created_at, product_variant_id, destination_location_id, supplier_id, buyer_id' },
        { name: 'fDevolucoes', isFact: true, type: 'Fact', keys: 'created_at, customer_id, received_at_location_id, order_id' },
        { name: 'fNotasFiscais', isFact: true, type: 'Fact', keys: 'created_at, order_id' },
        { name: 'fPagamentos', isFact: true, type: 'Fact', keys: 'created_at, order_id' },
        { name: 'fMovimentacaoEstoque', isFact: true, type: 'Fact', keys: 'created_at, product_variant_id, location_id' },
        { name: 'fPosicaoEstoque', isFact: true, type: 'Fact', keys: 'updated_at, product_variant_id, location_id' },
        { name: 'fRecebimentos', isFact: true, type: 'Fact', keys: 'created_at active and received_at inactive linked to dCalendario.Date' },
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

    measureAccentClass(accent) {
      if (accent === 'success') return 'text-semantic-success';
      if (accent === 'gold') return 'text-kpi-gold';
      return 'text-accent-link';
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
