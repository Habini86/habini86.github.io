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
      documentTitle: 'Consumo de Papel Disbrava — Documentação do Modelo Semântico',
      repoPbipBtn: 'Repositório .pbip',
      backPortfolioBtn: 'Voltar ao Portfólio',
      langToggleLabel: 'EN',
      langToggleAria: 'Alternar idioma para Inglês',
      themeToLightAria: 'Alternar para tema claro editorial',
      themeToDarkAria: 'Alternar para tema escuro carvão',
      themeToggleLight: 'Claro',
      themeToggleDark: 'Escuro',
      eyebrow: 'Consumo_Papel_Disbrava.SemanticModel • Power BI em formato .pbip',
      pageTitle: 'Consumo de Papel Disbrava — Documentação do Modelo Semântico',
      introPrefix: 'Estruturei os contadores de impressão versionados em',
      introSuffix:
        'em um modelo enxuto com coluna calculada de normalização 30D e 30 medidas DAX para medir carga per capita e custo evitável de papel.',
      businessHeading: 'Decisões Analíticas e Como Cheguei aos Resultados',
      questionReasoningLabel: 'Como analisei',
      questionFindingLabel: 'Resultado obtido',
      businessSummary:
        'O Grupo Disbrava atua no setor automotivo em Araguaína e monitora o consumo físico das impressoras nos setores Financeiro Ford, Pós-Venda Ford e Hyundai Venda. A base reúne 13 leituras acumuladas e 12 ciclos de medição cobrindo 396 dias corridos entre julho de 2024 e agosto de 2025, somando 191.695 páginas com 99% de impressões vindas de PC e 66% concentradas nos 32 colaboradores do Financeiro Ford.',
      pagesOverview: [
        {
          name: 'Visão Geral',
          question: 'Onde o processo manual se concentra, quanto custa e qual é a origem das folhas?',
          answer:
            'O Financeiro Ford concentra 66% das 191.695 páginas, com gasto estimado entre R$ 5.732 no uso frente e verso e R$ 11.463 só frente. Como 99% do volume sai de impressões de PC contra apenas 1% de cópias físicas, o desperdício nasce de rotinas digitais convertidas em papel.',
          reasoning:
            'Consolidei o delta mensal das 3 impressoras ao longo dos 396 dias, separei impressões de PC de cópias físicas pela diferença dos contadores e projetei resmas e custos usando R$ 29,90 por resma de 500 folhas.'
        },
        {
          name: 'Análise Per Capita',
          question: 'Qual é a carga real por colaborador no Financeiro Ford após corrigir intervalos irregulares?',
          answer:
            'Ao remover a distorção da janela de 55 dias em abril, o pico real surgiu em fevereiro de 2025 com 384 folhas por pessoa, 29% acima da média de 297, enquanto julho caiu para 185 folhas por pessoa, 38% abaixo da média, mantendo ritmo diário de 13,5 folhas.',
          reasoning:
            'Criei a coluna calculada 30D para normalizar ciclos entre 25 e 55 dias, dividi o volume padronizado pelos 32 colaboradores e 22 dias úteis e montei a tabela de auditoria comparando leitura bruta e normalizada.'
        }
      ],
      dimensionsLabel: 'Tabelas no Modelo',
      dimensionsCount: '3',
      dimensionsDesc: 'Dados_Papeis, LocalDateTable e _medidas',
      factsLabel: 'Medidas DAX',
      factsCount: '30',
      factsDesc: 'Organizadas em 5 grupos em _medidas.tmdl',
      pagesLabel: 'Páginas do Relatório',
      pagesCount: '2',
      pagesDesc: 'Visão Geral e Análise Per Capita',
      rawLabel: 'Escopo da Base',
      rawCount: '396 dias',
      rawDesc: '3 setores e 12 ciclos de medição',
      structureHeading: 'Estrutura Tabular: Dados_Papeis, Hierarquia Temporal e _medidas',
      structureIntro:
        'Embuti as 39 linhas de leitura diretamente no Power Query M de Dados_Papeis via Table.FromRows, dispensando Gateway local e mantendo a planilha original versionada em data/raw/. Adicionei 4 colunas calculadas em DAX na fato: 30D, Data relátorio (Ano), Mes/Ano e AnoMes Ordem. Por se tratar de um modelo diagnóstico de tabela única, mantive o Auto Time Intelligence (__PBI_TimeIntelligenceEnabled = 1) com relacionamento único ativo para LocalDateTable_e758c7e7-7cb1-4723-a4bd-42646a96f2ac.Date.',
      colTable: 'Tabela',
      colType: 'Papel no Modelo',
      colKeys: 'Chaves de Relacionamento em relationships.tmdl',
      daxHeadingPrefix: 'Catálogo Completo das 30 Medidas DAX em',
      daxSectionIntro:
        'Organizei as 30 medidas em 5 grupos temáticos para facilitar a leitura. No arquivo literal _medidas.tmdl existem 6 displayFolders porque Custo Papel Mín e % vs Média 30d ficam na pasta 02 - Visão Geral, reunidas aqui junto ao grupo 02 - Visão Geral (Setores e Custos).',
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
          folder: '01 - Base e Volume',
          accent: 'amber',
          items: [
            {
              name: 'Total Impressões',
              role: 'visual',
              feeds: 'Alimenta % Setor Líder, Resmas Estimadas Máx, Custo Papel Máx, % do Total e Sintese Executiva',
              why: 'Somei o incremento líquido de páginas entre leituras consecutivas em cada localidade, preservando aditividade direta em todos os cortes temporais.',
              code: 'Total Impressões = SUM(Dados_Papeis[Gasto de folhas mensais em relação ao mês anterior])'
            },
            {
              name: 'Soma de 30D',
              role: 'visual',
              feeds: 'Alimenta Média Mensal 30d, Per Capita 30d Mês, Pico Per Capita 30d e % vs Média 30d',
              why: 'Materializei a normalização proporcional (Gasto * 30 / Diff Dias) na coluna calculada 30D em Dados_Papeis porque o intervalo real varia de 25 a 55 dias por leitura; assim SUM opera com aditividade direta sem recalcular pesos em cada visual.',
              code: "Soma de 30D = SUM('Dados_Papeis'[30D])"
            },
            {
              name: 'Consumo Impressão PC',
              role: 'visual',
              feeds: 'Compõe o gráfico 100% empilhado e Sintese Executiva',
              why: 'Como o medidor da impressora é cumulativo por equipamento, iterei VALUES(Dados_Papeis[Localidade]) com SUMX e usei transição de contexto via CALCULATE(MAX - MIN) para isolar o delta real de cada impressora antes de somar o grupo.',
              code: 'Consumo Impressão PC =\nSUMX(\n    VALUES(Dados_Papeis[Localidade]),\n    CALCULATE(\n        MAX(Dados_Papeis[Contagem de impressões em PC]) - MIN(Dados_Papeis[Contagem de impressões em PC])\n    )\n)'
            },
            {
              name: 'Consumo Cópias',
              role: 'visual',
              feeds: 'Compõe o gráfico 100% empilhado e Sintese Executiva',
              why: 'Apliquei o mesmo padrão SUMX(VALUES(...), CALCULATE(MAX - MIN)) no contador de cópias físicas para evitar somar leituras acumuladas ou misturar medidores entre unidades.',
              code: 'Consumo Cópias =\nSUMX(\n    VALUES(Dados_Papeis[Localidade]),\n    CALCULATE(\n        MAX(Dados_Papeis[Contagem de cópias]) - MIN(Dados_Papeis[Contagem de cópias])\n    )\n)'
            },
            {
              name: 'Dias Medidos',
              role: 'visual',
              feeds: 'Exibida na tabela de auditoria mensal bruto versus 30 dias',
              why: 'Como as 3 localidades compartilham os mesmos 396 dias corridos na tabela fato, um SUM(Diff Dias) simples triplicaria o prazo para 1.188 dias. Agrupei por localidade com SUMMARIZE e extraí MAXX para preservar a duração real.',
              code: 'Dias Medidos =\nMAXX(\n    SUMMARIZE(\n        Dados_Papeis,\n        Dados_Papeis[Localidade],\n        "TotalDias", SUM(Dados_Papeis[Diff Dias])\n    ),\n    [TotalDias]\n)'
            }
          ]
        },
        {
          folder: '02 - Visão Geral (Setores e Custos)',
          accent: 'amber',
          items: [
            {
              name: '% Setor Líder',
              role: 'visual',
              feeds: 'Cartão de concentração do setor e Sintese Executiva',
              why: 'Comparei o maior volume por localidade via MAXX(ALLSELECTED(Dados_Papeis[Localidade]), [Total Impressões]) contra o total visível para acompanhar a concentração mesmo com filtros ativos.',
              code: '% Setor Líder =\nVAR TotalGeral = [Total Impressões]\nVAR MaxSetor =\n    MAXX(\n        ALLSELECTED(Dados_Papeis[Localidade]),\n        [Total Impressões]\n    )\nRETURN\n    DIVIDE(MaxSetor, TotalGeral)'
            },
            {
              name: 'Nome Setor Líder',
              role: 'visual',
              feeds: 'Subtítulo do cartão de concentração e Sintese Executiva',
              why: 'Usei TOPN(1, ..., DESC) com CONCATENATEX para retornar o nome do setor líder no contexto filtrado e lidar sem erro com eventuais empates.',
              code: 'Nome Setor Líder =\nVAR SetorTop =\n    TOPN(\n        1,\n        VALUES(Dados_Papeis[Localidade]),\n        [Total Impressões],\n        DESC\n    )\nRETURN\n    CONCATENATEX(SetorTop, Dados_Papeis[Localidade], ", ")'
            },
            {
              name: '% do Total',
              role: 'visual',
              feeds: 'Rótulo de participação no gráfico de barras por localidade',
              why: 'Removi apenas o filtro da localidade atual com ALLSELECTED(Dados_Papeis[Localidade]) para calcular o peso relativo de cada unidade dentro do recorte selecionado.',
              code: '% do Total =\nDIVIDE(\n    [Total Impressões],\n    CALCULATE([Total Impressões], ALLSELECTED(Dados_Papeis[Localidade]))\n)'
            },
            {
              name: 'Resmas Estimadas Máx',
              role: 'visual',
              feeds: 'Cartão de resmas no cenário só frente',
              why: 'Dividi Total Impressões por 500 para converter páginas em pacotes de resma no cenário de impressão só frente.',
              code: 'Resmas Estimadas Máx = DIVIDE([Total Impressões], 500)'
            },
            {
              name: 'Custo Papel Máx',
              role: 'visual',
              feeds: 'Cartão de custo financeiro e coluna da tabela de auditoria',
              why: 'Multipliquei as resmas estimadas pela referência unitária de R$ 29,90 por resma de 500 folhas.',
              code: 'Custo Papel Máx = DIVIDE([Total Impressões], 500) * 29.90'
            },
            {
              name: 'Custo Papel Mín',
              role: 'audit',
              feeds: 'Referência analítica para cenário ideal frente e verso',
              why: 'Pasta literal em _medidas.tmdl: 02 - Visão Geral. Dividi Custo Papel Máx por 2 para projetar o piso financeiro em uso 100% frente e verso.',
              code: 'Custo Papel Mín = DIVIDE([Custo Papel Máx], 2)'
            },
            {
              name: '% vs Média 30d',
              role: 'audit',
              feeds: 'Apoio analítico para variações percentuais mensais',
              why: 'Pasta literal em _medidas.tmdl: 02 - Visão Geral. Comparei Soma de 30D contra a média geral preservando ALLSELECTED(Mes/Ano, AnoMes Ordem) para respeitar SortByColumn.',
              code: '% vs Média 30d =\nVAR MediaGeral = CALCULATE([Média Mensal 30d], ALLSELECTED(Dados_Papeis[Mes/Ano], Dados_Papeis[AnoMes Ordem]))\nRETURN\n    DIVIDE([Soma de 30D] - MediaGeral, MediaGeral)'
            }
          ]
        },
        {
          folder: '03 - Análise 30d e Per Capita',
          accent: 'amber',
          items: [
            {
              name: 'Média Mensal 30d',
              role: 'visual',
              feeds: 'Cartão de média mensal e base para Média Per Capita 30d',
              why: 'Usei AVERAGEX sobre VALUES(Dados_Papeis[Mes/Ano]) para tirar a média mensal sobre os ciclos normalizados com leitura válida.',
              code: 'Média Mensal 30d =\nAVERAGEX(\n    VALUES(Dados_Papeis[Mes/Ano]),\n    [Soma de 30D]\n)'
            },
            {
              name: 'Média Per Capita 30d',
              role: 'visual',
              feeds: 'Cartão de folhas por pessoa ao mês e base para Média Per Capita Dia Útil',
              why: 'Travei o cálculo em SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford" antes de dividir por 32 colaboradores, evitando exibir médias sem base válida quando outra unidade é filtrada.',
              code: 'Média Per Capita 30d =\nIF(\n    SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n    DIVIDE([Média Mensal 30d], 32),\n    BLANK()\n)'
            },
            {
              name: 'Média Per Capita Dia Útil',
              role: 'visual',
              feeds: 'Cartão de ritmo diário e Insight Faixa 3 Silo',
              why: 'Dividi Média Per Capita 30d por 22 dias úteis para traduzir o volume mensal em carga física diária por colaborador.',
              code: 'Média Per Capita Dia Útil = DIVIDE([Média Per Capita 30d], 22)'
            },
            {
              name: 'Pico Per Capita 30d',
              role: 'visual',
              feeds: 'Cartão de pico mensal per capita',
              why: 'Mantive a trava de SELECTEDVALUE = "Financeiro Ford" e percorri VALUES(Dados_Papeis[Mes/Ano]) com MAXX para isolar o maior mês normalizado por colaborador.',
              code: 'Pico Per Capita 30d =\nIF(\n    SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n    MAXX(\n        VALUES(Dados_Papeis[Mes/Ano]),\n        DIVIDE([Soma de 30D], 32)\n    ),\n    BLANK()\n)'
            },
            {
              name: 'Per Capita 30d Mês',
              role: 'visual',
              feeds: 'Eixo do gráfico mensal per capita e barras da tabela de auditoria',
              why: 'Retornei BLANK() fora do Financeiro Ford para impedir distorção per capita ao comparar setores sem contagem de equipe cadastrada.',
              code: 'Per Capita 30d Mês =\nIF(\n    SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n    DIVIDE([Soma de 30D], 32),\n    BLANK()\n)'
            }
          ]
        },
        {
          folder: '04 - Textos e Subtítulos',
          accent: 'amber',
          items: [
            {
              name: 'Sintese Executiva',
              role: 'format',
              feeds: 'Faixa de conclusão executiva na página Visão Geral',
              why: 'Concatenei setor líder, participação, volume total e proporção PC versus cópias para atualizar a manchete automaticamente a cada filtro.',
              code: 'Sintese Executiva =\nVAR SetorLider = [Nome Setor Líder]\nVAR PercLider = FORMAT([% Setor Líder], "0%")\nVAR TotalPags = FORMAT([Total Impressões], "#,0")\nVAR PercPC = FORMAT(DIVIDE([Consumo Impressão PC], [Consumo Impressão PC] + [Consumo Cópias]), "0%")\nVAR PercCopia = FORMAT(DIVIDE([Consumo Cópias], [Consumo Impressão PC] + [Consumo Cópias]), "0%")\nRETURN\n    SetorLider & " concentra " & PercLider & " das " & TotalPags & \n    " páginas — " & PercPC & " são dados do PC impressos em papel e " & PercCopia & " cópias de documentos físicos."'
            },
            {
              name: 'Subtitulo Dias',
              role: 'format',
              feeds: 'Subtítulo do cartão Páginas Totais',
              why: 'Reaproveitei o padrão MAXX(SUMMARIZE(...)) para exibir a média diária e os dias corridos sem triplicar a contagem entre setores.',
              code: 'Subtitulo Dias =\nVAR Dias =\n    MAXX(\n        SUMMARIZE(\n            Dados_Papeis,\n            Dados_Papeis[Localidade],\n            "TotalDias", SUM(Dados_Papeis[Diff Dias])\n        ),\n        [TotalDias]\n    )\nVAR MediaDia = DIVIDE([Total Impressões], Dias)\nRETURN\n    "~" & FORMAT(MediaDia, "#,0") & " págs/dia (" & Dias & " dias)"'
            },
            {
              name: 'Subtitulo Resmas Min',
              role: 'format',
              feeds: 'Subtítulo do cartão Resmas',
              why: 'Dividi Total Impressões por 1.000 para mostrar no mesmo cartão a redução de 50% em resmas com frente e verso.',
              code: 'Subtitulo Resmas Min =\n"Frente e verso: " & FORMAT(DIVIDE([Total Impressões], 1000), "#,0") & " resmas (-50%)"'
            },
            {
              name: 'Subtitulo Custo Min',
              role: 'format',
              feeds: 'Subtítulo do cartão Custo Papel',
              why: 'Calculei diretamente o piso financeiro de frente e verso usando R$ 29,90 por resma de 1.000 páginas impressas.',
              code: 'Subtitulo Custo Min =\n"Frente e verso: R$ " & FORMAT(DIVIDE([Total Impressões], 1000) * 29.90, "#,0") & " (-50%)"'
            },
            {
              name: 'Texto do Intervalo',
              role: 'format',
              feeds: 'Tooltip dos gráficos mensais de evolução',
              why: 'Exibi o valor de Diff Dias no tooltip para expor a duração real de cada ciclo de leitura sobre a barra normalizada.',
              code: 'Texto do Intervalo = "(Intervalo de " & SUM(Dados_Papeis[Diff Dias]) & " dias)"'
            },
            {
              name: 'Subtitulo Leituras',
              role: 'format',
              feeds: 'Subtítulo do cartão Média Mensal 30d',
              why: 'Contei apenas meses com Soma de 30D maior que zero para ignorar o registro inicial sem delta.',
              code: 'Subtitulo Leituras =\nVAR Qtd = COUNTROWS(FILTER(VALUES(Dados_Papeis[Mes/Ano]), [Soma de 30D] > 0))\nRETURN\n    "Base 30 dias · " & Qtd & " leituras"'
            },
            {
              name: 'Subtitulo Per Capita Min',
              role: 'format',
              feeds: 'Subtítulo do cartão Folhas por Pessoa ao Mês',
              why: 'Mostrei o equivalente frente e verso para 32 pessoas ou uma orientação direta quando outro setor está selecionado.',
              code: 'Subtitulo Per Capita Min =\nIF(\n    SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n    "Frente e verso: " & FORMAT(DIVIDE([Média Per Capita 30d], 2), "#,0") & " folhas · 32 pessoas",\n    "Selecione Financeiro Ford"\n)'
            },
            {
              name: 'Subtitulo Dia Util Min',
              role: 'format',
              feeds: 'Subtítulo do cartão Folhas por Pessoa por Dia Útil',
              why: 'Mostrei a carga diária frente e verso sobre 22 dias úteis mantendo a trava de localidade para o Financeiro Ford.',
              code: 'Subtitulo Dia Util Min =\nIF(\n    SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n    "Frente e verso: " & FORMAT(DIVIDE([Média Per Capita Dia Útil], 2), "0.0") & " folhas · 22 dias úteis",\n    "Selecione Financeiro Ford"\n)'
            },
            {
              name: 'Subtitulo Pico Min',
              role: 'format',
              feeds: 'Subtítulo do cartão Pico Per Capita',
              why: 'Combinei TOPN descendente e ascendente sobre meses com Soma de 30D > 0 para contrastar pico e menor uso no mesmo rótulo.',
              code: 'Subtitulo Pico Min =\nVAR TabelaComDados = FILTER(VALUES(Dados_Papeis[Mes/Ano]), [Soma de 30D] > 0)\nVAR MesPico =\n    CONCATENATEX(\n        TOPN(1, TabelaComDados, [Soma de 30D], DESC),\n        Dados_Papeis[Mes/Ano], ", "\n    )\nVAR MinValor = MINX(TabelaComDados, DIVIDE([Soma de 30D], 32))\nVAR MesMin =\n    CONCATENATEX(\n        TOPN(1, TabelaComDados, [Soma de 30D], ASC),\n        Dados_Papeis[Mes/Ano], ", "\n    )\nRETURN\n    IF(\n        SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n        "Pico em " & MesPico & " | Mín: " & FORMAT(MinValor, "#,0") & " (" & MesMin & ")",\n        "Selecione Financeiro Ford (32 colab.)"\n    )'
            },
            {
              name: 'Insight Faixa 1 Pico',
              role: 'format',
              feeds: 'Primeiro cartão do bloco Pontos de Investigação',
              why: 'Adaptei a unidade automaticamente entre folhas por pessoa no Financeiro Ford e páginas totais nos demais setores, exibindo o desvio frente à média.',
              code: 'Insight Faixa 1 Pico =\nVAR EhFin = SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford"\nVAR Tabela = FILTER(VALUES(Dados_Papeis[Mes/Ano]), [Soma de 30D] > 0)\nVAR MesPico = CONCATENATEX(TOPN(1, Tabela, [Soma de 30D], DESC), Dados_Papeis[Mes/Ano], ", ")\nVAR MaxVal = MAXX(Tabela, [Soma de 30D])\nVAR DifPerc = DIVIDE(MaxVal - [Média Mensal 30d], [Média Mensal 30d])\nVAR ValorTexto = IF(EhFin, FORMAT(DIVIDE(MaxVal, 32), "#,0") & " folhas por pessoa", FORMAT(MaxVal, "#,0") & " páginas")\nRETURN\n    "Pico em " & MesPico & ": " & ValorTexto & ", " & FORMAT(DifPerc, "+0%;-0%;0%") & " acima da média"'
            },
            {
              name: 'Insight Faixa 2 Queda',
              role: 'format',
              feeds: 'Segundo cartão do bloco Pontos de Investigação',
              why: 'Isolei o ciclo de menor consumo com Soma de 30D > 0 para calcular o desvio percentual abaixo da média mensal normalizada.',
              code: 'Insight Faixa 2 Queda =\nVAR EhFin = SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford"\nVAR Tabela = FILTER(VALUES(Dados_Papeis[Mes/Ano]), [Soma de 30D] > 0)\nVAR MesMin = CONCATENATEX(TOPN(1, Tabela, [Soma de 30D], ASC), Dados_Papeis[Mes/Ano], ", ")\nVAR MinVal = MINX(Tabela, [Soma de 30D])\nVAR DifPerc = DIVIDE(MinVal - [Média Mensal 30d], [Média Mensal 30d])\nVAR ValorTexto = IF(EhFin, FORMAT(DIVIDE(MinVal, 32), "#,0") & " folhas por pessoa", FORMAT(MinVal, "#,0") & " páginas")\nRETURN\n    "Menor uso em " & MesMin & ": " & ValorTexto & ", " & FORMAT(DifPerc, "+0%;-0%;0%") & " abaixo da média"'
            },
            {
              name: 'Insight Faixa 3 Silo',
              role: 'format',
              feeds: 'Terceiro cartão do bloco Pontos de Investigação',
              why: 'Converti o ritmo mensal em volume por dia útil para evidenciar papel físico circulando diariamente na equipe.',
              code: 'Insight Faixa 3 Silo =\nVAR EhFin = SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford"\nVAR ValorTexto = IF(EhFin, "~" & FORMAT([Média Per Capita Dia Útil], "0.0") & " folhas por pessoa", "~" & FORMAT(DIVIDE([Média Mensal 30d], 22), "#,0") & " páginas por dia útil")\nRETURN\n    "Ritmo diário de " & ValorTexto & " — alto volume físico circulando"'
            }
          ]
        },
        {
          folder: '05 - Formatação Condicional',
          accent: 'amber',
          items: [
            {
              name: 'Cor Per Capita',
              role: 'format',
              feeds: 'Cor dinâmica das colunas no gráfico Consumo Per Capita Mensal',
              why: 'Avaliei a janela visível com ALLSELECTED(Dados_Papeis[Mes/Ano], Dados_Papeis[AnoMes Ordem]) filtrando ciclos com Soma de 30D > 0 — incluindo AnoMes Ordem para manter compatibilidade com SortByColumn — e comparei o mês atual contra MAXX e MINX no SWITCH.',
              code: 'Cor Per Capita =\nVAR Atual = [Per Capita 30d Mês]\nVAR TabelaComDados = \n    FILTER(\n        ALLSELECTED(Dados_Papeis[Mes/Ano], Dados_Papeis[AnoMes Ordem]),\n        [Soma de 30D] > 0\n    )\nVAR MaxMes = MAXX(TabelaComDados, DIVIDE([Soma de 30D], 32))\nVAR MinMes = MINX(TabelaComDados, DIVIDE([Soma de 30D], 32))\nRETURN\n    SWITCH(\n        TRUE(),\n        Atual = MaxMes, "#D64045",\n        Atual = MinMes, "#0D9488",\n        "#0B2545"\n    )'
            }
          ]
        }
      ],
      footerContactTitle: 'Vamos conversar sobre dados e BI',
      copyEmailBtn: 'Copiar E-mail',
      emailCopiedBtn: 'E-mail copiado',
      contactLinkedinBtn: 'Falar no LinkedIn',
      footerText: 'Consumo de Papel Disbrava • Documentação extraída do modelo TMDL versionado no GitHub Pages',
      tables: [
        {
          name: 'Dados_Papeis',
          isFact: true,
          type: 'Fato principal',
          keys: 'Carga embarcada em M via Table.FromRows com 39 linhas em 3 setores; colunas calculadas DAX: 30D, Data relátorio (Ano), Mes/Ano ordenada por AnoMes Ordem; Data relátorio liga com LocalDateTable'
        },
        {
          name: 'LocalDateTable_e758c7e7-7cb1-4723-a4bd-42646a96f2ac',
          isFact: false,
          type: 'Dimensão temporal automática',
          keys: "Relação única ativa 1:*: Date liga com Dados_Papeis.'Data relátorio' em relationships.tmdl (Auto Time Intelligence mantida por ser modelo de tabela única)"
        },
        {
          name: '_medidas',
          isFact: false,
          type: 'Tabela de medidas',
          keys: 'Tabela exclusiva de métricas sem colunas de dados, reunindo as 30 medidas DAX em 6 displayFolders literais apresentados em 5 acordeões'
        }
      ]
    },
    en: {
      brandTitle: 'Habini86',
      brandSubtitle: 'BI Portfolio',
      navAria: 'Main links',
      skipToContent: 'Skip to main content',
      navGithub: 'GitHub',
      navLinkedin: 'LinkedIn',
      documentTitle: 'Disbrava Paper Consumption — Semantic Model Documentation',
      repoPbipBtn: '.pbip Repo',
      backPortfolioBtn: 'Back to Portfolio',
      langToggleLabel: 'PT',
      langToggleAria: 'Switch language to Portuguese',
      themeToLightAria: 'Switch to light editorial theme',
      themeToDarkAria: 'Switch to dark charcoal theme',
      themeToggleLight: 'Light',
      themeToggleDark: 'Dark',
      eyebrow: 'Consumo_Papel_Disbrava.SemanticModel • Power BI .pbip Project',
      pageTitle: 'Disbrava Paper Consumption — Semantic Model Documentation',
      introPrefix: 'I structured printer meter logs stored in',
      introSuffix:
        'into a lean model with a 30D calculated normalization column and 30 DAX measures to quantify per-capita load and avoidable paper cost.',
      businessHeading: 'Analytical Decisions and How I Reached the Results',
      questionReasoningLabel: 'How I analyzed it',
      questionFindingLabel: 'Key finding',
      businessSummary:
        'Grupo Disbrava operates automotive dealerships in Araguaína and tracks physical printer meters across Financeiro Ford, Pós-Venda Ford, and Hyundai Venda. The dataset covers 13 meter readings and 12 consumption cycles spanning 396 calendar days from July 2024 to August 2025, totaling 191,695 printed pages with 99% originating from PC prints and 66% concentrated across the 32 employees in Financeiro Ford.',
      pagesOverview: [
        {
          name: 'Overview',
          question: 'Where is paper consumption concentrated, what does it cost, and where do sheets originate?',
          answer:
            'Financeiro Ford accounts for 66% of all 191,695 pages, with estimated paper spend between R$ 5,732 under duplex printing and R$ 11,463 single-sided. Because 99% come from digital PC prints versus 1% physical copies, the waste stems from digital routines converted to paper.',
          reasoning:
            'I consolidated counter deltas across the 3 printers over 396 days, separated PC prints from physical copies via counter differences, and priced ream scenarios at R$ 29.90 per 500-sheet ream.'
        },
        {
          name: 'Per Capita Analysis',
          question: 'What is the true monthly and daily load per employee in Financeiro Ford after normalizing irregular intervals?',
          answer:
            'Removing the 55-day reading distortion in April exposed the real peak in February 2025 at 384 sheets per employee, 29% above the 297 average, while July 2025 dropped to 185 sheets per person, 38% below average, alongside a daily pace of 13.5 sheets.',
          reasoning:
            'I built the 30D calculated column to standardize intervals ranging from 25 to 55 days onto a 30-day baseline, divided normalized volume across 32 employees and 22 business days, and added an audit table comparing raw versus normalized figures.'
        }
      ],
      dimensionsLabel: 'Model Tables',
      dimensionsCount: '3',
      dimensionsDesc: 'Dados_Papeis, LocalDateTable, and _medidas',
      factsLabel: 'DAX Measures',
      factsCount: '30',
      factsDesc: 'Grouped into 5 accordions from _medidas.tmdl',
      pagesLabel: 'Report Pages',
      pagesCount: '2',
      pagesDesc: 'Overview and Per Capita Analysis',
      rawLabel: 'Dataset Scope',
      rawCount: '396 days',
      rawDesc: '3 sectors across 12 reading cycles',
      structureHeading: 'Tabular Structure: Dados_Papeis, Time Hierarchy, and _medidas',
      structureIntro:
        'I embedded the 39 meter rows directly inside Power Query M on Dados_Papeis via Table.FromRows, avoiding a local Gateway while keeping the original spreadsheet versioned under data/raw/. I added 4 DAX calculated columns on the fact table: 30D, Data relátorio (Ano), Mes/Ano, and AnoMes Ordem. Because this is a single-table diagnostic model, I kept Auto Time Intelligence (__PBI_TimeIntelligenceEnabled = 1) with one active join to LocalDateTable_e758c7e7-7cb1-4723-a4bd-42646a96f2ac.Date.',
      colTable: 'Table',
      colType: 'Model Role',
      colKeys: 'Join Keys in relationships.tmdl',
      daxHeadingPrefix: 'Full Catalog of 30 DAX Measures in',
      daxSectionIntro:
        'I organized all 30 measures into 5 thematic accordions for fast scanning. Literally, _medidas.tmdl defines 6 displayFolders because Custo Papel Mín and % vs Média 30d sit inside 02 - Visão Geral, shown here alongside 02 - Overview (Sectors & Costs).',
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
          folder: '01 - Base & Volume',
          accent: 'amber',
          items: [
            {
              name: 'Total Impressões',
              role: 'visual',
              feeds: 'Feeds % Setor Líder, Resmas Estimadas Máx, Custo Papel Máx, % do Total, and Sintese Executiva',
              why: 'I summed the net page delta between consecutive readings per unit, keeping full additivity across every time slice.',
              code: 'Total Impressões = SUM(Dados_Papeis[Gasto de folhas mensais em relação ao mês anterior])'
            },
            {
              name: 'Soma de 30D',
              role: 'visual',
              feeds: 'Feeds Média Mensal 30d, Per Capita 30d Mês, Pico Per Capita 30d, and % vs Média 30d',
              why: 'I materialized proportional normalization (Usage * 30 / Diff Dias) in the 30D calculated column because real intervals span 25 to 55 days; that keeps SUM directly additive without recomputing weights per visual.',
              code: "Soma de 30D = SUM('Dados_Papeis'[30D])"
            },
            {
              name: 'Consumo Impressão PC',
              role: 'visual',
              feeds: 'Drives the 100% stacked origin bar and Sintese Executiva',
              why: 'Because printer counters are cumulative per device, I iterated VALUES(Dados_Papeis[Localidade]) with SUMX and used context transition via CALCULATE(MAX - MIN) to isolate each unit delta before summing.',
              code: 'Consumo Impressão PC =\nSUMX(\n    VALUES(Dados_Papeis[Localidade]),\n    CALCULATE(\n        MAX(Dados_Papeis[Contagem de impressões em PC]) - MIN(Dados_Papeis[Contagem de impressões em PC])\n    )\n)'
            },
            {
              name: 'Consumo Cópias',
              role: 'visual',
              feeds: 'Drives the 100% stacked origin bar and Sintese Executiva',
              why: 'I applied the same SUMX(VALUES(...), CALCULATE(MAX - MIN)) pattern on the physical copy meter so cumulative counter readings never mix across units.',
              code: 'Consumo Cópias =\nSUMX(\n    VALUES(Dados_Papeis[Localidade]),\n    CALCULATE(\n        MAX(Dados_Papeis[Contagem de cópias]) - MIN(Dados_Papeis[Contagem de cópias])\n    )\n)'
            },
            {
              name: 'Dias Medidos',
              role: 'visual',
              feeds: 'Displayed inside the monthly raw-versus-normalized audit table',
              why: 'Because all 3 locations share the exact same 396 calendar days, a plain SUM(Diff Dias) would triple the window to 1,188 days. I grouped by unit with SUMMARIZE and took MAXX to preserve actual elapsed days.',
              code: 'Dias Medidos =\nMAXX(\n    SUMMARIZE(\n        Dados_Papeis,\n        Dados_Papeis[Localidade],\n        "TotalDias", SUM(Dados_Papeis[Diff Dias])\n    ),\n    [TotalDias]\n)'
            }
          ]
        },
        {
          folder: '02 - Overview (Sectors & Costs)',
          accent: 'amber',
          items: [
            {
              name: '% Setor Líder',
              role: 'visual',
              feeds: 'Sector concentration KPI card and Sintese Executiva',
              why: 'I compared the top location volume via MAXX(ALLSELECTED(Dados_Papeis[Localidade]), [Total Impressões]) against the visible total so concentration updates cleanly under slicers.',
              code: '% Setor Líder =\nVAR TotalGeral = [Total Impressões]\nVAR MaxSetor =\n    MAXX(\n        ALLSELECTED(Dados_Papeis[Localidade]),\n        [Total Impressões]\n    )\nRETURN\n    DIVIDE(MaxSetor, TotalGeral)'
            },
            {
              name: 'Nome Setor Líder',
              role: 'visual',
              feeds: 'Concentration card subtitle and Sintese Executiva',
              why: 'I paired TOPN(1, ..., DESC) with CONCATENATEX to return the active top unit name and handle potential ties without errors.',
              code: 'Nome Setor Líder =\nVAR SetorTop =\n    TOPN(\n        1,\n        VALUES(Dados_Papeis[Localidade]),\n        [Total Impressões],\n        DESC\n    )\nRETURN\n    CONCATENATEX(SetorTop, Dados_Papeis[Localidade], ", ")'
            },
            {
              name: '% do Total',
              role: 'visual',
              feeds: 'Percentage share label on the sector ranking bar chart',
              why: 'I cleared only the row location filter with ALLSELECTED(Dados_Papeis[Localidade]) to compute each unit share inside the active selection.',
              code: '% do Total =\nDIVIDE(\n    [Total Impressões],\n    CALCULATE([Total Impressões], ALLSELECTED(Dados_Papeis[Localidade]))\n)'
            },
            {
              name: 'Resmas Estimadas Máx',
              role: 'visual',
              feeds: 'Single-sided ream count KPI card',
              why: 'I divided Total Impressões by 500 sheets to express printed pages as single-sided paper reams.',
              code: 'Resmas Estimadas Máx = DIVIDE([Total Impressões], 500)'
            },
            {
              name: 'Custo Papel Máx',
              role: 'visual',
              feeds: 'Paper cost KPI card and monthly audit table column',
              why: 'I multiplied estimated single-sided reams by the R$ 29.90 reference price per 500-sheet ream.',
              code: 'Custo Papel Máx = DIVIDE([Total Impressões], 500) * 29.90'
            },
            {
              name: 'Custo Papel Mín',
              role: 'audit',
              feeds: 'Analytical baseline for full duplex printing savings',
              why: 'Literal displayFolder in _medidas.tmdl: 02 - Visão Geral. I divided Custo Papel Máx by 2 to project the lower-bound spend under 100% duplex printing.',
              code: 'Custo Papel Mín = DIVIDE([Custo Papel Máx], 2)'
            },
            {
              name: '% vs Média 30d',
              role: 'audit',
              feeds: 'Analytical support for monthly variance tracking',
              why: 'Literal displayFolder in _medidas.tmdl: 02 - Visão Geral. I compared Soma de 30D against the overall mean keeping ALLSELECTED(Mes/Ano, AnoMes Ordem) to stay compatible with SortByColumn.',
              code: '% vs Média 30d =\nVAR MediaGeral = CALCULATE([Média Mensal 30d], ALLSELECTED(Dados_Papeis[Mes/Ano], Dados_Papeis[AnoMes Ordem]))\nRETURN\n    DIVIDE([Soma de 30D] - MediaGeral, MediaGeral)'
            }
          ]
        },
        {
          folder: '03 - 30-Day & Per Capita Analysis',
          accent: 'amber',
          items: [
            {
              name: 'Média Mensal 30d',
              role: 'visual',
              feeds: 'Monthly average KPI card and base for Média Per Capita 30d',
              why: 'I applied AVERAGEX over VALUES(Dados_Papeis[Mes/Ano]) to average normalized 30-day cycles with valid meter readings.',
              code: 'Média Mensal 30d =\nAVERAGEX(\n    VALUES(Dados_Papeis[Mes/Ano]),\n    [Soma de 30D]\n)'
            },
            {
              name: 'Média Per Capita 30d',
              role: 'visual',
              feeds: 'Monthly sheets-per-person KPI card and base for Média Per Capita Dia Útil',
              why: 'I gated the division by 32 employees behind SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford" so per-capita figures stay blank when another unit lacks headcount data.',
              code: 'Média Per Capita 30d =\nIF(\n    SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n    DIVIDE([Média Mensal 30d], 32),\n    BLANK()\n)'
            },
            {
              name: 'Média Per Capita Dia Útil',
              role: 'visual',
              feeds: 'Business-day pace KPI card and Insight Faixa 3 Silo',
              why: 'I divided Média Per Capita 30d by 22 business days to translate monthly volume into daily physical workload per employee.',
              code: 'Média Per Capita Dia Útil = DIVIDE([Média Per Capita 30d], 22)'
            },
            {
              name: 'Pico Per Capita 30d',
              role: 'visual',
              feeds: 'Monthly per-capita peak KPI card',
              why: 'I kept the Financeiro Ford SELECTEDVALUE guard and scanned VALUES(Dados_Papeis[Mes/Ano]) with MAXX to isolate the peak normalized month per employee.',
              code: 'Pico Per Capita 30d =\nIF(\n    SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n    MAXX(\n        VALUES(Dados_Papeis[Mes/Ano]),\n        DIVIDE([Soma de 30D], 32)\n    ),\n    BLANK()\n)'
            },
            {
              name: 'Per Capita 30d Mês',
              role: 'visual',
              feeds: 'Monthly per-capita column chart and audit table data bar',
              why: 'I returned BLANK() outside Financeiro Ford to prevent misleading per-capita charts for departments without employee headcounts.',
              code: 'Per Capita 30d Mês =\nIF(\n    SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n    DIVIDE([Soma de 30D], 32),\n    BLANK()\n)'
            }
          ]
        },
        {
          folder: '04 - Dynamic Labels & Narratives',
          accent: 'amber',
          items: [
            {
              name: 'Sintese Executiva',
              role: 'format',
              feeds: 'Executive takeaway banner on the Overview page',
              why: 'I concatenated top unit, share, total pages, and the PC-versus-copy split so the headline updates with every slicer change.',
              code: 'Sintese Executiva =\nVAR SetorLider = [Nome Setor Líder]\nVAR PercLider = FORMAT([% Setor Líder], "0%")\nVAR TotalPags = FORMAT([Total Impressões], "#,0")\nVAR PercPC = FORMAT(DIVIDE([Consumo Impressão PC], [Consumo Impressão PC] + [Consumo Cópias]), "0%")\nVAR PercCopia = FORMAT(DIVIDE([Consumo Cópias], [Consumo Impressão PC] + [Consumo Cópias]), "0%")\nRETURN\n    SetorLider & " concentra " & PercLider & " das " & TotalPags & \n    " páginas — " & PercPC & " são dados do PC impressos em papel e " & PercCopia & " cópias de documentos físicos."'
            },
            {
              name: 'Subtitulo Dias',
              role: 'format',
              feeds: 'Subtitle inside the Total Pages KPI card',
              why: 'I reused the MAXX(SUMMARIZE(...)) pattern to display average pages per day and elapsed days without tripling shared dates across units.',
              code: 'Subtitulo Dias =\nVAR Dias =\n    MAXX(\n        SUMMARIZE(\n            Dados_Papeis,\n            Dados_Papeis[Localidade],\n            "TotalDias", SUM(Dados_Papeis[Diff Dias])\n        ),\n        [TotalDias]\n    )\nVAR MediaDia = DIVIDE([Total Impressões], Dias)\nRETURN\n    "~" & FORMAT(MediaDia, "#,0") & " págs/dia (" & Dias & " dias)"'
            },
            {
              name: 'Subtitulo Resmas Min',
              role: 'format',
              feeds: 'Subtitle inside the Reams KPI card',
              why: 'I divided Total Impressões by 1,000 to display the 50% duplex ream reduction directly inside the KPI card.',
              code: 'Subtitulo Resmas Min =\n"Frente e verso: " & FORMAT(DIVIDE([Total Impressões], 1000), "#,0") & " resmas (-50%)"'
            },
            {
              name: 'Subtitulo Custo Min',
              role: 'format',
              feeds: 'Subtitle inside the Paper Cost KPI card',
              why: 'I computed the duplex cost floor directly at R$ 29.90 per 1,000 double-sided printed pages.',
              code: 'Subtitulo Custo Min =\n"Frente e verso: R$ " & FORMAT(DIVIDE([Total Impressões], 1000) * 29.90, "#,0") & " (-50%)"'
            },
            {
              name: 'Texto do Intervalo',
              role: 'format',
              feeds: 'Tooltip inside monthly trend charts',
              why: 'I exposed Diff Dias inside chart tooltips so readers see the exact raw reading window behind each normalized bar.',
              code: 'Texto do Intervalo = "(Intervalo de " & SUM(Dados_Papeis[Diff Dias]) & " dias)"'
            },
            {
              name: 'Subtitulo Leituras',
              role: 'format',
              feeds: 'Subtitle inside the Monthly Average 30d card',
              why: 'I counted only months with Soma de 30D > 0 to exclude the baseline reading row that has no delta.',
              code: 'Subtitulo Leituras =\nVAR Qtd = COUNTROWS(FILTER(VALUES(Dados_Papeis[Mes/Ano]), [Soma de 30D] > 0))\nRETURN\n    "Base 30 dias · " & Qtd & " leituras"'
            },
            {
              name: 'Subtitulo Per Capita Min',
              role: 'format',
              feeds: 'Subtitle inside the Sheets per Person Month card',
              why: 'I showed the duplex reference for 32 employees or a selection prompt when another department is active.',
              code: 'Subtitulo Per Capita Min =\nIF(\n    SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n    "Frente e verso: " & FORMAT(DIVIDE([Média Per Capita 30d], 2), "#,0") & " folhas · 32 pessoas",\n    "Selecione Financeiro Ford"\n)'
            },
            {
              name: 'Subtitulo Dia Util Min',
              role: 'format',
              feeds: 'Subtitle inside the Business-Day Per Capita card',
              why: 'I displayed the daily duplex equivalent across 22 business days while keeping the Financeiro Ford guard.',
              code: 'Subtitulo Dia Util Min =\nIF(\n    SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n    "Frente e verso: " & FORMAT(DIVIDE([Média Per Capita Dia Útil], 2), "0.0") & " folhas · 22 dias úteis",\n    "Selecione Financeiro Ford"\n)'
            },
            {
              name: 'Subtitulo Pico Min',
              role: 'format',
              feeds: 'Subtitle inside the Peak Per Capita card',
              why: 'I combined descending and ascending TOPN calls over months with Soma de 30D > 0 to contrast peak and trough values in one caption.',
              code: 'Subtitulo Pico Min =\nVAR TabelaComDados = FILTER(VALUES(Dados_Papeis[Mes/Ano]), [Soma de 30D] > 0)\nVAR MesPico =\n    CONCATENATEX(\n        TOPN(1, TabelaComDados, [Soma de 30D], DESC),\n        Dados_Papeis[Mes/Ano], ", "\n    )\nVAR MinValor = MINX(TabelaComDados, DIVIDE([Soma de 30D], 32))\nVAR MesMin =\n    CONCATENATEX(\n        TOPN(1, TabelaComDados, [Soma de 30D], ASC),\n        Dados_Papeis[Mes/Ano], ", "\n    )\nRETURN\n    IF(\n        SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n        "Pico em " & MesPico & " | Mín: " & FORMAT(MinValor, "#,0") & " (" & MesMin & ")",\n        "Selecione Financeiro Ford (32 colab.)"\n    )'
            },
            {
              name: 'Insight Faixa 1 Pico',
              role: 'format',
              feeds: 'First callout card in the Investigation Points panel',
              why: 'I switched units automatically between sheets per person in Financeiro Ford and total pages elsewhere, reporting deviation versus average.',
              code: 'Insight Faixa 1 Pico =\nVAR EhFin = SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford"\nVAR Tabela = FILTER(VALUES(Dados_Papeis[Mes/Ano]), [Soma de 30D] > 0)\nVAR MesPico = CONCATENATEX(TOPN(1, Tabela, [Soma de 30D], DESC), Dados_Papeis[Mes/Ano], ", ")\nVAR MaxVal = MAXX(Tabela, [Soma de 30D])\nVAR DifPerc = DIVIDE(MaxVal - [Média Mensal 30d], [Média Mensal 30d])\nVAR ValorTexto = IF(EhFin, FORMAT(DIVIDE(MaxVal, 32), "#,0") & " folhas por pessoa", FORMAT(MaxVal, "#,0") & " páginas")\nRETURN\n    "Pico em " & MesPico & ": " & ValorTexto & ", " & FORMAT(DifPerc, "+0%;-0%;0%") & " acima da média"'
            },
            {
              name: 'Insight Faixa 2 Queda',
              role: 'format',
              feeds: 'Second callout card in the Investigation Points panel',
              why: 'I isolated the lowest active cycle with Soma de 30D > 0 to report how far it fell below the normalized monthly average.',
              code: 'Insight Faixa 2 Queda =\nVAR EhFin = SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford"\nVAR Tabela = FILTER(VALUES(Dados_Papeis[Mes/Ano]), [Soma de 30D] > 0)\nVAR MesMin = CONCATENATEX(TOPN(1, Tabela, [Soma de 30D], ASC), Dados_Papeis[Mes/Ano], ", ")\nVAR MinVal = MINX(Tabela, [Soma de 30D])\nVAR DifPerc = DIVIDE(MinVal - [Média Mensal 30d], [Média Mensal 30d])\nVAR ValorTexto = IF(EhFin, FORMAT(DIVIDE(MinVal, 32), "#,0") & " folhas por pessoa", FORMAT(MinVal, "#,0") & " páginas")\nRETURN\n    "Menor uso em " & MesMin & ": " & ValorTexto & ", " & FORMAT(DifPerc, "+0%;-0%;0%") & " abaixo da média"'
            },
            {
              name: 'Insight Faixa 3 Silo',
              role: 'format',
              feeds: 'Third callout card in the Investigation Points panel',
              why: 'I translated monthly throughput into business-day volume to highlight circulating physical paper inside the department.',
              code: 'Insight Faixa 3 Silo =\nVAR EhFin = SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford"\nVAR ValorTexto = IF(EhFin, "~" & FORMAT([Média Per Capita Dia Útil], "0.0") & " folhas por pessoa", "~" & FORMAT(DIVIDE([Média Mensal 30d], 22), "#,0") & " páginas por dia útil")\nRETURN\n    "Ritmo diário de " & ValorTexto & " — alto volume físico circulando"'
            }
          ]
        },
        {
          folder: '05 - Conditional Formatting',
          accent: 'amber',
          items: [
            {
              name: 'Cor Per Capita',
              role: 'format',
              feeds: 'Dynamic bar color on the Monthly Per Capita Consumption chart',
              why: 'I scanned the visible window using ALLSELECTED(Dados_Papeis[Mes/Ano], Dados_Papeis[AnoMes Ordem]) filtered to Soma de 30D > 0 — including AnoMes Ordem for SortByColumn safety — and compared the active month against MAXX and MINX inside SWITCH.',
              code: 'Cor Per Capita =\nVAR Atual = [Per Capita 30d Mês]\nVAR TabelaComDados = \n    FILTER(\n        ALLSELECTED(Dados_Papeis[Mes/Ano], Dados_Papeis[AnoMes Ordem]),\n        [Soma de 30D] > 0\n    )\nVAR MaxMes = MAXX(TabelaComDados, DIVIDE([Soma de 30D], 32))\nVAR MinMes = MINX(TabelaComDados, DIVIDE([Soma de 30D], 32))\nRETURN\n    SWITCH(\n        TRUE(),\n        Atual = MaxMes, "#D64045",\n        Atual = MinMes, "#0D9488",\n        "#0B2545"\n    )'
            }
          ]
        }
      ],
      footerContactTitle: "Let's talk about data and BI",
      copyEmailBtn: 'Copy Email',
      emailCopiedBtn: 'Email copied',
      contactLinkedinBtn: 'Message on LinkedIn',
      footerText: 'Disbrava Paper Consumption • Documentation extracted from the versioned TMDL model on GitHub Pages',
      tables: [
        {
          name: 'Dados_Papeis',
          isFact: true,
          type: 'Main Fact',
          keys: 'Embedded M Table.FromRows load with 39 rows across 3 sectors; DAX calculated columns: 30D, Data relátorio (Ano), Mes/Ano sorted by AnoMes Ordem; Data relátorio links to LocalDateTable'
        },
        {
          name: 'LocalDateTable_e758c7e7-7cb1-4723-a4bd-42646a96f2ac',
          isFact: false,
          type: 'Auto Date Dimension',
          keys: "Single active 1:* join: Date links to Dados_Papeis.'Data relátorio' in relationships.tmdl (Auto Time Intelligence kept for this single-table model)"
        },
        {
          name: '_medidas',
          isFact: false,
          type: 'Measures Table',
          keys: 'Measures-only table holding all 30 DAX measures across 6 literal displayFolders shown in 5 accordions'
        }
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
