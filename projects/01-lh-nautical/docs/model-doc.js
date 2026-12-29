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
      introPrefix: 'Estruturei os 24 CSVs do ERP versionados em',
      introSuffix:
        'em um Star Schema de 8 dimensões, 9 fatos, 42 relacionamentos e 25 medidas DAX para calcular DRE líquida, ciclo de caixa e auditoria de NF\u2011e.',
      businessHeading: 'Decisões Analíticas e Como Cheguei aos Resultados',
      questionReasoningLabel: 'Como analisei',
      questionFindingLabel: 'Resultado obtido',
      businessSummary:
        'A LH Nautical vende peças e equipamentos náuticos em 14 categorias e 12 marcas para clientes pessoa física e jurídica. A base cobre 7 anos entre 2020 e 2026 com 3 lojas físicas, 3 armazéns regionais e o canal de e\u2011commerce, que gera 70% da receita.',
      pagesOverview: [
        {
          name: 'Estratégico',
          question: 'Quanto sobra de lucro real, qual canal puxa a receita e existe sazonalidade?',
          answer:
            'O lucro líquido soma R$ 302,42 Mi, com margem estável de 26,82% nas 6 unidades. O e\u2011commerce gera 70% da receita e a demanda acompanha a sazonalidade náutica: pico no verão entre dezembro e janeiro e menor movimento em julho.',
          reasoning:
            'Cruzei receita bruta, ICMS, IPI, devoluções concluídas e CMV na curva mensal acumulada dos 7 anos e na matriz entre armazéns e lojas físicas.'
        },
        {
          name: 'Operacional',
          question: 'Onde estão os gargalos de NF\u2011e, quais dias vendem mais e quem são os clientes mais fiéis?',
          answer:
            '17,59% dos pedidos pagos ou confirmados, somando 7.335 pedidos, estão sem NF\u2011e emitida, gargalo recorrente até 2026. No balcão, quarta, sexta e sábado lideram o faturamento diário, e os 10 clientes mais fiéis compram nas 14 categorias com ticket acima de R$ 36,5 mil.',
          reasoning:
            'Comparei pedidos pagos ou confirmados com notas fiscais emitidas e registradas, medi a média diária presencial por dia da semana e ranqueei clientes por variedade de categorias.'
        },
        {
          name: 'Faturamento',
          question: 'O que mais pesa na DRE, quais categorias lideram e o caixa fecha antes dos fornecedores?',
          answer:
            'Impostos consomem 21% da receita bruta, enquanto devoluções concluídas ficam em 0,5%. Hélices lideram a receita líquida com R$ 107 Mi e o ciclo financeiro fecha com 32 dias de folga, recebendo em 0,5 dia e pagando fornecedores em 32,8 dias.',
          reasoning:
            'Abri a DRE por unidade e categoria e calculei a diferença entre o prazo médio de recebimento em 0,5 dia e o pagamento a fornecedores em 32,8 dias.'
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
      structureIntro:
        'Desativei o Auto Time Intelligence (__PBI_TimeIntelligenceEnabled = 0) e centralizei o tempo em dCalendario[Date], somando 42 relacionamentos em direção única *:1 em relationships.tmdl: 30 ativos e 12 inativos em datas secundárias para evitar caminhos ambíguos e manter suporte a USERELATIONSHIP. Usei dPedido como dimensão compartilhada entre vendas, pagamentos, notas fiscais e devoluções. Como os relacionamentos são unidirecionais, fPagamentos -> dPedido <- fVendas não propaga filtro de meio de pagamento para [Faturamento_Bruto] sem TREATAS; na mesma lógica, fVendas[channel_traduzido] não filtra fDevolucoes, explicando os 70,46% e 29,54% no gráfico de rosca frente aos 70,17% e 29,83% líquidos reais. Em fVendas.tmdl permanece apenas a medida residual Medida, fora do catálogo de _Medidas.tmdl.',
      colTable: 'Tabela',
      colType: 'Papel no Modelo',
      colKeys: 'Chaves de Relacionamento em relationships.tmdl',
      daxHeadingPrefix: 'Catálogo Completo das 25 Medidas DAX em',
      daxSectionIntro:
        'Organizei todas as 25 medidas do modelo nas 5 pastas literais de _Medidas.tmdl para separar regras de negócio, cálculos intermediários e formatação dinâmica.',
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
          folder: '01 - DRE & Margem Real',
          accent: 'amber',
          items: [
            {
              name: 'Faturamento_Bruto',
              role: 'visual',
              feeds: 'Base para Faturamento_Liquido e Ticket_Medio',
              why: 'Agreguei line_total diretamente no grão de item de pedido em fVendas antes de deduções fiscais ou devoluções.',
              code: 'Faturamento_Bruto = SUM(fVendas[line_total])'
            },
            {
              name: 'Impostos_Vendas',
              role: 'visual',
              feeds: 'Deduzida em Faturamento_Liquido',
              why: 'Usei SUMX sobre fVendas porque cada item carrega alíquotas próprias de icms_rate e ipi_rate; agregar as taxas antes de multiplicar distorceria o imposto por categoria.',
              code: 'Impostos_Vendas =\nSUMX(\n    fVendas,\n    fVendas[line_total] * ((fVendas[icms_rate] + fVendas[ipi_rate]) / 100)\n)'
            },
            {
              name: 'Total_Devolucoes',
              role: 'visual',
              feeds: 'Deduzida em Faturamento_Liquido',
              why: 'Filtrei fDevolucoes[status] = "completed" em CALCULATE para excluir solicitações abertas ou canceladas da dedução de receita.',
              code: 'Total_Devolucoes =\nCALCULATE(\n    SUM(fDevolucoes[total_refund_amount]),\n    fDevolucoes[status] = "completed"\n)'
            },
            {
              name: 'Faturamento_Liquido',
              role: 'visual',
              feeds: 'Base para Lucro_Liquido_Real e Margem Lucro (%)',
              why: 'Subtraí impostos e devoluções concluídas de Faturamento_Bruto para expor a receita retida pela empresa. Como fVendas não propaga filtro até fDevolucoes sem TREATAS, o total da matriz fecha em R$ 1.127,68 Mi.',
              code: 'Faturamento_Liquido =\n[Faturamento_Bruto] - [Impostos_Vendas] - [Total_Devolucoes]'
            },
            {
              name: 'CMV_Total',
              role: 'helper',
              feeds: 'Deduzida para calcular Lucro_Liquido_Real',
              why: 'Iterei fVendas com SUMX buscando cost_price via RELATED(dProduto[cost_price]) pelo relacionamento ativo *:1 em product_variant_id, preservando o custo unitário exato de cada variante sem duplicar colunas na fato.',
              code: 'CMV_Total =\nSUMX(\n    fVendas,\n    fVendas[quantity] * RELATED(dProduto[cost_price])\n)'
            },
            {
              name: 'Lucro_Liquido_Real',
              role: 'visual',
              feeds: 'Numerador de Margem Lucro (%)',
              why: 'Subtraí CMV_Total de Faturamento_Liquido para isolar o lucro líquido após impostos, devoluções concluídas e custo das mercadorias.',
              code: 'Lucro_Liquido_Real =\n[Faturamento_Liquido] - [CMV_Total]'
            },
            {
              name: 'Margem Lucro (%)',
              role: 'visual',
              feeds: '',
              why: 'Armazenei Faturamento_Liquido e Lucro_Liquido_Real em variáveis para evitar avaliação dupla e protegi o denominador contra nulo ou receita negativa antes de aplicar DIVIDE.',
              code: 'Margem Lucro (%) =\nVAR vFatLiquido = [Faturamento_Liquido]\nVAR vLucroLiquido = [Lucro_Liquido_Real]\nRETURN\nIF(\n    ISBLANK(vFatLiquido) || vFatLiquido <= 0,\n    0,\n    DIVIDE(vLucroLiquido, vFatLiquido, 0)\n)'
            }
          ]
        },
        {
          folder: '02 - Prazos Médios Ponderados (Fluxo de Caixa)',
          accent: 'amber',
          items: [
            {
              name: 'PMR_Dias',
              role: 'visual',
              feeds: 'Compõe Diferenca_Fluxo_Caixa_Dias',
              why: 'Filtrei em memória apenas pagamentos aprovados com paid_at preenchido e ponderei DATEDIFF(placed_at, paid_at, DAY) por amount. Usei LOOKUPVALUE em fVendas[placed_at] em vez de USERELATIONSHIP porque o cálculo exige duas datas no mesmo contexto de linha.',
              code: 'PMR_Dias =\nVAR TabPag =\n    FILTER(\n        fPagamentos,\n        NOT(ISBLANK(fPagamentos[paid_at])) && fPagamentos[status] = "approved"\n    )\nRETURN\nDIVIDE(\n    SUMX(\n        TabPag,\n        VAR DataVenda = LOOKUPVALUE(fVendas[placed_at], fVendas[order_id], fPagamentos[order_id])\n        RETURN\n        IF(\n            NOT(ISBLANK(DataVenda)),\n            DATEDIFF(DataVenda, fPagamentos[paid_at], DAY) * fPagamentos[amount],\n            0\n        )\n    ),\n    SUMX(TabPag, fPagamentos[amount]),\n    0\n)'
            },
            {
              name: 'PMPF_Dias',
              role: 'visual',
              feeds: 'Compõe Diferenca_Fluxo_Caixa_Dias',
              why: 'Filtrei fCompras nos status received, partially_received e sent com expected_delivery_at preenchido e ponderei o prazo por fCompras[total]. Como placed_at e expected_delivery_at estão na mesma linha, calculei DATEDIFF diretamente sem ativar USERELATIONSHIP.',
              code: 'PMPF_Dias =\nVAR TabComp =\n    FILTER(\n        fCompras,\n        NOT(ISBLANK(fCompras[expected_delivery_at])) &&\n        fCompras[status] IN {"received", "partially_received", "sent"}\n    )\nRETURN\nDIVIDE(\n    SUMX(\n        TabComp,\n        DATEDIFF(fCompras[placed_at], fCompras[expected_delivery_at], DAY) * fCompras[total]\n    ),\n    SUMX(TabComp, fCompras[total]),\n    0\n)'
            },
            {
              name: 'Diferenca_Fluxo_Caixa_Dias',
              role: 'visual',
              feeds: 'Alimenta Status_Ciclo_Financeiro e Cor_Ciclo_Financeiro',
              why: 'Subtraí PMPF_Dias de PMR_Dias para medir o saldo do ciclo financeiro em dias: resultado negativo indica recebimento antes do pagamento a fornecedores.',
              code: 'Diferenca_Fluxo_Caixa_Dias =\n[PMR_Dias] - [PMPF_Dias]'
            }
          ]
        },
        {
          folder: '03 - Operacional POS & Auditoria ERP',
          accent: 'amber',
          items: [
            {
              name: 'Media_Vendas_Diaria_Real',
              role: 'visual',
              feeds: '',
              why: 'Dividi SUM(fVendas[quantity]) por COUNTROWS(dCalendario) para incluir dias sem venda no denominador. Sem filtro de ano, dCalendario cobre 2020 a 2027 com 2.922 dias porque MAX(fPagamentos[paid_at]) chega a 2027-01-01.',
              code: 'Media_Vendas_Diaria_Real =\nDIVIDE(\n    SUM(fVendas[quantity]),\n    COUNTROWS(dCalendario),\n    0\n)'
            },
            {
              name: 'Status_Auditoria_ERP',
              role: 'audit',
              feeds: '',
              why: 'Cruzei o order_id selecionado em fVendas com fNotasFiscais[nfe_number] via LOOKUPVALUE para sinalizar pedidos pagos ou confirmados ainda sem registro fiscal.',
              code: 'Status_Auditoria_ERP =\nVAR TemNF = NOT(ISBLANK(LOOKUPVALUE(fNotasFiscais[nfe_number], fNotasFiscais[order_id], SELECTEDVALUE(fVendas[order_id]))))\nVAR StatusPedido = SELECTEDVALUE(fVendas[status])\nRETURN\nIF(\n    NOT(TemNF) && StatusPedido IN {"paid", "confirmed"},\n    "🚨 PENDENTE: Emitir/Baixar NF-e",\n    "OK - Processado"\n)'
            }
          ]
        },
        {
          folder: '04 - Curva de Pareto (Devoluções)',
          accent: 'amber',
          items: [
            {
              name: 'Valor_Devolucao_Produto',
              role: 'helper',
              feeds: 'Base para calcular Pareto_Acumulado_Devolucoes_%',
              why: 'Como fDevolucoes não se liga diretamente a dProduto e o modelo mantém direção única via dPedido, injetei VALUES(fVendas[order_id]) em fDevolucoes[order_id] via TREATAS para atribuir reembolsos concluídos ao produto sem habilitar bidirecionalidade global.',
              code: 'Valor_Devolucao_Produto =\nCALCULATE(\n    SUM(fDevolucoes[total_refund_amount]),\n    fDevolucoes[status] = "completed",\n    TREATAS(VALUES(fVendas[order_id]), fDevolucoes[order_id])\n)'
            },
            {
              name: 'Pareto_Acumulado_Devolucoes_%',
              role: 'audit',
              feeds: '',
              why: 'Materializei em ADDCOLUMNS o reembolso de cada produto visível em ALLSELECTED(dProduto[name_products]) e somei apenas os valores maiores ou iguais ao item atual para gerar a curva acumulada de Pareto.',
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
              why: 'Usei DISTINCTCOUNT(fVendas[order_id]) porque fVendas está no grão de item de pedido; uma contagem simples de linhas inflaria o volume em pedidos com vários itens.',
              code: 'Total_Pedidos = DISTINCTCOUNT(fVendas[order_id])'
            },
            {
              name: 'Ticket_Medio',
              role: 'visual',
              feeds: '',
              why: 'Dividi Faturamento_Bruto por Total_Pedidos com DIVIDE para manter o valor médio bruto por pedido seguro contra divisão por zero em filtros vazios.',
              code: 'Ticket_Medio = DIVIDE([Faturamento_Bruto], [Total_Pedidos], 0)'
            },
            {
              name: 'Qtd_Itens_Vendidos',
              role: 'visual',
              feeds: '',
              why: 'Somei a coluna quantity no grão de item em fVendas para totalizar unidades físicas vendidas nos canais digital e presencial.',
              code: 'Qtd_Itens_Vendidos = SUM(fVendas[quantity])'
            },
            {
              name: 'Clientes_Ativos',
              role: 'visual',
              feeds: '',
              why: 'Contei customer_id distintos diretamente em fVendas para refletir apenas clientes que efetivaram compras no contexto filtrado.',
              code: 'Clientes_Ativos = DISTINCTCOUNT(fVendas[customer_id])'
            },
            {
              name: 'Status_Ciclo_Financeiro',
              role: 'format',
              feeds: 'Texto explicativo automático no cartão de ciclo financeiro',
              why: 'Converti o sinal de Diferenca_Fluxo_Caixa_Dias em texto executivo para eliminar interpretação manual sobre saldo negativo ou positivo no cartão.',
              code: 'Status_Ciclo_Financeiro =\nVAR vCiclo = [Diferenca_Fluxo_Caixa_Dias]\nRETURN\nIF(\n    ISBLANK(vCiclo),\n    BLANK(),\n    IF(\n        vCiclo < 0,\n        "Recebe " & FORMAT(ABS(vCiclo), "0") & " dias antes de pagar fornecedores",\n        "Paga " & FORMAT(vCiclo, "0") & " dias antes de receber dos clientes"\n    )\n)'
            },
            {
              name: 'Cor_Ciclo_Financeiro',
              role: 'format',
              feeds: 'Cor condicional no cartão de ciclo financeiro',
              why: 'Retornei verde para saldo negativo favorável ao caixa e vermelho para necessidade de capital de giro, garantindo contraste sobre o fundo escuro do visual.',
              code: 'Cor_Ciclo_Financeiro =\nVAR vCiclo = [Diferenca_Fluxo_Caixa_Dias]\nRETURN\nIF(\n    ISBLANK(vCiclo),\n    "#CBD5E1",\n    IF(\n        vCiclo < 0,\n        "#4ADE80",\n        "#F87171"\n    )\n)'
            },
            {
              name: 'Media_Vendas_Dia_Semana_POS',
              role: 'visual',
              feeds: '',
              why: 'Filtrei fVendas[channel] = "pos" e dividi por DISTINCTCOUNT(dCalendario[Date]) para incluir dias sem venda no cálculo da média diária das lojas físicas por dia da semana.',
              code: 'Media_Vendas_Dia_Semana_POS =\nVAR DiasTotaisNoCalendario = DISTINCTCOUNT(dCalendario[Date])\nVAR TotalVendasPOS =\n    CALCULATE(\n        SUM(fVendas[line_total]),\n        fVendas[channel] = "pos"\n    )\nRETURN\nDIVIDE(TotalVendasPOS, DiasTotaisNoCalendario, 0)'
            },
            {
              name: 'Pedidos_Pendentes_NFe',
              role: 'visual',
              feeds: '',
              why: 'Materializei via CALCULATETABLE os pedidos pagos ou confirmados e apliquei EXCEPT contra VALUES(fNotasFiscais[order_id]) para isolar ausências fiscais sem bidirecionalidade. O recorte verifica presença de order_id em fNotasFiscais, incluindo os status authorized, cancelled e rejected registrados na tabela.',
              code: 'Pedidos_Pendentes_NFe =\nVAR vPedidosPagos =\n    CALCULATETABLE(\n        VALUES(fVendas[order_id]),\n        fVendas[status] IN {"paid", "confirmed"}\n    )\nVAR vPedidosComNF =\n    VALUES(fNotasFiscais[order_id])\nVAR vPedidosSemNF =\n    EXCEPT(vPedidosPagos, vPedidosComNF)\nRETURN\nCOUNTROWS(vPedidosSemNF)'
            },
            {
              name: 'Pedidos_Com_NFe',
              role: 'visual',
              feeds: '',
              why: 'Apliquei INTERSECT entre os conjuntos de order_id pagos ou confirmados e presentes em fNotasFiscais, garantindo que a soma de Pedidos_Com_NFe e Pedidos_Pendentes_NFe feche exatamente nos 41.700 pedidos do escopo.',
              code: 'Pedidos_Com_NFe =\nVAR vPedidosPagos =\n    CALCULATETABLE(\n        VALUES(fVendas[order_id]),\n        fVendas[status] IN {"paid", "confirmed"}\n    )\nVAR vPedidosComNF =\n    VALUES(fNotasFiscais[order_id])\nRETURN\nCOUNTROWS(INTERSECT(vPedidosPagos, vPedidosComNF))'
            },
            {
              name: '% Pedidos Com NF-e',
              role: 'audit',
              feeds: '',
              why: 'Comparei os pedidos com registro em fNotasFiscais contra o total de pedidos distintos em dPedido para acompanhar a cobertura fiscal geral da base.',
              code: '% Pedidos Com NF-e =\nVAR TotalPedidos = DISTINCTCOUNT(dPedido[order_id])\nVAR PedidosComNF = DISTINCTCOUNT(fNotasFiscais[order_id])\nRETURN\nDIVIDE(PedidosComNF, TotalPedidos, 0)'
            },
            {
              name: 'Diversidade_Categorias',
              role: 'visual',
              feeds: '',
              why: 'Como dCliente e dProduto filtram fVendas em sentido único, ativei CROSSFILTER(fVendas[product_variant_id], dProduto[id_product_variants], Both) estritamente dentro desta CALCULATE para contar categorias distintas por cliente sem criar ambiguidade no restante do modelo.',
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
        { name: 'dCalendario', isFact: false, type: 'Dimensão', keys: 'Date: 9 relações ativas (created_at em 8 fatos; updated_at em fPosicaoEstoque) e 12 inativas (placed_at, paid_at, expected_delivery_at, received_at, occurred_at e updated_at) evitando ambiguidade; cobre 2020–2027' },
        { name: 'dCliente', isFact: false, type: 'Dimensão', keys: 'customer_id (1:*) conecta fVendas e fDevolucoes; filtrada em M pelo endereço principal is_primary = true' },
        { name: 'dProduto', isFact: false, type: 'Dimensão', keys: 'id_product_variants (1:*) conecta fVendas, fCompras, fMovimentacaoEstoque, fPosicaoEstoque, fCatalogoFornecedor e dCaracteristicasProduto' },
        { name: 'dCaracteristicasProduto', isFact: false, type: 'Dimensão auxiliar', keys: 'product_variant_id (*:1) conecta com dProduto.id_product_variants' },
        { name: 'dLoja', isFact: false, type: 'Dimensão', keys: 'id_locations (1:*) conecta location_id, destination_location_id e received_at_location_id nas fatos' },
        { name: 'dFuncionario', isFact: false, type: 'Dimensão', keys: 'id_employees (1:*) conecta fVendas.salesperson_id e fCompras.buyer_id' },
        { name: 'dFornecedor', isFact: false, type: 'Dimensão', keys: 'id_suppliers (1:*) conecta fCompras.supplier_id e fCatalogoFornecedor.supplier_id' },
        { name: 'dPedido', isFact: false, type: 'Dimensão', keys: 'order_id (1:*) compartilhada por fVendas, fPagamentos, fNotasFiscais e fDevolucoes em direção única' },
        { name: 'fVendas', isFact: true, type: 'Fato', keys: 'Grão: item do pedido. Ativas: created_at, customer_id, product_variant_id, location_id, salesperson_id, order_id. Inativas: placed_at e updated_at -> dCalendario.Date' },
        { name: 'fCompras', isFact: true, type: 'Fato', keys: 'Grão: item de compra. Ativas: created_at, product_variant_id, destination_location_id, supplier_id, buyer_id. Inativas: placed_at, expected_delivery_at e updated_at -> dCalendario.Date' },
        { name: 'fDevolucoes', isFact: true, type: 'Fato', keys: 'Grão: item devolvido. Ativas: created_at, customer_id, received_at_location_id, order_id. Inativa: updated_at -> dCalendario.Date' },
        { name: 'fNotasFiscais', isFact: true, type: 'Fato', keys: 'Grão: nota fiscal. Ativas: created_at, order_id. Inativa: updated_at -> dCalendario.Date' },
        { name: 'fPagamentos', isFact: true, type: 'Fato', keys: 'Grão: transação de pagamento. Ativas: created_at, order_id. Inativas: paid_at e updated_at -> dCalendario.Date' },
        { name: 'fMovimentacaoEstoque', isFact: true, type: 'Fato', keys: 'Grão: movimento de estoque. Ativas: created_at, product_variant_id, location_id. Inativa: occurred_at -> dCalendario.Date' },
        { name: 'fPosicaoEstoque', isFact: true, type: 'Fato', keys: 'Grão: posição por variante e unidade. Ativas: updated_at -> dCalendario.Date, product_variant_id, location_id' },
        { name: 'fRecebimentos', isFact: true, type: 'Fato (oculta)', keys: 'Oculta (IsHidden), reservada para auditoria de recebimentos. Ativa: created_at; inativa: received_at -> dCalendario.Date' },
        { name: 'fCatalogoFornecedor', isFact: true, type: 'Fato', keys: 'Grão: variante por fornecedor. Ativas: created_at, product_variant_id, supplier_id. Inativa: updated_at -> dCalendario.Date' }
      ]
    },
    en: {
      brandTitle: 'Habini86',
      brandSubtitle: 'BI Portfolio',
      navAria: 'Main links',
      skipToContent: 'Skip to main content',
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
      introPrefix: 'I structured 24 ERP CSV files stored in',
      introSuffix:
        'into a Star Schema with 8 dimensions, 9 fact tables, 42 relationships, and 25 DAX measures for net P&L, cash cycle, and NF\u2011e auditing.',
      businessHeading: 'Analytical Decisions and How I Reached the Results',
      questionReasoningLabel: 'How I analyzed it',
      questionFindingLabel: 'Key finding',
      businessSummary:
        'LH Nautical retails marine equipment and parts across 14 categories and 12 brands to both individual and corporate buyers. The dataset covers 7 years from 2020 to 2026 across 3 physical stores, 3 regional warehouses, and an e\u2011commerce channel that generates 70% of revenue.',
      pagesOverview: [
        {
          name: 'Strategic',
          question: 'How much real profit remains, which channel leads revenue, and is there seasonality?',
          answer:
            'Net profit totals R$ 302.42M with a steady 26.82% margin across all 6 business units. E\u2011commerce generates 70% of revenue and demand follows marine seasonality: peaking in summer across December and January and dipping in July.',
          reasoning:
            'I combined gross revenue, ICMS, IPI, completed returns, and COGS across the seven-year monthly curve and the warehouse-versus-store matrix.'
        },
        {
          name: 'Operational',
          question: 'Where are NF\u2011e bottlenecks, which weekdays sell best, and who are the most loyal buyers?',
          answer:
            '17.59% of paid or confirmed orders, totaling 7,335 orders, lack an issued invoice, a recurring bottleneck through 2026. Store sales peak on Wednesday, Friday, and Saturday, while the top 10 loyal clients buy across all 14 categories with tickets above R$ 36.5K.',
          reasoning:
            'I cross-checked paid or confirmed orders against issued invoice records, measured daily store revenue by weekday, and ranked clients by category breadth.'
        },
        {
          name: 'Billing',
          question: 'What weighs most on P&L, which categories lead, and does cash arrive before supplier bills?',
          answer:
            'Taxes take 21% of gross revenue while completed returns represent 0.5%. Propellers lead net revenue at R$ 107M, and the cash cycle leaves a 32-day working-capital cushion, collecting in 0.5 days versus 32.8 days to pay suppliers.',
          reasoning:
            'I broke down P&L by unit and category and subtracted the 32.8-day supplier payment average from the 0.5-day customer collection average.'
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
      structureIntro:
        'I disabled Auto Time Intelligence (__PBI_TimeIntelligenceEnabled = 0) and centralized dates in dCalendario[Date], totaling 42 single-direction *:1 relationships in relationships.tmdl: 30 active and 12 inactive secondary dates to avoid ambiguous filter paths while staying ready for USERELATIONSHIP. I used dPedido as a shared dimension across sales, payments, fiscal invoices, and returns. Because relationships are single-direction, fPagamentos -> dPedido <- fVendas does not propagate payment-method filters into [Faturamento_Bruto] without TREATAS; likewise, fVendas[channel_traduzido] does not filter fDevolucoes, explaining why the channel donut reads 70.46% / 29.54% versus the 70.17% / 29.83% true net split. One residual measure, Medida, remains inside fVendas.tmdl outside the _Medidas.tmdl catalog.',
      colTable: 'Table',
      colType: 'Model Role',
      colKeys: 'Join Keys in relationships.tmdl',
      daxHeadingPrefix: 'Full Catalog of 25 DAX Measures in',
      daxSectionIntro:
        'I organized all 25 measures across the 5 displayFolders in _Medidas.tmdl to separate core business KPIs, intermediate helper calculations, and dynamic formatting.',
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
          folder: '01 - P&L & Real Margin',
          accent: 'amber',
          items: [
            {
              name: 'Faturamento_Bruto',
              role: 'visual',
              feeds: 'Base for Faturamento_Liquido and Ticket_Medio',
              why: 'I summed line_total at the order-item grain in fVendas before any tax or return deduction.',
              code: 'Faturamento_Bruto = SUM(fVendas[line_total])'
            },
            {
              name: 'Impostos_Vendas',
              role: 'visual',
              feeds: 'Subtracted in Faturamento_Liquido',
              why: 'I used SUMX over fVendas because each line item carries its own icms_rate and ipi_rate; aggregating rates before multiplying would distort tax totals by category.',
              code: 'Impostos_Vendas =\nSUMX(\n    fVendas,\n    fVendas[line_total] * ((fVendas[icms_rate] + fVendas[ipi_rate]) / 100)\n)'
            },
            {
              name: 'Total_Devolucoes',
              role: 'visual',
              feeds: 'Subtracted in Faturamento_Liquido',
              why: 'I filtered fDevolucoes[status] = "completed" inside CALCULATE so open or cancelled requests never reduce net revenue.',
              code: 'Total_Devolucoes =\nCALCULATE(\n    SUM(fDevolucoes[total_refund_amount]),\n    fDevolucoes[status] = "completed"\n)'
            },
            {
              name: 'Faturamento_Liquido',
              role: 'visual',
              feeds: 'Base for Lucro_Liquido_Real and Margem Lucro (%)',
              why: 'I subtracted taxes and completed returns from Faturamento_Bruto to expose net revenue retained. Without TREATAS between fVendas and fDevolucoes, the unit matrix total matches R$ 1,127.68M.',
              code: 'Faturamento_Liquido =\n[Faturamento_Bruto] - [Impostos_Vendas] - [Total_Devolucoes]'
            },
            {
              name: 'CMV_Total',
              role: 'helper',
              feeds: 'Subtracted to compute Lucro_Liquido_Real',
              why: 'I iterated fVendas with SUMX pulling cost_price via RELATED(dProduto[cost_price]) across the active *:1 join on product_variant_id, keeping exact variant cost without duplicating columns on the fact table.',
              code: 'CMV_Total =\nSUMX(\n    fVendas,\n    fVendas[quantity] * RELATED(dProduto[cost_price])\n)'
            },
            {
              name: 'Lucro_Liquido_Real',
              role: 'visual',
              feeds: 'Numerator for Margem Lucro (%)',
              why: 'I subtracted CMV_Total from Faturamento_Liquido to isolate real profit after taxes, completed returns, and product costs.',
              code: 'Lucro_Liquido_Real =\n[Faturamento_Liquido] - [CMV_Total]'
            },
            {
              name: 'Margem Lucro (%)',
              role: 'visual',
              feeds: '',
              why: 'I cached Faturamento_Liquido and Lucro_Liquido_Real in variables to avoid double evaluation and guarded against blank or non-positive revenue before calling DIVIDE.',
              code: 'Margem Lucro (%) =\nVAR vFatLiquido = [Faturamento_Liquido]\nVAR vLucroLiquido = [Lucro_Liquido_Real]\nRETURN\nIF(\n    ISBLANK(vFatLiquido) || vFatLiquido <= 0,\n    0,\n    DIVIDE(vLucroLiquido, vFatLiquido, 0)\n)'
            }
          ]
        },
        {
          folder: '02 - Weighted Average Terms (Cash Flow)',
          accent: 'amber',
          items: [
            {
              name: 'PMR_Dias',
              role: 'visual',
              feeds: 'Feeds Diferenca_Fluxo_Caixa_Dias',
              why: 'I filtered approved payments with a non-blank paid_at and weighted DATEDIFF(placed_at, paid_at, DAY) by amount. I used LOOKUPVALUE on fVendas[placed_at] instead of USERELATIONSHIP because the formula compares two dates inside payment row context.',
              code: 'PMR_Dias =\nVAR TabPag =\n    FILTER(\n        fPagamentos,\n        NOT(ISBLANK(fPagamentos[paid_at])) && fPagamentos[status] = "approved"\n    )\nRETURN\nDIVIDE(\n    SUMX(\n        TabPag,\n        VAR DataVenda = LOOKUPVALUE(fVendas[placed_at], fVendas[order_id], fPagamentos[order_id])\n        RETURN\n        IF(\n            NOT(ISBLANK(DataVenda)),\n            DATEDIFF(DataVenda, fPagamentos[paid_at], DAY) * fPagamentos[amount],\n            0\n        )\n    ),\n    SUMX(TabPag, fPagamentos[amount]),\n    0\n)'
            },
            {
              name: 'PMPF_Dias',
              role: 'visual',
              feeds: 'Feeds Diferenca_Fluxo_Caixa_Dias',
              why: 'I filtered fCompras to received, partially_received, and sent orders with expected_delivery_at populated and weighted delivery days by fCompras[total]. Both dates sit on the same row, so DATEDIFF runs directly without activating USERELATIONSHIP.',
              code: 'PMPF_Dias =\nVAR TabComp =\n    FILTER(\n        fCompras,\n        NOT(ISBLANK(fCompras[expected_delivery_at])) &&\n        fCompras[status] IN {"received", "partially_received", "sent"}\n    )\nRETURN\nDIVIDE(\n    SUMX(\n        TabComp,\n        DATEDIFF(fCompras[placed_at], fCompras[expected_delivery_at], DAY) * fCompras[total]\n    ),\n    SUMX(TabComp, fCompras[total]),\n    0\n)'
            },
            {
              name: 'Diferenca_Fluxo_Caixa_Dias',
              role: 'visual',
              feeds: 'Feeds Status_Ciclo_Financeiro and Cor_Ciclo_Financeiro',
              why: 'I subtracted PMPF_Dias from PMR_Dias to express the net cash cycle gap in days: negative values mean customer cash arrives before supplier terms fall due.',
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
              why: 'I divided SUM(fVendas[quantity]) by COUNTROWS(dCalendario) so zero-sale days remain in the denominator. Unfiltered, dCalendario spans 2020 through 2027 (2,922 days) because MAX(fPagamentos[paid_at]) reaches 2027-01-01.',
              code: 'Media_Vendas_Diaria_Real =\nDIVIDE(\n    SUM(fVendas[quantity]),\n    COUNTROWS(dCalendario),\n    0\n)'
            },
            {
              name: 'Status_Auditoria_ERP',
              role: 'audit',
              feeds: '',
              why: 'I matched the selected fVendas[order_id] against fNotasFiscais[nfe_number] with LOOKUPVALUE to flag paid or confirmed orders lacking an invoice record.',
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
              why: 'Because fDevolucoes has no direct join to dProduto and the star schema stays single-direction through dPedido, I injected VALUES(fVendas[order_id]) into fDevolucoes[order_id] via TREATAS to attribute completed refunds to products without turning on global bidirectional filtering.',
              code: 'Valor_Devolucao_Produto =\nCALCULATE(\n    SUM(fDevolucoes[total_refund_amount]),\n    fDevolucoes[status] = "completed",\n    TREATAS(VALUES(fVendas[order_id]), fDevolucoes[order_id])\n)'
            },
            {
              name: 'Pareto_Acumulado_Devolucoes_%',
              role: 'audit',
              feeds: '',
              why: 'I materialized per-product refund totals inside ADDCOLUMNS over ALLSELECTED(dProduto[name_products]) and summed items equal to or greater than the current row to build the cumulative Pareto curve.',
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
              why: 'I used DISTINCTCOUNT(fVendas[order_id]) because fVendas sits at the order-item grain; counting rows directly would overcount multi-item orders.',
              code: 'Total_Pedidos = DISTINCTCOUNT(fVendas[order_id])'
            },
            {
              name: 'Ticket_Medio',
              role: 'visual',
              feeds: '',
              why: 'I divided Faturamento_Bruto by Total_Pedidos using DIVIDE to keep average gross order value safe against zero-row filter selections.',
              code: 'Ticket_Medio = DIVIDE([Faturamento_Bruto], [Total_Pedidos], 0)'
            },
            {
              name: 'Qtd_Itens_Vendidos',
              role: 'visual',
              feeds: '',
              why: 'I summed quantity at the fVendas item grain to count total physical units sold across digital and physical channels.',
              code: 'Qtd_Itens_Vendidos = SUM(fVendas[quantity])'
            },
            {
              name: 'Clientes_Ativos',
              role: 'visual',
              feeds: '',
              why: 'I ran DISTINCTCOUNT on fVendas[customer_id] to count only customers with actual orders in the active filter context.',
              code: 'Clientes_Ativos = DISTINCTCOUNT(fVendas[customer_id])'
            },
            {
              name: 'Status_Ciclo_Financeiro',
              role: 'format',
              feeds: 'Dynamic subtitle inside the cash cycle card',
              why: 'I mapped the sign of Diferenca_Fluxo_Caixa_Dias into plain executive wording so readers do not need to decode negative versus positive days.',
              code: 'Status_Ciclo_Financeiro =\nVAR vCiclo = [Diferenca_Fluxo_Caixa_Dias]\nRETURN\nIF(\n    ISBLANK(vCiclo),\n    BLANK(),\n    IF(\n        vCiclo < 0,\n        "Recebe " & FORMAT(ABS(vCiclo), "0") & " dias antes de pagar fornecedores",\n        "Paga " & FORMAT(vCiclo, "0") & " dias antes de receber dos clientes"\n    )\n)'
            },
            {
              name: 'Cor_Ciclo_Financeiro',
              role: 'format',
              feeds: 'Conditional font color on the cash cycle card',
              why: 'I returned green for negative cash-cycle balances and red when supplier outflows precede collections, tuned for dark card backgrounds.',
              code: 'Cor_Ciclo_Financeiro =\nVAR vCiclo = [Diferenca_Fluxo_Caixa_Dias]\nRETURN\nIF(\n    ISBLANK(vCiclo),\n    "#CBD5E1",\n    IF(\n        vCiclo < 0,\n        "#4ADE80",\n        "#F87171"\n    )\n)'
            },
            {
              name: 'Media_Vendas_Dia_Semana_POS',
              role: 'visual',
              feeds: '',
              why: 'I filtered fVendas[channel] = "pos" and divided by DISTINCTCOUNT(dCalendario[Date]) so days without store sales stay in the weekday average denominator.',
              code: 'Media_Vendas_Dia_Semana_POS =\nVAR DiasTotaisNoCalendario = DISTINCTCOUNT(dCalendario[Date])\nVAR TotalVendasPOS =\n    CALCULATE(\n        SUM(fVendas[line_total]),\n        fVendas[channel] = "pos"\n    )\nRETURN\nDIVIDE(TotalVendasPOS, DiasTotaisNoCalendario, 0)'
            },
            {
              name: 'Pedidos_Pendentes_NFe',
              role: 'visual',
              feeds: '',
              why: 'I materialized paid or confirmed order IDs via CALCULATETABLE and applied EXCEPT against VALUES(fNotasFiscais[order_id]) to isolate missing invoices without bidirectional joins. This checks order_id presence across all fNotasFiscais statuses: authorized, cancelled, and rejected.',
              code: 'Pedidos_Pendentes_NFe =\nVAR vPedidosPagos =\n    CALCULATETABLE(\n        VALUES(fVendas[order_id]),\n        fVendas[status] IN {"paid", "confirmed"}\n    )\nVAR vPedidosComNF =\n    VALUES(fNotasFiscais[order_id])\nVAR vPedidosSemNF =\n    EXCEPT(vPedidosPagos, vPedidosComNF)\nRETURN\nCOUNTROWS(vPedidosSemNF)'
            },
            {
              name: 'Pedidos_Com_NFe',
              role: 'visual',
              feeds: '',
              why: 'I applied INTERSECT between paid or confirmed order IDs and fNotasFiscais[order_id] so Pedidos_Com_NFe plus Pedidos_Pendentes_NFe always reconcile to 41,700 orders.',
              code: 'Pedidos_Com_NFe =\nVAR vPedidosPagos =\n    CALCULATETABLE(\n        VALUES(fVendas[order_id]),\n        fVendas[status] IN {"paid", "confirmed"}\n    )\nVAR vPedidosComNF =\n    VALUES(fNotasFiscais[order_id])\nRETURN\nCOUNTROWS(INTERSECT(vPedidosPagos, vPedidosComNF))'
            },
            {
              name: '% Pedidos Com NF-e',
              role: 'audit',
              feeds: '',
              why: 'I divided distinct order IDs present in fNotasFiscais by all distinct orders in dPedido to monitor overall invoice coverage.',
              code: '% Pedidos Com NF-e =\nVAR TotalPedidos = DISTINCTCOUNT(dPedido[order_id])\nVAR PedidosComNF = DISTINCTCOUNT(fNotasFiscais[order_id])\nRETURN\nDIVIDE(PedidosComNF, TotalPedidos, 0)'
            },
            {
              name: 'Diversidade_Categorias',
              role: 'visual',
              feeds: '',
              why: 'Because dCliente and dProduto both filter fVendas in one direction, I enabled CROSSFILTER(fVendas[product_variant_id], dProduto[id_product_variants], Both) strictly inside this CALCULATE to count distinct categories per customer without introducing model-wide ambiguity.',
              code: 'Diversidade_Categorias =\nCALCULATE(\n    DISTINCTCOUNT(dProduto[category_id]),\n    CROSSFILTER(fVendas[product_variant_id], dProduto[id_product_variants], Both)\n)'
            }
          ]
        }
      ],
      footerContactTitle: "Let's talk about data and BI",
      copyEmailBtn: 'Copy Email',
      emailCopiedBtn: 'Email copied',
      contactLinkedinBtn: 'Message on LinkedIn',
      footerText: 'LH Nautical • Documentation extracted from the versioned TMDL model on GitHub Pages',
      tables: [
        { name: 'dCalendario', isFact: false, type: 'Dimension', keys: 'Date: 9 active joins (created_at on 8 facts; updated_at on fPosicaoEstoque) and 12 inactive (placed_at, paid_at, expected_delivery_at, received_at, occurred_at, updated_at) preventing ambiguity; spans 2020–2027' },
        { name: 'dCliente', isFact: false, type: 'Dimension', keys: 'customer_id (1:*) links fVendas and fDevolucoes; filtered in M to primary address is_primary = true' },
        { name: 'dProduto', isFact: false, type: 'Dimension', keys: 'id_product_variants (1:*) links fVendas, fCompras, fMovimentacaoEstoque, fPosicaoEstoque, fCatalogoFornecedor, and dCaracteristicasProduto' },
        { name: 'dCaracteristicasProduto', isFact: false, type: 'Helper dimension', keys: 'product_variant_id (*:1) links to dProduto.id_product_variants' },
        { name: 'dLoja', isFact: false, type: 'Dimension', keys: 'id_locations (1:*) links location_id, destination_location_id, and received_at_location_id across facts' },
        { name: 'dFuncionario', isFact: false, type: 'Dimension', keys: 'id_employees (1:*) links fVendas.salesperson_id and fCompras.buyer_id' },
        { name: 'dFornecedor', isFact: false, type: 'Dimension', keys: 'id_suppliers (1:*) links fCompras.supplier_id and fCatalogoFornecedor.supplier_id' },
        { name: 'dPedido', isFact: false, type: 'Dimension', keys: 'order_id (1:*) shared across fVendas, fPagamentos, fNotasFiscais, and fDevolucoes in single direction' },
        { name: 'fVendas', isFact: true, type: 'Fact', keys: 'Grain: order item. Active: created_at, customer_id, product_variant_id, location_id, salesperson_id, order_id. Inactive: placed_at and updated_at -> dCalendario.Date' },
        { name: 'fCompras', isFact: true, type: 'Fact', keys: 'Grain: purchase item. Active: created_at, product_variant_id, destination_location_id, supplier_id, buyer_id. Inactive: placed_at, expected_delivery_at, and updated_at -> dCalendario.Date' },
        { name: 'fDevolucoes', isFact: true, type: 'Fact', keys: 'Grain: return item. Active: created_at, customer_id, received_at_location_id, order_id. Inactive: updated_at -> dCalendario.Date' },
        { name: 'fNotasFiscais', isFact: true, type: 'Fact', keys: 'Grain: fiscal invoice. Active: created_at, order_id. Inactive: updated_at -> dCalendario.Date' },
        { name: 'fPagamentos', isFact: true, type: 'Fact', keys: 'Grain: payment transaction. Active: created_at, order_id. Inactive: paid_at and updated_at -> dCalendario.Date' },
        { name: 'fMovimentacaoEstoque', isFact: true, type: 'Fact', keys: 'Grain: stock movement. Active: created_at, product_variant_id, location_id. Inactive: occurred_at -> dCalendario.Date' },
        { name: 'fPosicaoEstoque', isFact: true, type: 'Fact', keys: 'Grain: stock snapshot per variant and unit. Active: updated_at -> dCalendario.Date, product_variant_id, location_id' },
        { name: 'fRecebimentos', isFact: true, type: 'Fact (hidden)', keys: 'Hidden (IsHidden), reserved for goods-receipt auditing. Active: created_at; inactive: received_at -> dCalendario.Date' },
        { name: 'fCatalogoFornecedor', isFact: true, type: 'Fact', keys: 'Grain: variant per supplier. Active: created_at, product_variant_id, supplier_id. Inactive: updated_at -> dCalendario.Date' }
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
