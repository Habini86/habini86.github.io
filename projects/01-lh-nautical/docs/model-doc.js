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
        'A LH Nautical vende peças e equipamentos náuticos em 14 categorias e 12 marcas para clientes pessoa física e jurídica. A base cobre 7 anos entre 2020 e 2026 com 3 lojas físicas, 3 armazéns regionais e o canal de e\u2011commerce, que concentra cerca de 70% da receita.',
      pagesOverview: [
        {
          name: 'Estratégico',
          question: 'Quanto sobra de lucro real, qual canal puxa a receita e existe sazonalidade?',
          answer:
            'Sobram R$ 302,4 Mi de lucro líquido com margem estável perto de 27% nas 6 unidades. O e\u2011commerce gera cerca de 70% da receita e a demanda segue forte sazonalidade náutica, com pico no verão em dezembro e janeiro e menor movimento no inverno em julho.',
          reasoning:
            'Cruzei receita bruta, ICMS, IPI, devoluções concluídas e CMV na curva mensal e na matriz entre armazéns e lojas físicas.'
        },
        {
          name: 'Operacional',
          question: 'Onde estão os gargalos de NF\u2011e, quais dias vendem mais e quem são os clientes mais fiéis?',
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
      factsDesc: 'Vendas, Compras, Devoluções, NF\u2011e e Estoque',
      pagesLabel: 'Páginas do Relatório',
      pagesDesc: 'Estratégico, Operacional e Faturamento',
      rawLabel: 'Bases CSV',
      rawCount: '24 CSVs',
      rawDesc: 'Ingestão parametrizada via Power Query M',
      structureHeading: 'Estrutura Dimensional: 8 Dimensões e 9 Tabelas Fato',
      colTable: 'Tabela',
      colType: 'Papel no Modelo',
      colKeys: 'Chaves de Relacionamento em relationships.tmdl',
      daxHeadingPrefix: 'Catálogo Completo das 25 Medidas DAX em',
      daxSectionIntro:
        'Organizei todas as 25 medidas do modelo em 5 pastas para separar regras de negócio, cálculos intermediários que alimentam terceiras e formatação dinâmica do painel.',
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
              name: 'Faturamento_Bruto',
              role: 'visual',
              feeds: 'Base para Faturamento_Liquido e Ticket_Medio',
              why: 'Soma o valor bruto dos itens vendidos antes de qualquer dedução fiscal ou devolução.',
              code: 'Faturamento_Bruto = SUM(fVendas[line_total])'
            },
            {
              name: 'Impostos_Vendas',
              role: 'visual',
              feeds: 'Deduzida em Faturamento_Liquido',
              why: 'Calcula ICMS e IPI linha a linha sobre o total de cada item vendido.',
              code: 'Impostos_Vendas =\nSUMX(\n    fVendas,\n    fVendas[line_total] * ((fVendas[icms_rate] + fVendas[ipi_rate]) / 100)\n)'
            },
            {
              name: 'Total_Devolucoes',
              role: 'visual',
              feeds: 'Deduzida em Faturamento_Liquido',
              why: 'Filtra apenas devoluções concluídas para não distorcer o faturamento com pedidos cancelados ou abertos.',
              code: 'Total_Devolucoes =\nCALCULATE(\n    SUM(fDevolucoes[total_refund_amount]),\n    fDevolucoes[status] = "completed"\n)'
            },
            {
              name: 'Faturamento_Liquido',
              role: 'visual',
              feeds: 'Base para Lucro_Liquido_Real e Margem Lucro %',
              why: 'Entrega a receita efetiva que fica na empresa após descontar impostos e devoluções concluídas.',
              code: 'Faturamento_Liquido =\n[Faturamento_Bruto] - [Impostos_Vendas] - [Total_Devolucoes]'
            },
            {
              name: 'CMV_Total',
              role: 'helper',
              feeds: 'Deduzida para calcular Lucro_Liquido_Real',
              why: 'Multiplica a quantidade vendida pelo custo unitário da variante em dProduto para apurar o custo das mercadorias.',
              code: 'CMV_Total =\nSUMX(\n    fVendas,\n    fVendas[quantity] * RELATED(dProduto[cost_price])\n)'
            },
            {
              name: 'Lucro_Liquido_Real',
              role: 'visual',
              feeds: 'Numerador de Margem Lucro %',
              why: 'Subtraí o custo das mercadorias vendidas da receita líquida para chegar ao lucro real.',
              code: 'Lucro_Liquido_Real =\n[Faturamento_Liquido] - [CMV_Total]'
            },
            {
              name: 'Margem Lucro %',
              role: 'visual',
              feeds: '',
              why: 'Calcula o percentual de lucro sobre o faturamento líquido protegendo divisões por zero.',
              code: 'Margem Lucro (%) =\nVAR vFatLiquido = [Faturamento_Liquido]\nVAR vLucroLiquido = [Lucro_Liquido_Real]\nRETURN\nIF(\n    ISBLANK(vFatLiquido) || vFatLiquido <= 0,\n    0,\n    DIVIDE(vLucroLiquido, vFatLiquido, 0)\n)'
            }
          ]
        },
        {
          folder: '02 - Prazos Médios Ponderados — Fluxo de Caixa',
          accent: 'amber',
          items: [
            {
              name: 'PMR_Dias',
              role: 'visual',
              feeds: 'Compõe Diferenca_Fluxo_Caixa_Dias',
              why: 'Apura o prazo médio ponderado pelo valor recebido entre a data do pedido e a aprovação do pagamento.',
              code: 'PMR_Dias =\nVAR TabPag =\n    FILTER(\n        fPagamentos,\n        NOT(ISBLANK(fPagamentos[paid_at])) && fPagamentos[status] = "approved"\n    )\nRETURN\nDIVIDE(\n    SUMX(\n        TabPag,\n        VAR DataVenda = LOOKUPVALUE(fVendas[placed_at], fVendas[order_id], fPagamentos[order_id])\n        RETURN\n        IF(\n            NOT(ISBLANK(DataVenda)),\n            DATEDIFF(DataVenda, fPagamentos[paid_at], DAY) * fPagamentos[amount],\n            0\n        )\n    ),\n    SUMX(TabPag, fPagamentos[amount]),\n    0\n)'
            },
            {
              name: 'PMPF_Dias',
              role: 'visual',
              feeds: 'Compõe Diferenca_Fluxo_Caixa_Dias',
              why: 'Mede o prazo médio ponderado até a entrega prevista nos pedidos de compra enviados ou recebidos.',
              code: 'PMPF_Dias =\nVAR TabComp =\n    FILTER(\n        fCompras,\n        NOT(ISBLANK(fCompras[expected_delivery_at])) &&\n        fCompras[status] IN {"received", "partially_received", "sent"}\n    )\nRETURN\nDIVIDE(\n    SUMX(\n        TabComp,\n        DATEDIFF(fCompras[placed_at], fCompras[expected_delivery_at], DAY) * fCompras[total]\n    ),\n    SUMX(TabComp, fCompras[total]),\n    0\n)'
            },
            {
              name: 'Diferenca_Fluxo_Caixa_Dias',
              role: 'visual',
              feeds: 'Alimenta Status_Ciclo_Financeiro e Cor_Ciclo_Financeiro',
              why: 'Mostra quantos dias antes ou depois dos fornecedores o dinheiro das vendas entra em caixa.',
              code: 'Diferenca_Fluxo_Caixa_Dias =\n[PMR_Dias] - [PMPF_Dias]'
            }
          ]
        },
        {
          folder: '03 - Operacional POS e Auditoria ERP',
          accent: 'amber',
          items: [
            {
              name: 'Media_Vendas_Diaria_Real',
              role: 'visual',
              feeds: '',
              why: 'Divide o total de itens vendidos pelos dias reais do período filtrado em dCalendario.',
              code: 'Media_Vendas_Diaria_Real =\nDIVIDE(\n    SUM(fVendas[quantity]),\n    COUNTROWS(dCalendario),\n    0\n)'
            },
            {
              name: 'Status_Auditoria_ERP',
              role: 'audit',
              feeds: '',
              why: 'Classifica cada pedido selecionado entre processado e pendente de emissão de NF-e para inspeção detalhada.',
              code: 'Status_Auditoria_ERP =\nVAR TemNF = NOT(ISBLANK(LOOKUPVALUE(fNotasFiscais[nfe_number], fNotasFiscais[order_id], SELECTEDVALUE(fVendas[order_id]))))\nVAR StatusPedido = SELECTEDVALUE(fVendas[status])\nRETURN\nIF(\n    NOT(TemNF) && StatusPedido IN {"paid", "confirmed"},\n    "🚨 PENDENTE: Emitir/Baixar NF-e",\n    "OK - Processado"\n)'
            }
          ]
        },
        {
          folder: '04 - Curva de Pareto de Devoluções',
          accent: 'amber',
          items: [
            {
              name: 'Valor_Devolucao_Produto',
              role: 'helper',
              feeds: 'Base para calcular Pareto_Acumulado_Devolucoes_%',
              why: 'Propaga o filtro de pedidos da venda até fDevolucoes via TREATAS para atribuir reembolsos concluídos a cada produto.',
              code: 'Valor_Devolucao_Produto =\nCALCULATE(\n    SUM(fDevolucoes[total_refund_amount]),\n    fDevolucoes[status] = "completed",\n    TREATAS(VALUES(fVendas[order_id]), fDevolucoes[order_id])\n)'
            },
            {
              name: 'Pareto_Acumulado_Devolucoes_%',
              role: 'audit',
              feeds: '',
              why: 'Ordena o peso acumulado dos produtos com maior valor devolvido para priorizar correções de qualidade e logística.',
              code: 'Pareto_Acumulado_Devolucoes_% =\nVAR ValorAtual = [Valor_Devolucao_Produto]\n\nRETURN\nIF(\n    ISBLANK(ValorAtual) || ValorAtual <= 0,\n    BLANK(),\n    VAR TabelaProdutos =\n        ADDCOLUMNS(\n            ALLSELECTED(dProduto[name_products]),\n            "@ValorDev", [Valor_Devolucao_Produto]\n        )\n    VAR TotalGeral = SUMX(TabelaProdutos, [@ValorDev])\n    VAR Acumulado =\n        SUMX(\n            FILTER(\n                TabelaProdutos,\n                [@ValorDev] >= ValorAtual\n            ),\n            [@ValorDev]\n        )\n    RETURN\n    DIVIDE(Acumulado, TotalGeral, 0)\n)'
            }
          ]
        },
        {
          folder: '05 - Dashboard',
          accent: 'amber',
          items: [
            {
              name: 'Total_Pedidos',
              role: 'visual',
              feeds: 'Denominador de Ticket_Medio',
              why: 'Conta pedidos únicos na tabela fato de vendas sem duplicar linhas de itens do mesmo pedido.',
              code: 'Total_Pedidos = DISTINCTCOUNT(fVendas[order_id])'
            },
            {
              name: 'Ticket_Medio',
              role: 'visual',
              feeds: '',
              why: 'Calcula o valor médio bruto por pedido combinando Faturamento_Bruto e Total_Pedidos.',
              code: 'Ticket_Medio = DIVIDE([Faturamento_Bruto], [Total_Pedidos], 0)'
            },
            {
              name: 'Qtd_Itens_Vendidos',
              role: 'visual',
              feeds: '',
              why: 'Soma o volume físico total de unidades vendidas nos canais digital e presencial.',
              code: 'Qtd_Itens_Vendidos = SUM(fVendas[quantity])'
            },
            {
              name: 'Clientes_Ativos',
              role: 'visual',
              feeds: '',
              why: 'Conta quantos clientes distintos compraram dentro do recorte selecionado.',
              code: 'Clientes_Ativos = DISTINCTCOUNT(fVendas[customer_id])'
            },
            {
              name: 'Status_Ciclo_Financeiro',
              role: 'format',
              feeds: 'Texto explicativo automático no cartão de ciclo financeiro',
              why: 'Traduz o saldo de dias do ciclo financeiro em uma frase legível para executivos no cartão do painel.',
              code: 'Status_Ciclo_Financeiro =\nVAR vCiclo = [Diferenca_Fluxo_Caixa_Dias]\nRETURN\nIF(\n    ISBLANK(vCiclo),\n    BLANK(),\n    IF(\n        vCiclo < 0,\n        "Recebe " & FORMAT(ABS(vCiclo), "0") & " dias antes de pagar fornecedores",\n        "Paga " & FORMAT(vCiclo, "0") & " dias antes de receber dos clientes"\n    )\n)'
            },
            {
              name: 'Cor_Ciclo_Financeiro',
              role: 'format',
              feeds: 'Cor condicional no cartão de ciclo financeiro',
              why: 'Define dinamicamente verde para ciclo favorável e vermelho para saída antecipada de caixa.',
              code: 'Cor_Ciclo_Financeiro =\nVAR vCiclo = [Diferenca_Fluxo_Caixa_Dias]\nRETURN\nIF(\n    ISBLANK(vCiclo),\n    "#CBD5E1",\n    IF(\n        vCiclo < 0,\n        "#4ADE80",\n        "#F87171"\n    )\n)'
            },
            {
              name: 'Media_Vendas_Dia_Semana_POS',
              role: 'visual',
              feeds: '',
              why: 'Mede o faturamento médio diário exclusivo das lojas físicas para identificar os dias mais fortes do balcão.',
              code: 'Media_Vendas_Dia_Semana_POS =\nVAR DiasTotaisNoCalendario = DISTINCTCOUNT(dCalendario[Date])\nVAR TotalVendasPOS =\n    CALCULATE(\n        SUM(fVendas[line_total]),\n        fVendas[channel] = "pos"\n    )\nRETURN\nDIVIDE(TotalVendasPOS, DiasTotaisNoCalendario, 0)'
            },
            {
              name: 'Pedidos_Pendentes_NFe',
              role: 'visual',
              feeds: '',
              why: 'Usa EXCEPT entre pedidos pagos ou confirmados e pedidos com nota para isolar pendências fiscais.',
              code: 'Pedidos_Pendentes_NFe =\nVAR vPedidosPagos =\n    CALCULATETABLE(\n        VALUES(fVendas[order_id]),\n        fVendas[status] IN {"paid", "confirmed"}\n    )\nVAR vPedidosComNF =\n    VALUES(fNotasFiscais[order_id])\nVAR vPedidosSemNF =\n    EXCEPT(vPedidosPagos, vPedidosComNF)\nRETURN\nCOUNTROWS(vPedidosSemNF)'
            },
            {
              name: 'Pedidos_Com_NFe',
              role: 'visual',
              feeds: '',
              why: 'Usa INTERSECT para contabilizar pedidos pagos ou confirmados que já possuem nota fiscal emitida.',
              code: 'Pedidos_Com_NFe =\nVAR vPedidosPagos =\n    CALCULATETABLE(\n        VALUES(fVendas[order_id]),\n        fVendas[status] IN {"paid", "confirmed"}\n    )\nVAR vPedidosComNF =\n    VALUES(fNotasFiscais[order_id])\nRETURN\nCOUNTROWS(INTERSECT(vPedidosPagos, vPedidosComNF))'
            },
            {
              name: '% Pedidos Com NF-e',
              role: 'audit',
              feeds: '',
              why: 'Calcula a proporção de pedidos com nota fiscal emitida sobre o total de pedidos cadastrados.',
              code: '% Pedidos Com NF-e =\nVAR TotalPedidos = DISTINCTCOUNT(dPedido[order_id])\nVAR PedidosComNF = DISTINCTCOUNT(fNotasFiscais[order_id])\nRETURN\nDIVIDE(PedidosComNF, TotalPedidos, 0)'
            },
            {
              name: 'Diversidade_Categorias',
              role: 'visual',
              feeds: '',
              why: 'Ativa filtro bidirecional pontual com CROSSFILTER para contar em quantas categorias diferentes cada cliente compra.',
              code: 'Diversidade_Categorias =\nCALCULATE(\n    DISTINCTCOUNT(dProduto[category_id]),\n    CROSSFILTER(fVendas[product_variant_id], dProduto[id_product_variants], Both)\n)'
            }
          ]
        }
      ],
      footerContactTitle: 'Vamos conversar sobre dados e BI',
      copyEmailBtn: 'Copiar E-mail',
      emailCopiedBtn: 'E-mail copiado',
      contactLinkedinBtn: 'Falar no LinkedIn',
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
      brandTitle: 'Habini86',
      brandSubtitle: 'BI Portfolio',
      navGithub: 'GitHub',
      navLinkedin: 'LinkedIn',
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
        'LH Nautical retails marine equipment and parts across 14 categories and 12 brands to both individual and corporate buyers. The dataset covers 7 years from 2020 to 2026 across 3 physical stores, 3 regional warehouses, and an e\u2011commerce channel that drives roughly 70% of revenue.',
      pagesOverview: [
        {
          name: 'Strategic',
          question: 'How much real profit remains, which channel leads revenue, and is there seasonality?',
          answer:
            'Net profit reaches R$ 302.4M with a steady margin near 27% across all 6 business units. E\u2011commerce drives roughly 70% of revenue and demand follows sharp marine seasonality, peaking in summer across December and January and dipping in winter in July.',
          reasoning:
            'I combined gross revenue, ICMS, IPI, completed returns, and COGS across the monthly trend and the warehouse-versus-store matrix.'
        },
        {
          name: 'Operational',
          question: 'Where are NF\u2011e bottlenecks, which weekdays sell best, and who are the most loyal buyers?',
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
      daxHeadingPrefix: 'Full Catalog of 25 DAX Measures in',
      daxSectionIntro:
        'I organized all 25 semantic measures across 5 folders to separate core business KPIs, intermediate helper calculations that feed downstream metrics, and dynamic report formatting.',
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
              name: 'Faturamento_Bruto',
              role: 'visual',
              feeds: 'Base for Faturamento_Liquido and Ticket_Medio',
              why: 'Sums gross line-item revenue before any tax deduction or customer return.',
              code: 'Faturamento_Bruto = SUM(fVendas[line_total])'
            },
            {
              name: 'Impostos_Vendas',
              role: 'visual',
              feeds: 'Subtracted in Faturamento_Liquido',
              why: 'Computes ICMS and IPI row by row across each sold order item.',
              code: 'Impostos_Vendas =\nSUMX(\n    fVendas,\n    fVendas[line_total] * ((fVendas[icms_rate] + fVendas[ipi_rate]) / 100)\n)'
            },
            {
              name: 'Total_Devolucoes',
              role: 'visual',
              feeds: 'Subtracted in Faturamento_Liquido',
              why: 'Includes only completed returns so open or cancelled requests do not distort net sales.',
              code: 'Total_Devolucoes =\nCALCULATE(\n    SUM(fDevolucoes[total_refund_amount]),\n    fDevolucoes[status] = "completed"\n)'
            },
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
              why: 'Multiplies sold quantities by variant unit cost from dProduto to obtain total COGS.',
              code: 'CMV_Total =\nSUMX(\n    fVendas,\n    fVendas[quantity] * RELATED(dProduto[cost_price])\n)'
            },
            {
              name: 'Lucro_Liquido_Real',
              role: 'visual',
              feeds: 'Numerator for Margem Lucro %',
              why: 'Subtracts cost of goods sold from net revenue to arrive at real operating profit.',
              code: 'Lucro_Liquido_Real =\n[Faturamento_Liquido] - [CMV_Total]'
            },
            {
              name: 'Margem Lucro %',
              role: 'visual',
              feeds: '',
              why: 'Measures net profit margin safely guarding against empty or zero net revenue.',
              code: 'Margem Lucro (%) =\nVAR vFatLiquido = [Faturamento_Liquido]\nVAR vLucroLiquido = [Lucro_Liquido_Real]\nRETURN\nIF(\n    ISBLANK(vFatLiquido) || vFatLiquido <= 0,\n    0,\n    DIVIDE(vLucroLiquido, vFatLiquido, 0)\n)'
            }
          ]
        },
        {
          folder: '02 - Weighted Average Terms — Cash Flow',
          accent: 'amber',
          items: [
            {
              name: 'PMR_Dias',
              role: 'visual',
              feeds: 'Feeds Diferenca_Fluxo_Caixa_Dias',
              why: 'Finds the amount-weighted average days between order placement and approved payment.',
              code: 'PMR_Dias =\nVAR TabPag =\n    FILTER(\n        fPagamentos,\n        NOT(ISBLANK(fPagamentos[paid_at])) && fPagamentos[status] = "approved"\n    )\nRETURN\nDIVIDE(\n    SUMX(\n        TabPag,\n        VAR DataVenda = LOOKUPVALUE(fVendas[placed_at], fVendas[order_id], fPagamentos[order_id])\n        RETURN\n        IF(\n            NOT(ISBLANK(DataVenda)),\n            DATEDIFF(DataVenda, fPagamentos[paid_at], DAY) * fPagamentos[amount],\n            0\n        )\n    ),\n    SUMX(TabPag, fPagamentos[amount]),\n    0\n)'
            },
            {
              name: 'PMPF_Dias',
              role: 'visual',
              feeds: 'Feeds Diferenca_Fluxo_Caixa_Dias',
              why: 'Computes value-weighted expected delivery days across active or received purchase orders.',
              code: 'PMPF_Dias =\nVAR TabComp =\n    FILTER(\n        fCompras,\n        NOT(ISBLANK(fCompras[expected_delivery_at])) &&\n        fCompras[status] IN {"received", "partially_received", "sent"}\n    )\nRETURN\nDIVIDE(\n    SUMX(\n        TabComp,\n        DATEDIFF(fCompras[placed_at], fCompras[expected_delivery_at], DAY) * fCompras[total]\n    ),\n    SUMX(TabComp, fCompras[total]),\n    0\n)'
            },
            {
              name: 'Diferenca_Fluxo_Caixa_Dias',
              role: 'visual',
              feeds: 'Feeds Status_Ciclo_Financeiro and Cor_Ciclo_Financeiro',
              why: 'Shows how many days before or after supplier payment terms customer cash arrives.',
              code: 'Diferenca_Fluxo_Caixa_Dias =\n[PMR_Dias] - [PMPF_Dias]'
            }
          ]
        },
        {
          folder: '03 - Store Operations & ERP Auditing',
          accent: 'amber',
          items: [
            {
              name: 'Media_Vendas_Diaria_Real',
              role: 'visual',
              feeds: '',
              why: 'Divides sold item volume by actual calendar days in the selected period.',
              code: 'Media_Vendas_Diaria_Real =\nDIVIDE(\n    SUM(fVendas[quantity]),\n    COUNTROWS(dCalendario),\n    0\n)'
            },
            {
              name: 'Status_Auditoria_ERP',
              role: 'audit',
              feeds: '',
              why: 'Flags whether a selected paid order has an authorized fiscal invoice or remains pending.',
              code: 'Status_Auditoria_ERP =\nVAR TemNF = NOT(ISBLANK(LOOKUPVALUE(fNotasFiscais[nfe_number], fNotasFiscais[order_id], SELECTEDVALUE(fVendas[order_id]))))\nVAR StatusPedido = SELECTEDVALUE(fVendas[status])\nRETURN\nIF(\n    NOT(TemNF) && StatusPedido IN {"paid", "confirmed"},\n    "🚨 PENDENTE: Emitir/Baixar NF-e",\n    "OK - Processado"\n)'
            }
          ]
        },
        {
          folder: '04 - Returns Pareto Curve',
          accent: 'amber',
          items: [
            {
              name: 'Valor_Devolucao_Produto',
              role: 'helper',
              feeds: 'Base for Pareto_Acumulado_Devolucoes_%',
              why: 'Propagates order filters from sales to returns via TREATAS to attribute refunds per product.',
              code: 'Valor_Devolucao_Produto =\nCALCULATE(\n    SUM(fDevolucoes[total_refund_amount]),\n    fDevolucoes[status] = "completed",\n    TREATAS(VALUES(fVendas[order_id]), fDevolucoes[order_id])\n)'
            },
            {
              name: 'Pareto_Acumulado_Devolucoes_%',
              role: 'audit',
              feeds: '',
              why: 'Ranks cumulative refund share by product to prioritize quality and logistics fixes.',
              code: 'Pareto_Acumulado_Devolucoes_% =\nVAR ValorAtual = [Valor_Devolucao_Produto]\n\nRETURN\nIF(\n    ISBLANK(ValorAtual) || ValorAtual <= 0,\n    BLANK(),\n    VAR TabelaProdutos =\n        ADDCOLUMNS(\n            ALLSELECTED(dProduto[name_products]),\n            "@ValorDev", [Valor_Devolucao_Produto]\n        )\n    VAR TotalGeral = SUMX(TabelaProdutos, [@ValorDev])\n    VAR Acumulado =\n        SUMX(\n            FILTER(\n                TabelaProdutos,\n                [@ValorDev] >= ValorAtual\n            ),\n            [@ValorDev]\n        )\n    RETURN\n    DIVIDE(Acumulado, TotalGeral, 0)\n)'
            }
          ]
        },
        {
          folder: '05 - Dashboard',
          accent: 'amber',
          items: [
            {
              name: 'Total_Pedidos',
              role: 'visual',
              feeds: 'Denominator for Ticket_Medio',
              why: 'Counts distinct order IDs in sales so multi-item orders are counted only once.',
              code: 'Total_Pedidos = DISTINCTCOUNT(fVendas[order_id])'
            },
            {
              name: 'Ticket_Medio',
              role: 'visual',
              feeds: '',
              why: 'Computes average gross order value combining Faturamento_Bruto and Total_Pedidos.',
              code: 'Ticket_Medio = DIVIDE([Faturamento_Bruto], [Total_Pedidos], 0)'
            },
            {
              name: 'Qtd_Itens_Vendidos',
              role: 'visual',
              feeds: '',
              why: 'Sums total physical item units sold across online and physical store channels.',
              code: 'Qtd_Itens_Vendidos = SUM(fVendas[quantity])'
            },
            {
              name: 'Clientes_Ativos',
              role: 'visual',
              feeds: '',
              why: 'Counts distinct buying customers within the active filter context.',
              code: 'Clientes_Ativos = DISTINCTCOUNT(fVendas[customer_id])'
            },
            {
              name: 'Status_Ciclo_Financeiro',
              role: 'format',
              feeds: 'Dynamic subtitle inside the cash cycle card',
              why: 'Converts the net cash cycle day gap into plain executive wording inside the KPI card.',
              code: 'Status_Ciclo_Financeiro =\nVAR vCiclo = [Diferenca_Fluxo_Caixa_Dias]\nRETURN\nIF(\n    ISBLANK(vCiclo),\n    BLANK(),\n    IF(\n        vCiclo < 0,\n        "Recebe " & FORMAT(ABS(vCiclo), "0") & " dias antes de pagar fornecedores",\n        "Paga " & FORMAT(vCiclo, "0") & " dias antes de receber dos clientes"\n    )\n)'
            },
            {
              name: 'Cor_Ciclo_Financeiro',
              role: 'format',
              feeds: 'Conditional font color on the cash cycle card',
              why: 'Returns green when cash arrives early and red when supplier outflow occurs ahead of receipt.',
              code: 'Cor_Ciclo_Financeiro =\nVAR vCiclo = [Diferenca_Fluxo_Caixa_Dias]\nRETURN\nIF(\n    ISBLANK(vCiclo),\n    "#CBD5E1",\n    IF(\n        vCiclo < 0,\n        "#4ADE80",\n        "#F87171"\n    )\n)'
            },
            {
              name: 'Media_Vendas_Dia_Semana_POS',
              role: 'visual',
              feeds: '',
              why: 'Measures average daily physical store revenue to compare performance across weekdays.',
              code: 'Media_Vendas_Dia_Semana_POS =\nVAR DiasTotaisNoCalendario = DISTINCTCOUNT(dCalendario[Date])\nVAR TotalVendasPOS =\n    CALCULATE(\n        SUM(fVendas[line_total]),\n        fVendas[channel] = "pos"\n    )\nRETURN\nDIVIDE(TotalVendasPOS, DiasTotaisNoCalendario, 0)'
            },
            {
              name: 'Pedidos_Pendentes_NFe',
              role: 'visual',
              feeds: '',
              why: 'Applies EXCEPT between paid or confirmed orders and invoiced orders to expose fiscal gaps.',
              code: 'Pedidos_Pendentes_NFe =\nVAR vPedidosPagos =\n    CALCULATETABLE(\n        VALUES(fVendas[order_id]),\n        fVendas[status] IN {"paid", "confirmed"}\n    )\nVAR vPedidosComNF =\n    VALUES(fNotasFiscais[order_id])\nVAR vPedidosSemNF =\n    EXCEPT(vPedidosPagos, vPedidosComNF)\nRETURN\nCOUNTROWS(vPedidosSemNF)'
            },
            {
              name: 'Pedidos_Com_NFe',
              role: 'visual',
              feeds: '',
              why: 'Applies INTERSECT to count paid or confirmed orders that already have an issued fiscal invoice.',
              code: 'Pedidos_Com_NFe =\nVAR vPedidosPagos =\n    CALCULATETABLE(\n        VALUES(fVendas[order_id]),\n        fVendas[status] IN {"paid", "confirmed"}\n    )\nVAR vPedidosComNF =\n    VALUES(fNotasFiscais[order_id])\nRETURN\nCOUNTROWS(INTERSECT(vPedidosPagos, vPedidosComNF))'
            },
            {
              name: '% Pedidos Com NF-e',
              role: 'audit',
              feeds: '',
              why: 'Calculates invoice coverage ratio over total registered orders.',
              code: '% Pedidos Com NF-e =\nVAR TotalPedidos = DISTINCTCOUNT(dPedido[order_id])\nVAR PedidosComNF = DISTINCTCOUNT(fNotasFiscais[order_id])\nRETURN\nDIVIDE(PedidosComNF, TotalPedidos, 0)'
            },
            {
              name: 'Diversidade_Categorias',
              role: 'visual',
              feeds: '',
              why: 'Uses temporary bidirectional CROSSFILTER to count how many categories each customer buys.',
              code: 'Diversidade_Categorias =\nCALCULATE(\n    DISTINCTCOUNT(dProduto[category_id]),\n    CROSSFILTER(fVendas[product_variant_id], dProduto[id_product_variants], Both)\n)'
            }
          ]
        }
      ],
      footerContactTitle: 'Let us talk about data and BI',
      copyEmailBtn: 'Copy Email',
      emailCopiedBtn: 'Email copied',
      contactLinkedinBtn: 'Message on LinkedIn',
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
