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
      introPrefix: 'Neste documento mostro como estruturei os registros de contadores versionados em',
      introSuffix:
        'em um modelo semântico enxuto com normalização para base de 30 dias e 30 medidas DAX para diagnosticar processos manuais e custos evitáveis sem depender de planilhas isoladas.',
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
            'O Financeiro Ford concentra 66% das 191.695 páginas, com gasto estimado entre R$ 5.732 no uso frente e verso e R$ 11.463 só frente. Como 99% do volume nasce de impressões de PC contra apenas 1% de cópias físicas, o desperdício vem de retrabalho digital.',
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
      factsDesc: 'Organizadas em 5 pastas em _medidas.tmdl',
      pagesLabel: 'Páginas do Relatório',
      pagesCount: '2',
      pagesDesc: 'Visão Geral e Análise Per Capita',
      rawLabel: 'Escopo da Base',
      rawCount: '396 dias',
      rawDesc: '3 setores e 12 ciclos de medição',
      structureHeading: 'Estrutura Tabular: Dados_Papeis, Hierarquia Temporal e _medidas',
      colTable: 'Tabela',
      colType: 'Papel no Modelo',
      colKeys: 'Chaves de Relacionamento em relationships.tmdl',
      daxHeadingPrefix: 'Catálogo Completo das 30 Medidas DAX em',
      daxSectionIntro:
        'Organizei todas as 30 medidas do modelo em 5 grupos temáticos para separar volume básico, visão de setores e custos, normalização per capita, narrativas dinâmicas e formatação condicional.',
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
              why: 'Soma o consumo líquido de páginas entre leituras consecutivas em cada setor.',
              code: 'Total Impressões = SUM(Dados_Papeis[Gasto de folhas mensais em relação ao mês anterior])'
            },
            {
              name: 'Soma de 30D',
              role: 'visual',
              feeds: 'Alimenta Média Mensal 30d, Per Capita 30d Mês, Pico Per Capita 30d e % vs Média 30d',
              why: 'Agrega o volume padronizado para ciclos equivalentes de 30 dias usando a coluna calculada 30D.',
              code: "Soma de 30D = SUM('Dados_Papeis'[30D])"
            },
            {
              name: 'Consumo Impressão PC',
              role: 'visual',
              feeds: 'Compõe o gráfico 100% empilhado e Sintese Executiva',
              why: 'Calcula o total impresso a partir de computadores pela diferença entre a leitura máxima e mínima do contador em cada setor.',
              code: 'Consumo Impressão PC =\nSUMX(\n    VALUES(Dados_Papeis[Localidade]),\n    CALCULATE(\n        MAX(Dados_Papeis[Contagem de impressões em PC]) - MIN(Dados_Papeis[Contagem de impressões em PC])\n    )\n)'
            },
            {
              name: 'Consumo Cópias',
              role: 'visual',
              feeds: 'Compõe o gráfico 100% empilhado e Sintese Executiva',
              why: 'Isola o total de cópias físicas pela variação acumulada do contador de xerox em cada localidade.',
              code: 'Consumo Cópias =\nSUMX(\n    VALUES(Dados_Papeis[Localidade]),\n    CALCULATE(\n        MAX(Dados_Papeis[Contagem de cópias]) - MIN(Dados_Papeis[Contagem de cópias])\n    )\n)'
            },
            {
              name: 'Dias Medidos',
              role: 'visual',
              feeds: 'Exibida na tabela de auditoria mensal bruto versus 30 dias',
              why: 'Obtém o total de dias corridos do recorte evitando somar os mesmos dias em duplicidade entre as três localidades.',
              code: 'Dias Medidos =\nMAXX(\n    SUMMARIZE(\n        Dados_Papeis,\n        Dados_Papeis[Localidade],\n        "TotalDias", SUM(Dados_Papeis[Diff Dias])\n    ),\n    [TotalDias]\n)'
            }
          ]
        },
        {
          folder: '02 - Visão Geral — Setores e Custos',
          accent: 'amber',
          items: [
            {
              name: '% Setor Líder',
              role: 'visual',
              feeds: 'Cartão de concentração do setor e Sintese Executiva',
              why: 'Identifica a participação percentual da localidade com maior volume sobre o total selecionado.',
              code: '% Setor Líder =\nVAR TotalGeral = [Total Impressões]\nVAR MaxSetor =\n    MAXX(\n        ALLSELECTED(Dados_Papeis[Localidade]),\n        [Total Impressões]\n    )\nRETURN\n    DIVIDE(MaxSetor, TotalGeral)'
            },
            {
              name: 'Nome Setor Líder',
              role: 'visual',
              feeds: 'Subtítulo do cartão de concentração e Sintese Executiva',
              why: 'Retorna dinamicamente o nome do setor com maior volume de impressões no contexto filtrado.',
              code: 'Nome Setor Líder =\nVAR SetorTop =\n    TOPN(\n        1,\n        VALUES(Dados_Papeis[Localidade]),\n        [Total Impressões],\n        DESC\n    )\nRETURN\n    CONCATENATEX(SetorTop, Dados_Papeis[Localidade], ", ")'
            },
            {
              name: '% do Total',
              role: 'visual',
              feeds: 'Rótulo de participação no gráfico de barras por localidade',
              why: 'Divide as impressões de cada setor pelo total consolidado das localidades em exibição.',
              code: '% do Total =\nDIVIDE(\n    [Total Impressões],\n    CALCULATE([Total Impressões], ALLSELECTED(Dados_Papeis[Localidade]))\n)'
            },
            {
              name: 'Resmas Estimadas Máx',
              role: 'visual',
              feeds: 'Cartão de resmas no cenário só frente',
              why: 'Converte o total de páginas em resmas considerando o padrão de 500 folhas por pacote.',
              code: 'Resmas Estimadas Máx = DIVIDE([Total Impressões], 500)'
            },
            {
              name: 'Custo Papel Máx',
              role: 'visual',
              feeds: 'Cartão de custo financeiro e coluna da tabela de auditoria',
              why: 'Multiplica as resmas estimadas pelo custo unitário de referência de R$ 29,90.',
              code: 'Custo Papel Máx = DIVIDE([Total Impressões], 500) * 29.90'
            },
            {
              name: 'Custo Papel Mín',
              role: 'audit',
              feeds: 'Referência analítica para cenário ideal frente e verso',
              why: 'Estima o piso mínimo de gasto financeiro assumindo impressão frente e verso em 100% das páginas.',
              code: 'Custo Papel Mín = DIVIDE([Custo Papel Máx], 2)'
            },
            {
              name: '% vs Média 30d',
              role: 'audit',
              feeds: 'Apoio analítico para variações percentuais mensais',
              why: 'Compara o consumo normalizado de cada mês contra a média geral dos ciclos de 30 dias.',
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
              why: 'Calcula a média mensal do consumo normalizado considerando apenas os meses com leitura registrada.',
              code: 'Média Mensal 30d =\nAVERAGEX(\n    VALUES(Dados_Papeis[Mes/Ano]),\n    [Soma de 30D]\n)'
            },
            {
              name: 'Média Per Capita 30d',
              role: 'visual',
              feeds: 'Cartão de folhas por pessoa ao mês e base para Média Per Capita Dia Útil',
              why: 'Divide a média mensal normalizada pelos 32 colaboradores quando o Financeiro Ford está selecionado.',
              code: 'Média Per Capita 30d =\nIF(\n    SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n    DIVIDE([Média Mensal 30d], 32),\n    BLANK()\n)'
            },
            {
              name: 'Média Per Capita Dia Útil',
              role: 'visual',
              feeds: 'Cartão de ritmo diário e Insight Faixa 3 Silo',
              why: 'Distribui a média mensal per capita por 22 dias úteis para evidenciar a carga diária por pessoa.',
              code: 'Média Per Capita Dia Útil = DIVIDE([Média Per Capita 30d], 22)'
            },
            {
              name: 'Pico Per Capita 30d',
              role: 'visual',
              feeds: 'Cartão de pico mensal per capita',
              why: 'Localiza o mês de maior intensidade por colaborador no Financeiro Ford na base padronizada de 30 dias.',
              code: 'Pico Per Capita 30d =\nIF(\n    SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n    MAXX(\n        VALUES(Dados_Papeis[Mes/Ano]),\n        DIVIDE([Soma de 30D], 32)\n    ),\n    BLANK()\n)'
            },
            {
              name: 'Per Capita 30d Mês',
              role: 'visual',
              feeds: 'Eixo do gráfico mensal per capita e barras da tabela de auditoria',
              why: 'Calcula mês a mês o total estimado de páginas por colaborador no Financeiro Ford em base de 30 dias.',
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
              why: 'Resume automaticamente a concentração do setor líder e a divisão entre impressões de PC e cópias.',
              code: 'Sintese Executiva =\nVAR SetorLider = [Nome Setor Líder]\nVAR PercLider = FORMAT([% Setor Líder], "0%")\nVAR TotalPags = FORMAT([Total Impressões], "#,0")\nVAR PercPC = FORMAT(DIVIDE([Consumo Impressão PC], [Consumo Impressão PC] + [Consumo Cópias]), "0%")\nVAR PercCopia = FORMAT(DIVIDE([Consumo Cópias], [Consumo Impressão PC] + [Consumo Cópias]), "0%")\nRETURN\n    SetorLider & " concentra " & PercLider & " das " & TotalPags & \n    " páginas — " & PercPC & " são dados do PC impressos em papel e " & PercCopia & " cópias de documentos físicos."'
            },
            {
              name: 'Subtitulo Dias',
              role: 'format',
              feeds: 'Subtítulo do cartão Páginas Totais',
              why: 'Mostra a média diária estimada e a quantidade de dias corridos sem duplicar a contagem entre setores.',
              code: 'Subtitulo Dias =\nVAR Dias =\n    MAXX(\n        SUMMARIZE(\n            Dados_Papeis,\n            Dados_Papeis[Localidade],\n            "TotalDias", SUM(Dados_Papeis[Diff Dias])\n        ),\n        [TotalDias]\n    )\nVAR MediaDia = DIVIDE([Total Impressões], Dias)\nRETURN\n    "~" & FORMAT(MediaDia, "#,0") & " págs/dia (" & Dias & " dias)"'
            },
            {
              name: 'Subtitulo Resmas Min',
              role: 'format',
              feeds: 'Subtítulo do cartão Resmas',
              why: 'Exibe o potencial de economia de 50% em resmas caso todo o volume fosse impresso em frente e verso.',
              code: 'Subtitulo Resmas Min =\n"Frente e verso: " & FORMAT(DIVIDE([Total Impressões], 1000), "#,0") & " resmas (-50%)"'
            },
            {
              name: 'Subtitulo Custo Min',
              role: 'format',
              feeds: 'Subtítulo do cartão Custo Papel',
              why: 'Calcula o piso mínimo de custo financeiro com papel no cenário frente e verso.',
              code: 'Subtitulo Custo Min =\n"Frente e verso: R$ " & FORMAT(DIVIDE([Total Impressões], 1000) * 29.90, "#,0") & " (-50%)"'
            },
            {
              name: 'Texto do Intervalo',
              role: 'format',
              feeds: 'Tooltip dos gráficos mensais de evolução',
              why: 'Informa exatamente quantos dias corridos separaram duas leituras consecutivas do contador.',
              code: 'Texto do Intervalo = "(Intervalo de " & SUM(Dados_Papeis[Diff Dias]) & " dias)"'
            },
            {
              name: 'Subtitulo Leituras',
              role: 'format',
              feeds: 'Subtítulo do cartão Média Mensal 30d',
              why: 'Conta quantos ciclos válidos de leitura compõem a média normalizada na página Análise Per Capita.',
              code: 'Subtitulo Leituras =\nVAR Qtd = COUNTROWS(FILTER(VALUES(Dados_Papeis[Mes/Ano]), [Soma de 30D] > 0))\nRETURN\n    "Base 30 dias · " & Qtd & " leituras"'
            },
            {
              name: 'Subtitulo Per Capita Min',
              role: 'format',
              feeds: 'Subtítulo do cartão Folhas por Pessoa ao Mês',
              why: 'Apresenta a referência frente e verso para os 32 colaboradores ou orienta selecionar o Financeiro Ford.',
              code: 'Subtitulo Per Capita Min =\nIF(\n    SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n    "Frente e verso: " & FORMAT(DIVIDE([Média Per Capita 30d], 2), "#,0") & " folhas · 32 pessoas",\n    "Selecione Financeiro Ford"\n)'
            },
            {
              name: 'Subtitulo Dia Util Min',
              role: 'format',
              feeds: 'Subtítulo do cartão Folhas por Pessoa por Dia Útil',
              why: 'Exibe a carga diária em frente e verso considerando 22 dias úteis mensais.',
              code: 'Subtitulo Dia Util Min =\nIF(\n    SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n    "Frente e verso: " & FORMAT(DIVIDE([Média Per Capita Dia Útil], 2), "0.0") & " folhas · 22 dias úteis",\n    "Selecione Financeiro Ford"\n)'
            },
            {
              name: 'Subtitulo Pico Min',
              role: 'format',
              feeds: 'Subtítulo do cartão Pico Per Capita',
              why: 'Contrasta o mês de pico com o mês de menor consumo per capita na mesma chamada visual.',
              code: 'Subtitulo Pico Min =\nVAR TabelaComDados = FILTER(VALUES(Dados_Papeis[Mes/Ano]), [Soma de 30D] > 0)\nVAR MesPico =\n    CONCATENATEX(\n        TOPN(1, TabelaComDados, [Soma de 30D], DESC),\n        Dados_Papeis[Mes/Ano], ", "\n    )\nVAR MinValor = MINX(TabelaComDados, DIVIDE([Soma de 30D], 32))\nVAR MesMin =\n    CONCATENATEX(\n        TOPN(1, TabelaComDados, [Soma de 30D], ASC),\n        Dados_Papeis[Mes/Ano], ", "\n    )\nRETURN\n    IF(\n        SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n        "Pico em " & MesPico & " | Mín: " & FORMAT(MinValor, "#,0") & " (" & MesMin & ")",\n        "Selecione Financeiro Ford (32 colab.)"\n    )'
            },
            {
              name: 'Insight Faixa 1 Pico',
              role: 'format',
              feeds: 'Primeiro cartão do bloco Pontos de Investigação',
              why: 'Destaca o mês de maior consumo e o percentual acima da média para orientar investigação operacional.',
              code: 'Insight Faixa 1 Pico =\nVAR EhFin = SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford"\nVAR Tabela = FILTER(VALUES(Dados_Papeis[Mes/Ano]), [Soma de 30D] > 0)\nVAR MesPico = CONCATENATEX(TOPN(1, Tabela, [Soma de 30D], DESC), Dados_Papeis[Mes/Ano], ", ")\nVAR MaxVal = MAXX(Tabela, [Soma de 30D])\nVAR DifPerc = DIVIDE(MaxVal - [Média Mensal 30d], [Média Mensal 30d])\nVAR ValorTexto = IF(EhFin, FORMAT(DIVIDE(MaxVal, 32), "#,0") & " folhas por pessoa", FORMAT(MaxVal, "#,0") & " páginas")\nRETURN\n    "Pico em " & MesPico & ": " & ValorTexto & ", " & FORMAT(DifPerc, "+0%;-0%;0%") & " acima da média"'
            },
            {
              name: 'Insight Faixa 2 Queda',
              role: 'format',
              feeds: 'Segundo cartão do bloco Pontos de Investigação',
              why: 'Aponta o período de menor uso e quanto ele ficou abaixo da média mensal normalizada.',
              code: 'Insight Faixa 2 Queda =\nVAR EhFin = SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford"\nVAR Tabela = FILTER(VALUES(Dados_Papeis[Mes/Ano]), [Soma de 30D] > 0)\nVAR MesMin = CONCATENATEX(TOPN(1, Tabela, [Soma de 30D], ASC), Dados_Papeis[Mes/Ano], ", ")\nVAR MinVal = MINX(Tabela, [Soma de 30D])\nVAR DifPerc = DIVIDE(MinVal - [Média Mensal 30d], [Média Mensal 30d])\nVAR ValorTexto = IF(EhFin, FORMAT(DIVIDE(MinVal, 32), "#,0") & " folhas por pessoa", FORMAT(MinVal, "#,0") & " páginas")\nRETURN\n    "Menor uso em " & MesMin & ": " & ValorTexto & ", " & FORMAT(DifPerc, "+0%;-0%;0%") & " abaixo da média"'
            },
            {
              name: 'Insight Faixa 3 Silo',
              role: 'format',
              feeds: 'Terceiro cartão do bloco Pontos de Investigação',
              why: 'Traduz a média por dia útil em um alerta sobre volume físico circulando na equipe.',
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
              why: 'Destaca automaticamente o mês de pico em vermelho, o menor consumo em verde petróleo e os demais em azul escuro.',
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
          keys: '39 leituras em 3 setores; colunas calculadas 30D, Mes/Ano e AnoMes Ordem; Data relátorio liga com LocalDateTable'
        },
        {
          name: 'LocalDateTable',
          isFact: false,
          type: 'Dimensão temporal automática',
          keys: "Date liga com Dados_Papeis.'Data relátorio' em relationships.tmdl"
        },
        {
          name: '_medidas',
          isFact: false,
          type: 'Tabela de medidas',
          keys: 'Tabela exclusiva de métricas sem colunas de dados, reunindo as 30 medidas DAX em 5 pastas'
        }
      ]
    },
    en: {
      brandTitle: 'Habini86',
      brandSubtitle: 'BI Portfolio',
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
      introPrefix: 'Here I document how I structured printer counter readings stored in',
      introSuffix:
        'into a lean semantic model with 30-day interval normalization and 30 DAX measures to diagnose manual processes and avoidable paper costs without relying on isolated spreadsheets.',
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
            'Financeiro Ford accounts for 66% of all 191,695 pages, with estimated paper spend between R$ 5,732 under duplex printing and R$ 11,463 single-sided. Because 99% come from digital PC prints versus 1% physical copies, the waste stems from internal digital rework.',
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
      factsDesc: 'Organized across 5 folders in _medidas.tmdl',
      pagesLabel: 'Report Pages',
      pagesCount: '2',
      pagesDesc: 'Overview and Per Capita Analysis',
      rawLabel: 'Dataset Scope',
      rawCount: '396 days',
      rawDesc: '3 sectors across 12 reading cycles',
      structureHeading: 'Tabular Structure: Dados_Papeis, Time Hierarchy, and _medidas',
      colTable: 'Table',
      colType: 'Model Role',
      colKeys: 'Join Keys in relationships.tmdl',
      daxHeadingPrefix: 'Full Catalog of 30 DAX Measures in',
      daxSectionIntro:
        'I organized all 30 model measures into 5 thematic groups separating baseline volume, sector concentration and cost modeling, 30-day per-capita metrics, dynamic narratives, and conditional formatting.',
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
              why: 'Sums net page consumption across consecutive counter readings in each sector.',
              code: 'Total Impressões = SUM(Dados_Papeis[Gasto de folhas mensais em relação ao mês anterior])'
            },
            {
              name: 'Soma de 30D',
              role: 'visual',
              feeds: 'Feeds Média Mensal 30d, Per Capita 30d Mês, Pico Per Capita 30d, and % vs Média 30d',
              why: 'Aggregates standardized 30-day equivalent page volume from the 30D calculated column.',
              code: "Soma de 30D = SUM('Dados_Papeis'[30D])"
            },
            {
              name: 'Consumo Impressão PC',
              role: 'visual',
              feeds: 'Drives the 100% stacked origin bar and Sintese Executiva',
              why: 'Computes PC-originated pages from the difference between maximum and minimum meter readings per sector.',
              code: 'Consumo Impressão PC =\nSUMX(\n    VALUES(Dados_Papeis[Localidade]),\n    CALCULATE(\n        MAX(Dados_Papeis[Contagem de impressões em PC]) - MIN(Dados_Papeis[Contagem de impressões em PC])\n    )\n)'
            },
            {
              name: 'Consumo Cópias',
              role: 'visual',
              feeds: 'Drives the 100% stacked origin bar and Sintese Executiva',
              why: 'Isolates physical photocopies from the cumulative delta on each printer copy meter.',
              code: 'Consumo Cópias =\nSUMX(\n    VALUES(Dados_Papeis[Localidade]),\n    CALCULATE(\n        MAX(Dados_Papeis[Contagem de cópias]) - MIN(Dados_Papeis[Contagem de cópias])\n    )\n)'
            },
            {
              name: 'Dias Medidos',
              role: 'visual',
              feeds: 'Displayed inside the monthly raw-versus-normalized audit table',
              why: 'Returns elapsed calendar days across the selection without double-counting shared intervals across the three units.',
              code: 'Dias Medidos =\nMAXX(\n    SUMMARIZE(\n        Dados_Papeis,\n        Dados_Papeis[Localidade],\n        "TotalDias", SUM(Dados_Papeis[Diff Dias])\n    ),\n    [TotalDias]\n)'
            }
          ]
        },
        {
          folder: '02 - Overview — Sectors & Costs',
          accent: 'amber',
          items: [
            {
              name: '% Setor Líder',
              role: 'visual',
              feeds: 'Sector concentration KPI card and Sintese Executiva',
              why: 'Calculates the percentage share held by the highest-volume unit within the active selection.',
              code: '% Setor Líder =\nVAR TotalGeral = [Total Impressões]\nVAR MaxSetor =\n    MAXX(\n        ALLSELECTED(Dados_Papeis[Localidade]),\n        [Total Impressões]\n    )\nRETURN\n    DIVIDE(MaxSetor, TotalGeral)'
            },
            {
              name: 'Nome Setor Líder',
              role: 'visual',
              feeds: 'Concentration card subtitle and Sintese Executiva',
              why: 'Returns the name of the top-consuming unit inside the current filter context.',
              code: 'Nome Setor Líder =\nVAR SetorTop =\n    TOPN(\n        1,\n        VALUES(Dados_Papeis[Localidade]),\n        [Total Impressões],\n        DESC\n    )\nRETURN\n    CONCATENATEX(SetorTop, Dados_Papeis[Localidade], ", ")'
            },
            {
              name: '% do Total',
              role: 'visual',
              feeds: 'Percentage share label on the sector ranking bar chart',
              why: 'Divides each unit page total by the combined total across visible locations.',
              code: '% do Total =\nDIVIDE(\n    [Total Impressões],\n    CALCULATE([Total Impressões], ALLSELECTED(Dados_Papeis[Localidade]))\n)'
            },
            {
              name: 'Resmas Estimadas Máx',
              role: 'visual',
              feeds: 'Single-sided ream count KPI card',
              why: 'Converts printed pages into paper reams assuming 500 sheets per ream.',
              code: 'Resmas Estimadas Máx = DIVIDE([Total Impressões], 500)'
            },
            {
              name: 'Custo Papel Máx',
              role: 'visual',
              feeds: 'Paper cost KPI card and monthly audit table column',
              why: 'Multiplies estimated single-sided reams by the R$ 29.90 reference price per ream.',
              code: 'Custo Papel Máx = DIVIDE([Total Impressões], 500) * 29.90'
            },
            {
              name: 'Custo Papel Mín',
              role: 'audit',
              feeds: 'Analytical baseline for full duplex printing savings',
              why: 'Estimates minimum paper expenditure assuming 100% double-sided printing across all pages.',
              code: 'Custo Papel Mín = DIVIDE([Custo Papel Máx], 2)'
            },
            {
              name: '% vs Média 30d',
              role: 'audit',
              feeds: 'Analytical support for monthly variance tracking',
              why: 'Compares each normalized monthly reading against the overall 30-day average.',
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
              why: 'Averages normalized 30-day page volume across months with valid meter readings.',
              code: 'Média Mensal 30d =\nAVERAGEX(\n    VALUES(Dados_Papeis[Mes/Ano]),\n    [Soma de 30D]\n)'
            },
            {
              name: 'Média Per Capita 30d',
              role: 'visual',
              feeds: 'Monthly sheets-per-person KPI card and base for Média Per Capita Dia Útil',
              why: 'Divides the normalized monthly average across the 32 employees when Financeiro Ford is selected.',
              code: 'Média Per Capita 30d =\nIF(\n    SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n    DIVIDE([Média Mensal 30d], 32),\n    BLANK()\n)'
            },
            {
              name: 'Média Per Capita Dia Útil',
              role: 'visual',
              feeds: 'Business-day pace KPI card and Insight Faixa 3 Silo',
              why: 'Splits monthly per-capita volume across 22 business days to expose daily physical load per employee.',
              code: 'Média Per Capita Dia Útil = DIVIDE([Média Per Capita 30d], 22)'
            },
            {
              name: 'Pico Per Capita 30d',
              role: 'visual',
              feeds: 'Monthly per-capita peak KPI card',
              why: 'Finds the highest normalized per-employee month in Financeiro Ford.',
              code: 'Pico Per Capita 30d =\nIF(\n    SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n    MAXX(\n        VALUES(Dados_Papeis[Mes/Ano]),\n        DIVIDE([Soma de 30D], 32)\n    ),\n    BLANK()\n)'
            },
            {
              name: 'Per Capita 30d Mês',
              role: 'visual',
              feeds: 'Monthly per-capita column chart and audit table data bar',
              why: 'Calculates monthly normalized sheets per employee in Financeiro Ford across every reading cycle.',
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
              why: 'Builds a dynamic summary combining top unit concentration with the PC-versus-copy origin split.',
              code: 'Sintese Executiva =\nVAR SetorLider = [Nome Setor Líder]\nVAR PercLider = FORMAT([% Setor Líder], "0%")\nVAR TotalPags = FORMAT([Total Impressões], "#,0")\nVAR PercPC = FORMAT(DIVIDE([Consumo Impressão PC], [Consumo Impressão PC] + [Consumo Cópias]), "0%")\nVAR PercCopia = FORMAT(DIVIDE([Consumo Cópias], [Consumo Impressão PC] + [Consumo Cópias]), "0%")\nRETURN\n    SetorLider & " concentra " & PercLider & " das " & TotalPags & \n    " páginas — " & PercPC & " são dados do PC impressos em papel e " & PercCopia & " cópias de documentos físicos."'
            },
            {
              name: 'Subtitulo Dias',
              role: 'format',
              feeds: 'Subtitle inside the Total Pages KPI card',
              why: 'Displays average pages per day and distinct elapsed days across the active period.',
              code: 'Subtitulo Dias =\nVAR Dias =\n    MAXX(\n        SUMMARIZE(\n            Dados_Papeis,\n            Dados_Papeis[Localidade],\n            "TotalDias", SUM(Dados_Papeis[Diff Dias])\n        ),\n        [TotalDias]\n    )\nVAR MediaDia = DIVIDE([Total Impressões], Dias)\nRETURN\n    "~" & FORMAT(MediaDia, "#,0") & " págs/dia (" & Dias & " dias)"'
            },
            {
              name: 'Subtitulo Resmas Min',
              role: 'format',
              feeds: 'Subtitle inside the Reams KPI card',
              why: 'Shows the 50% ream reduction achievable through double-sided printing.',
              code: 'Subtitulo Resmas Min =\n"Frente e verso: " & FORMAT(DIVIDE([Total Impressões], 1000), "#,0") & " resmas (-50%)"'
            },
            {
              name: 'Subtitulo Custo Min',
              role: 'format',
              feeds: 'Subtitle inside the Paper Cost KPI card',
              why: 'Calculates the lower-bound paper cost achievable with duplex printing.',
              code: 'Subtitulo Custo Min =\n"Frente e verso: R$ " & FORMAT(DIVIDE([Total Impressões], 1000) * 29.90, "#,0") & " (-50%)"'
            },
            {
              name: 'Texto do Intervalo',
              role: 'format',
              feeds: 'Tooltip inside monthly trend charts',
              why: 'Displays the exact number of calendar days between consecutive counter readings.',
              code: 'Texto do Intervalo = "(Intervalo de " & SUM(Dados_Papeis[Diff Dias]) & " dias)"'
            },
            {
              name: 'Subtitulo Leituras',
              role: 'format',
              feeds: 'Subtitle inside the Monthly Average 30d card',
              why: 'Counts valid reading cycles feeding the normalized monthly average.',
              code: 'Subtitulo Leituras =\nVAR Qtd = COUNTROWS(FILTER(VALUES(Dados_Papeis[Mes/Ano]), [Soma de 30D] > 0))\nRETURN\n    "Base 30 dias · " & Qtd & " leituras"'
            },
            {
              name: 'Subtitulo Per Capita Min',
              role: 'format',
              feeds: 'Subtitle inside the Sheets per Person Month card',
              why: 'Displays the duplex benchmark for 32 employees or prompts selecting Financeiro Ford.',
              code: 'Subtitulo Per Capita Min =\nIF(\n    SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n    "Frente e verso: " & FORMAT(DIVIDE([Média Per Capita 30d], 2), "#,0") & " folhas · 32 pessoas",\n    "Selecione Financeiro Ford"\n)'
            },
            {
              name: 'Subtitulo Dia Util Min',
              role: 'format',
              feeds: 'Subtitle inside the Business-Day Per Capita card',
              why: 'Shows the daily duplex sheet equivalent across 22 business days.',
              code: 'Subtitulo Dia Util Min =\nIF(\n    SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n    "Frente e verso: " & FORMAT(DIVIDE([Média Per Capita Dia Útil], 2), "0.0") & " folhas · 22 dias úteis",\n    "Selecione Financeiro Ford"\n)'
            },
            {
              name: 'Subtitulo Pico Min',
              role: 'format',
              feeds: 'Subtitle inside the Peak Per Capita card',
              why: 'Contrasts the peak month against the lowest consumption month in a single caption.',
              code: 'Subtitulo Pico Min =\nVAR TabelaComDados = FILTER(VALUES(Dados_Papeis[Mes/Ano]), [Soma de 30D] > 0)\nVAR MesPico =\n    CONCATENATEX(\n        TOPN(1, TabelaComDados, [Soma de 30D], DESC),\n        Dados_Papeis[Mes/Ano], ", "\n    )\nVAR MinValor = MINX(TabelaComDados, DIVIDE([Soma de 30D], 32))\nVAR MesMin =\n    CONCATENATEX(\n        TOPN(1, TabelaComDados, [Soma de 30D], ASC),\n        Dados_Papeis[Mes/Ano], ", "\n    )\nRETURN\n    IF(\n        SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",\n        "Pico em " & MesPico & " | Mín: " & FORMAT(MinValor, "#,0") & " (" & MesMin & ")",\n        "Selecione Financeiro Ford (32 colab.)"\n    )'
            },
            {
              name: 'Insight Faixa 1 Pico',
              role: 'format',
              feeds: 'First callout card in the Investigation Points panel',
              why: 'Highlights the peak consumption month and its percentage deviation above the mean.',
              code: 'Insight Faixa 1 Pico =\nVAR EhFin = SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford"\nVAR Tabela = FILTER(VALUES(Dados_Papeis[Mes/Ano]), [Soma de 30D] > 0)\nVAR MesPico = CONCATENATEX(TOPN(1, Tabela, [Soma de 30D], DESC), Dados_Papeis[Mes/Ano], ", ")\nVAR MaxVal = MAXX(Tabela, [Soma de 30D])\nVAR DifPerc = DIVIDE(MaxVal - [Média Mensal 30d], [Média Mensal 30d])\nVAR ValorTexto = IF(EhFin, FORMAT(DIVIDE(MaxVal, 32), "#,0") & " folhas por pessoa", FORMAT(MaxVal, "#,0") & " páginas")\nRETURN\n    "Pico em " & MesPico & ": " & ValorTexto & ", " & FORMAT(DifPerc, "+0%;-0%;0%") & " acima da média"'
            },
            {
              name: 'Insight Faixa 2 Queda',
              role: 'format',
              feeds: 'Second callout card in the Investigation Points panel',
              why: 'Pinpoints the lowest consumption period and how far it dropped below the normalized average.',
              code: 'Insight Faixa 2 Queda =\nVAR EhFin = SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford"\nVAR Tabela = FILTER(VALUES(Dados_Papeis[Mes/Ano]), [Soma de 30D] > 0)\nVAR MesMin = CONCATENATEX(TOPN(1, Tabela, [Soma de 30D], ASC), Dados_Papeis[Mes/Ano], ", ")\nVAR MinVal = MINX(Tabela, [Soma de 30D])\nVAR DifPerc = DIVIDE(MinVal - [Média Mensal 30d], [Média Mensal 30d])\nVAR ValorTexto = IF(EhFin, FORMAT(DIVIDE(MinVal, 32), "#,0") & " folhas por pessoa", FORMAT(MinVal, "#,0") & " páginas")\nRETURN\n    "Menor uso em " & MesMin & ": " & ValorTexto & ", " & FORMAT(DifPerc, "+0%;-0%;0%") & " abaixo da média"'
            },
            {
              name: 'Insight Faixa 3 Silo',
              role: 'format',
              feeds: 'Third callout card in the Investigation Points panel',
              why: 'Translates daily per-capita usage into an operational alert about circulating paper volume.',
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
              why: 'Highlights the peak month in crimson, the lowest month in teal, and remaining months in dark navy.',
              code: 'Cor Per Capita =\nVAR Atual = [Per Capita 30d Mês]\nVAR TabelaComDados = \n    FILTER(\n        ALLSELECTED(Dados_Papeis[Mes/Ano], Dados_Papeis[AnoMes Ordem]),\n        [Soma de 30D] > 0\n    )\nVAR MaxMes = MAXX(TabelaComDados, DIVIDE([Soma de 30D], 32))\nVAR MinMes = MINX(TabelaComDados, DIVIDE([Soma de 30D], 32))\nRETURN\n    SWITCH(\n        TRUE(),\n        Atual = MaxMes, "#D64045",\n        Atual = MinMes, "#0D9488",\n        "#0B2545"\n    )'
            }
          ]
        }
      ],
      footerContactTitle: 'Let us talk about data and BI',
      copyEmailBtn: 'Copy Email',
      emailCopiedBtn: 'Email copied',
      contactLinkedinBtn: 'Message on LinkedIn',
      footerText: 'Disbrava Paper Consumption • Documentation extracted from the versioned TMDL model on GitHub Pages',
      tables: [
        {
          name: 'Dados_Papeis',
          isFact: true,
          type: 'Main Fact',
          keys: '39 readings across 3 sectors; calculated columns 30D, Mes/Ano, and AnoMes Ordem; Data relátorio links to LocalDateTable'
        },
        {
          name: 'LocalDateTable',
          isFact: false,
          type: 'Auto Date Dimension',
          keys: "Date links to Dados_Papeis.'Data relátorio' in relationships.tmdl"
        },
        {
          name: '_medidas',
          isFact: false,
          type: 'Measures Table',
          keys: 'Dedicated measures-only table organizing all 30 DAX measures across 5 folders'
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
