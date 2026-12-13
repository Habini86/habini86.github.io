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
      businessHeading: 'Decisões Analíticas e Como Cheguei aos Resultados',
      questionReasoningLabel: 'Como analisei',
      questionFindingLabel: 'Resultado obtido',
      businessSummary:
        'A LH Nautical vende peças e equipamentos náuticos em 14 categorias e 12 marcas para clientes pessoa física e jurídica. A base cobre 7 anos entre 2020 e 2026 com 3 lojas físicas, 3 armazéns regionais e o canal de e-commerce, que concentra cerca de 70% da receita.',
      pagesOverview: [
        {
          name: 'Estratégico',
          question: 'Quanto sobra de lucro real, qual canal puxa a receita e existe sazonalidade?',
          answer:
            'Sobram R$ 302,4 Mi de lucro líquido com margem estável perto de 27% nas 6 unidades. O e-commerce gera cerca de 70% da receita e a demanda segue forte sazonalidade náutica, com pico no verão em dezembro e janeiro e vale no inverno em julho.',
          reasoning:
            'Cruzei receita bruta, ICMS, IPI, devoluções concluídas e CMV na curva mensal e na matriz entre armazéns e lojas físicas.'
        },
        {
          name: 'Operacional',
          question: 'Onde estão os gargalos de NF-e, quais dias vendem mais e quem são os clientes mais fiéis?',
          answer:
            'Quase 18% dos pedidos pagos ou confirmados seguem sem nota emitida, gargalo que se repete em 2026. As vendas no balcão mantêm constância semanal com picos de quarta, sexta e sábado, e os 10 clientes mais fiéis compram em todas as 14 categorias com ticket acima de R$ 36,5 mil.',
          reasoning:
            'Comparei pedidos pagos com notas fiscais autorizadas, medi a média diária presencial por dia da semana e ranqueei clientes por variedade de categorias.'
        },
        {
          name: 'Faturamento',
          question: 'O que mais pesa na DRE, quais categorias lideram e o caixa fecha antes dos fornecedores?',
          answer:
            'Impostos levam cerca de 21% da receita bruta, enquanto devoluções ficam abaixo de 1%. Hélices lideram com R$ 107 Mi líquidos, os 6 meios de pagamento se equilibram perto de 17% cada e o ciclo financeiro fecha com 32 dias de folga no caixa.',
          reasoning:
            'Abri a DRE por unidade, categoria e meio de pagamento e calculei a diferença entre o prazo médio de recebimento em meio dia e o pagamento a fornecedores em 33 dias.'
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
      businessHeading: 'Analytical Decisions and How I Reached the Results',
      questionReasoningLabel: 'How I analyzed it',
      questionFindingLabel: 'Key finding',
      businessSummary:
        'LH Nautical retails marine equipment and parts across 14 categories and 12 brands to both individual and corporate buyers. The dataset covers 7 years from 2020 to 2026 across 3 physical stores, 3 regional warehouses, and an e-commerce channel that drives roughly 70% of revenue.',
      pagesOverview: [
        {
          name: 'Strategic',
          question: 'How much real profit remains, which channel leads revenue, and is there seasonality?',
          answer:
            'Net profit reaches R$ 302.4M with a steady margin near 27% across all 6 business units. E-commerce drives roughly 70% of revenue and demand follows sharp marine seasonality, peaking in summer across December and January and dipping in winter in July.',
          reasoning:
            'I combined gross revenue, ICMS, IPI, completed returns, and COGS across the monthly trend and the warehouse-versus-store matrix.'
        },
        {
          name: 'Operational',
          question: 'Where are NF-e bottlenecks, which weekdays sell best, and who are the most loyal buyers?',
          answer:
            'Nearly 18% of paid or confirmed orders still lack an issued invoice, a recurring bottleneck into 2026. Store sales stay consistent all week with peaks on Wednesday, Friday, and Saturday, while the top 10 loyal clients buy across all 14 categories with tickets above R$ 36.5K.',
          reasoning:
            'I cross-checked paid orders against authorized invoices, measured daily store revenue by weekday, and ranked clients by category breadth.'
        },
        {
          name: 'Billing',
          question: 'What weighs most on P&L, which categories lead, and does cash arrive before supplier bills?',
          answer:
            'Taxes take around 21% of gross revenue while returns stay under 1%. Propellers lead net sales at R$ 107M, all 6 payment methods balance near 17% each, and the cash cycle closes with 32 days of working-capital cushion.',
          reasoning:
            'I broke down P&L by unit, category, and payment method and subtracted the 33-day supplier payment term from the half-day customer collection average.'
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
