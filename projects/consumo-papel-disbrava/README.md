# Consumo de Papel Disbrava — Diagnóstico de Processos Manuais

> **Vitrine interativa:** acesse o case em [habini86.github.io](https://habini86.github.io/#case/consumo-papel-disbrava) ou abra direto o relatório no [Power BI Service](https://app.powerbi.com/view?r=eyJrIjoiNmQ0MjE2ZmMtZDlkOS00N2I0LWI3ODAtZGIzNzY0ZWFkN2VkIiwidCI6ImJmYWNkMWU0LWM1M2EtNGEzNS04NTlmLTVhZjdmNDkwZjc2OSJ9).
> **Documentação HTML do modelo:** [habini86.github.io/projects/consumo-papel-disbrava/docs/model-doc.html](https://habini86.github.io/projects/consumo-papel-disbrava/docs/model-doc.html)

---

## 1. Sobre o Negócio e os Dados

- **Quem é a empresa:** o **Grupo Disbrava** atua no setor automotivo em Araguaína e monitora o consumo físico de papel como termômetro direto de processos manuais, retrabalho e dispersão de informações entre equipes.
- **Como opera:** a análise cobre três setores com registro mensal de contadores de impressão: **Financeiro Ford**, que concentra **66%** do volume e conta com **32 colaboradores**, **Pós-Venda Ford** com **25%** e **Hyundai Venda** com **8%**.
- **O que há na base:** estruturei **13 leituras acumuladas** das impressoras formando **12 ciclos de medição** ao longo de **396 dias corridos** entre julho de 2024 e agosto de 2025. O modelo traz contadores separados de impressões via PC e cópias físicas para as **3 localidades**, somando **191.695 páginas** no período.

---

## 2. O Contexto, Como Construí e O Que Descobri

- **O Contexto:** as leituras das impressoras eram coletadas em janelas irregulares que variavam de **25 a 55 dias corridos**, distorcendo a comparação entre meses e escondendo se o gasto vinha de papéis externos ou de dados digitais impressos rotineiramente.
- **Como Construí:** tratei a tabela `Dados_Papeis` no Power Query M, criei a coluna calculada `30D` para normalizar cada ciclo para uma base equivalente de 30 dias, estruturei **30 medidas DAX** em **5 grupos temáticos** (`6 displayFolders` literais em `_medidas.tmdl`) e versionei todo o relatório em formato `.pbip` com TMDL e PBIR.
- **O Que Descobri:** consolidei que o **Financeiro Ford** responde por **66%** das **191.695 páginas** e que **99%** de todo o papel sai de impressões enviadas de computadores contra apenas **1%** de cópias físicas. Isso comprova que o custo estimado entre **R$ 5.732** no uso frente e verso e **R$ 11.463** só frente decorre de rotinas digitais convertidas em papel.

---

## 3. Perguntas Que o Painel Responde

### Página 1 — Visão Geral
- **Pergunta principal:** onde o processo manual se concentra, quanto custa e qual é a origem do papel?
- **Descoberta:** o **Financeiro Ford** concentra **66%** com **127.250 páginas**, seguido por **Pós-Venda Ford** com **48.234 páginas** e **Hyundai Venda** com **16.211 páginas**. Como **99%** vêm de impressões em PC, a adoção de frente e verso ou fluxos digitais reduz até metade das **383 resmas** e dos **R$ 11.463** estimados.
- **Como analisei:** somei os incrementos mensais por localidade nos 396 dias, separei impressões de PC de cópias físicas pela diferença dos contadores e precifiquei os cenários com referência de **R$ 29,90** por resma de 500 folhas.

### Página 2 — Análise Per Capita
- **Pergunta principal:** qual é o ritmo real por colaborador no Financeiro Ford após corrigir intervalos desiguais?
- **Descoberta:** ao remover a distorção da leitura de 55 dias em abril, o pico real apareceu em **fevereiro de 2025** com **384 folhas por pessoa**, **29%** acima da média de **297 folhas**, enquanto **julho de 2025** registrou o menor uso com **185 folhas**, mantendo ritmo diário de **13,5 folhas por pessoa por dia útil**.
- **Como analisei:** padronizei cada intervalo para 30 dias via coluna `30D`, dividi o volume mensal normalizado pelos **32 colaboradores** e por **22 dias úteis** e montei a tabela de auditoria comparando leituras brutas e normalizadas.

---

## 4. Indicadores Conferidos no Modelo

| Indicador | Valor | Medida Principal em `_medidas.tmdl` |
| :--- | :--- | :--- |
| **Páginas Totais** | `191.695` | `Total Impressões` |
| **Concentração do Setor Líder** | `66%` | `% Setor Líder` |
| **Resmas Estimadas Máx** | `383` | `Resmas Estimadas Máx` |
| **Custo Papel Máx Só Frente** | `R$ 11.463` | `Custo Papel Máx` |
| **Custo Papel Mín Frente e Verso** | `R$ 5.732` | `Custo Papel Mín` |
| **Impressão PC vs Cópias** | `99% vs 1%` | `Consumo Impressão PC` / `Consumo Cópias` |
| **Média Mensal 30d no Financeiro** | `9.490` | `Média Mensal 30d` |
| **Folhas por Pessoa ao Mês** | `297` | `Média Per Capita 30d` |
| **Folhas por Pessoa por Dia Útil** | `13,5` | `Média Per Capita Dia Útil` |
| **Pico Per Capita 30d** | `384` | `Pico Per Capita 30d` |

---

## 5. Arquitetura e Engenharia de Dados

### 5.1. Base Bruta em `./data/raw/`
- **Planilha de origem:** [consumo_papel_disbrava.xlsx](https://github.com/Habini86/habini86.github.io/blob/main/projects/consumo-papel-disbrava/data/raw/consumo_papel_disbrava.xlsx)
- **URL Raw:** `https://raw.githubusercontent.com/Habini86/habini86.github.io/main/projects/consumo-papel-disbrava/data/raw/consumo_papel_disbrava.xlsx`
- **Estrutura do arquivo:** reúne a aba principal `Dados Papeis` com os registros acumulados dos contadores por localidade e intervalo em dias, as abas analíticas `TBD` a `TBD (5)` usadas na apuração exploratória e a aba auxiliar `Localidades`.

### 5.2. Ingestão e Estrutura Tabular em `./powerbi/Consumo_Papel_Disbrava.pbip`
- **Power Query M:** carga embarcada diretamente em `Dados_Papeis.tmdl` via `Table.FromRows` (39 linhas em 3 setores) com renomeação de colunas, tipagem explícita e filtro de linhas válidas, dispensando pipeline externo em Python ou Gateway local.
- **Colunas Calculadas DAX em `Dados_Papeis`:** `30D` para normalização proporcional ao intervalo de dias, `Data relátorio (Ano)`, `Mes/Ano` e `AnoMes Ordem` para ordenação cronológica correta.
- **Relacionamento Temporal:** por ser um modelo diagnóstico de tabela única, mantive o Auto Time Intelligence (`__PBI_TimeIntelligenceEnabled = 1`) com relacionamento único ativo conectando `Dados_Papeis.'Data relátorio'` à dimensão automática `LocalDateTable_e758c7e7-7cb1-4723-a4bd-42646a96f2ac.Date`, conforme `definition/relationships.tmdl`:

```mermaid
erDiagram
    LocalDateTable_e758c7e7-7cb1-4723-a4bd-42646a96f2ac ||--o{ Dados_Papeis : "Date -> Data relátorio"
```

### 5.3. Catálogo Completo das 30 Medidas DAX em `_medidas.tmdl`

Organizei as **30 medidas** do modelo em **5 grupos temáticos** na documentação web. No arquivo literal `_medidas.tmdl` há **6 `displayFolders`** porque `Custo Papel Mín` e `% vs Média 30d` ficam em `02 - Visão Geral`, exibidas junto ao grupo `02 - Visão Geral (Setores e Custos)`:

| Medida | Pasta em `_medidas.tmdl` | Papel | O Que Alimenta ou Resolve |
| :--- | :--- | :--- | :--- |
| `Total Impressões` | `01 - Base e Volume` | Exibida no painel | Volume líquido entre leituras consecutivas |
| `Soma de 30D` | `01 - Base e Volume` | Exibida no painel | Volume total padronizado para base de 30 dias |
| `Consumo Impressão PC` | `01 - Base e Volume` | Exibida no painel | Delta do contador de impressões enviadas por computador |
| `Consumo Cópias` | `01 - Base e Volume` | Exibida no painel | Delta do contador de cópias físicas |
| `Dias Medidos` | `01 - Base e Volume` | Exibida no painel | Total de dias corridos sem duplicar entre setores |
| `% Setor Líder` | `02 - Visão Geral (Setores e Custos)` | Exibida no painel | Participação percentual do setor de maior volume |
| `Nome Setor Líder` | `02 - Visão Geral (Setores e Custos)` | Exibida no painel | Nome do setor líder no contexto filtrado |
| `% do Total` | `02 - Visão Geral (Setores e Custos)` | Exibida no painel | Participação de cada setor no gráfico de barras |
| `Resmas Estimadas Máx` | `02 - Visão Geral (Setores e Custos)` | Exibida no painel | Quantidade de resmas de 500 folhas só frente |
| `Custo Papel Máx` | `02 - Visão Geral (Setores e Custos)` | Exibida no painel | Custo financeiro com base de R$ 29,90 por resma |
| `Custo Papel Mín` | `02 - Visão Geral` | Apoio analítico | Piso financeiro considerando 100% frente e verso |
| `% vs Média 30d` | `02 - Visão Geral` | Apoio analítico | Desvio percentual do mês frente à média 30d |
| `Média Mensal 30d` | `03 - Análise 30d e Per Capita` | Exibida no painel | Média mensal dos ciclos normalizados em 30 dias |
| `Média Per Capita 30d` | `03 - Análise 30d e Per Capita` | Exibida no painel | Média mensal por pessoa nos 32 colaboradores |
| `Média Per Capita Dia Útil` | `03 - Análise 30d e Per Capita` | Exibida no painel | Carga média diária considerando 22 dias úteis |
| `Pico Per Capita 30d` | `03 - Análise 30d e Per Capita` | Exibida no painel | Maior consumo mensal per capita na série |
| `Per Capita 30d Mês` | `03 - Análise 30d e Per Capita` | Exibida no painel | Série mensal por colaborador no Financeiro Ford |
| `Sintese Executiva` | `04 - Textos e Subtítulos` | Rótulo e cor dinâmica | Faixa de síntese automática na Visão Geral |
| `Subtitulo Dias` | `04 - Textos e Subtítulos` | Rótulo e cor dinâmica | Média diária e total de dias no cartão principal |
| `Subtitulo Resmas Min` | `04 - Textos e Subtítulos` | Rótulo e cor dinâmica | Projeção de economia de 50% em resmas |
| `Subtitulo Custo Min` | `04 - Textos e Subtítulos` | Rótulo e cor dinâmica | Projeção de economia de 50% em custo |
| `Texto do Intervalo` | `04 - Textos e Subtítulos` | Rótulo e cor dinâmica | Rótulo dinâmico com duração em dias no tooltip |
| `Subtitulo Leituras` | `04 - Textos e Subtítulos` | Rótulo e cor dinâmica | Contagem de ciclos válidos na média 30d |
| `Subtitulo Per Capita Min` | `04 - Textos e Subtítulos` | Rótulo e cor dinâmica | Referência frente e verso para 32 colaboradores |
| `Subtitulo Dia Util Min` | `04 - Textos e Subtítulos` | Rótulo e cor dinâmica | Carga diária em frente e verso por 22 dias úteis |
| `Subtitulo Pico Min` | `04 - Textos e Subtítulos` | Rótulo e cor dinâmica | Comparativo entre mês de pico e mês mínimo |
| `Insight Faixa 1 Pico` | `04 - Textos e Subtítulos` | Rótulo e cor dinâmica | Destaque do pico e desvio acima da média |
| `Insight Faixa 2 Queda` | `04 - Textos e Subtítulos` | Rótulo e cor dinâmica | Destaque do menor uso e desvio abaixo da média |
| `Insight Faixa 3 Silo` | `04 - Textos e Subtítulos` | Rótulo e cor dinâmica | Alerta de ritmo diário físico circulando |
| `Cor Per Capita` | `05 - Formatação Condicional` | Rótulo e cor dinâmica | Cor condicional destacando pico e menor uso |

Abaixo estão seis fórmulas centrais extraídas literalmente de `Dados_Papeis.tmdl` e `_medidas.tmdl`:

```dax
column 30D =
    INT (
        DIVIDE (
            Dados_Papeis[Gasto de folhas mensais em relação ao mês anterior] * 30,
            Dados_Papeis[Diff Dias],
            BLANK()
        )
    )

measure '% Setor Líder' =
    VAR TotalGeral = [Total Impressões]
    VAR MaxSetor =
        MAXX(
            ALLSELECTED(Dados_Papeis[Localidade]),
            [Total Impressões]
        )
    RETURN
        DIVIDE(MaxSetor, TotalGeral)

measure 'Consumo Impressão PC' =
    SUMX(
        VALUES(Dados_Papeis[Localidade]),
        CALCULATE(
            MAX(Dados_Papeis[Contagem de impressões em PC]) - MIN(Dados_Papeis[Contagem de impressões em PC])
        )
    )

measure 'Média Per Capita 30d' =
    IF(
        SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford",
        DIVIDE([Média Mensal 30d], 32),
        BLANK()
    )

measure 'Cor Per Capita' =
    VAR Atual = [Per Capita 30d Mês]
    VAR TabelaComDados =
        FILTER(
            ALLSELECTED(Dados_Papeis[Mes/Ano], Dados_Papeis[AnoMes Ordem]),
            [Soma de 30D] > 0
        )
    VAR MaxMes = MAXX(TabelaComDados, DIVIDE([Soma de 30D], 32))
    VAR MinMes = MINX(TabelaComDados, DIVIDE([Soma de 30D], 32))
    RETURN
        SWITCH(
            TRUE(),
            Atual = MaxMes, "#D64045",
            Atual = MinMes, "#0D9488",
            "#0B2545"
        )

measure 'Sintese Executiva' =
    VAR SetorLider = [Nome Setor Líder]
    VAR PercLider = FORMAT([% Setor Líder], "0%")
    VAR TotalPags = FORMAT([Total Impressões], "#,0")
    VAR PercPC = FORMAT(DIVIDE([Consumo Impressão PC], [Consumo Impressão PC] + [Consumo Cópias]), "0%")
    VAR PercCopia = FORMAT(DIVIDE([Consumo Cópias], [Consumo Impressão PC] + [Consumo Cópias]), "0%")
    RETURN
        SetorLider & " concentra " & PercLider & " das " & TotalPags &
        " páginas — " & PercPC & " são dados do PC impressos em papel e " & PercCopia & " cópias de documentos físicos."
```

---

## 6. Como Abrir Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/Habini86/habini86.github.io.git
   ```
2. No **Power BI Desktop**, habilite em *Arquivo > Opções > Recursos de visualização* as opções **Salvar projeto do Power BI**, **TMDL** e **PBIR**.
3. Abra `./projects/consumo-papel-disbrava/powerbi/Consumo_Papel_Disbrava.pbip`.

---

## 7. Integração na Vitrine Web

- **Miniatura na Home e Palco 16:9 com Preview em 2 Abas:** a miniatura da Home está em `assets/img/thumbs/consumo-papel-disbrava.jpg` e o palco interativo exibe os prints reais das abas **`Visão Geral`** em `docs/preview_visao_geral.jpg` e **`Análise Per Capita`** em `docs/preview_per_capita.jpg` antes de carregar sob demanda o `iframeUrl` publicado no Power BI Service.
- **Documentação Técnica e Código `.pbip`:** o case está cadastrado em `assets/js/projects-data.js` sob o slug `consumo-papel-disbrava` com ligação direta para `./projects/consumo-papel-disbrava/docs/model-doc.html` e código `.pbip` no GitHub, sem dependência de script Python.
