# PORTFOLIO-CONTEXT — Vinicius Zerbini (Habini86)

Base compacta e auditada para geração de currículos (ATS/STAR) e simulação de entrevistas técnicas e de negócio. Fonte única da verdade: `assets/js/projects-data.js`, `projects/*/docs/model-doc.js`, `projects/*/README.md` e modelos `.tmdl`.

---

## 1. Perfil e Stack Real

- **Resumo:** Profissional de Business Intelligence e Analytics Engineering focado em estruturar bases, modelar indicadores confiáveis em Power BI e entregar painéis executivos com documentação auditável. Conecta gargalos de negócio a decisões de modelagem Star Schema, DAX e engenharia de dados em projetos versionados em Git.
- **Stack comprovada:** Power BI, `.pbip` (`TMDL` / `PBIR`), DAX, Power Query M, Python, DuckDB, PostgreSQL, SQL (CTEs), Git/GitHub Pages e vitrine estática (`HTML5`, `Tailwind Play CDN`, `Alpine.js`, `Lucide`).
- **Links públicos:** Portfólio: https://habini86.github.io | GitHub: https://github.com/Habini86 | LinkedIn: https://www.linkedin.com/in/vinicius-zerbini/ | E-mail: vinicius11234585@gmail.com

---

## 2. Resumo Executivo por Projeto (Formato Currículo / STAR)

### Case 01 — LH Nautical: Margem Real, Canais e Ciclo Financeiro (`01-lh-nautical`)
- **Contexto / Dor:** Vendas do e-commerce (70% da receita) e de balcão/POS (30%) ficavam separadas em 24 CSVs do ERP (2020–2026) sem cruzar ICMS, IPI, devoluções concluídas e custo de variantes, ocultando lucro real e pedidos pagos sem nota fiscal.
- **Ação Técnica:** Validei esquema e integridade dos 24 CSVs com Python, DuckDB e PostgreSQL; estruturei ingestão parametrizada em Power Query M (`CaminhoPasta`, `00_Base_Arquivos`) e modelei um Star Schema em `.pbip` com 8 dimensões, 9 fatos, 42 relacionamentos unidirecionais (`*:1`) e 25 medidas DAX em 3 visões (Estratégico, Operacional e Faturamento).
- **Resultado / KPIs Exatos:** `R$ 1,44 Bi` bruto, `R$ 1,13 Bi` líquido (`R$ 1.127,68 Mi` na matriz), `R$ 302,42 Mi` de lucro líquido real (`26,82%` de margem), impostos de `R$ 301,88 Mi` (`21%`), devoluções concluídas de `R$ 7,64 Mi` (`0,5%`; 777 casos), `49 mil` pedidos, `810 mil` itens, ticket médio `R$ 29,33 mil`, `2 mil` clientes ativos, Hélices liderando com `R$ 107 Mi` líquidos, alta de Q4 acima da média mensal acumulada dos 7 anos (`R$ 94 Mi`), ciclo financeiro com `32 dias` de folga (`PMR_Dias` `0,50` vs `PMPF_Dias` `32,75`) e `7.335` pedidos pagos/confirmados sem NF-e (`17,59%` de `41.700`, frente a `34.365` com registro em `fNotasFiscais`).
- **Stack Usada:** Power BI (`.pbip`, TMDL, PBIR), DAX, Power Query M, Python (`etl_lh_nautical.py`, `indicium.ipynb`), DuckDB, PostgreSQL, Star Schema, Git.

### Case 02 — Grupo Disbrava: Consumo de Papel e Processos Manuais (`consumo-papel-disbrava`)
- **Contexto / Dor:** Leituras acumuladas de impressoras em 3 setores automotivos (Araguaína, jul/2024 a ago/2025) ocorriam em janelas irregulares de 25 a 55 dias (55 dias em abr/2025), distorcendo comparações mensais e ocultando se o gasto vinha de documentos externos ou retrabalho digital.
- **Ação Técnica:** Embuti as 39 linhas (13 leituras, 12 ciclos, 396 dias corridos) em Power Query M (`Table.FromRows`), criei a coluna calculada DAX `30D` para normalização proporcional, separei contadores de PC vs cópias físicas e construí 30 medidas DAX em 2 páginas (Visão Geral e Análise Per Capita).
- **Resultado / KPIs Exatos:** `191.695` páginas totais; Financeiro Ford concentra `66%` (`127.250` págs, 32 colaboradores), Pós-Venda Ford `25%` (`48.234`) e Hyundai Venda `8%` (`16.211`); `99%` impressões de PC vs `1%` cópias físicas; `383` resmas estimadas (500 folhas/resma) e custo entre `R$ 5.732` (frente e verso) e `R$ 11.463` (só frente, `R$ 29,90`/resma). No Financeiro Ford (base 30d): média `9.490` págs/mês, `297` folhas/pessoa/mês, `13,5` folhas/pessoa/dia útil (22 dias), pico real em fev/2025 (`384`, `+29%`) e menor uso em jul/2025 (`185`, `-38%`).
- **Stack Usada:** Power BI (`.pbip`, TMDL, PBIR), DAX, Power Query M, Git.

---

## 3. Defesa Técnica para Entrevistas (Tech Lead)

### LH Nautical (`01-lh-nautical`)
- **Arquitetura e Tempo:** Desativei Auto Time Intelligence (`__PBI_TimeIntelligenceEnabled = 0`) e centralizei o eixo temporal em `dCalendario[Date]` com `dPedido` como dimensão compartilhada entre `fVendas`, `fPagamentos`, `fNotasFiscais` e `fDevolucoes`. Todos os **42 relacionamentos** em `relationships.tmdl` são unidirecionais (`*:1`): **30 ativos** (`created_at` em 8 fatos; `updated_at` em `fPosicaoEstoque`) e **12 inativos** em datas secundárias (`placed_at`, `paid_at`, `expected_delivery_at`, `received_at`, `occurred_at`, `updated_at`), evitando ambiguidade e deixando suporte pronto para `USERELATIONSHIP`.
- **Granularidade e Margem:** `fVendas` opera no grão de item de pedido (`order_items + orders`). `Impostos_Vendas` usa `SUMX` linha a linha (`icms_rate + ipi_rate`) porque agregar taxas distorceria categorias; `CMV_Total` usa `SUMX` com `RELATED(dProduto[cost_price])` pelo `*:1` ativo em `product_variant_id`; `Total_Pedidos` usa `DISTINCTCOUNT(fVendas[order_id])` para não inflar pedidos multi-item; `Total_Devolucoes` isola `status = "completed"`.
- **Propagação Sem Bidirecionalidade Global:** `Valor_Devolucao_Produto` propaga `VALUES(fVendas[order_id])` para `fDevolucoes[order_id]` via `TREATAS`; `Diversidade_Categorias` ativa `CROSSFILTER(fVendas[product_variant_id], dProduto[id_product_variants], Both)` estritamente dentro da `CALCULATE`; `Pedidos_Pendentes_NFe` e `Pedidos_Com_NFe` aplicam `EXCEPT` e `INTERSECT` sobre conjuntos de `order_id` (`paid`/`confirmed` vs `fNotasFiscais`), fechando exatamente nos `41.700` pedidos do escopo.
- **Prazos Ponderados em Contexto de Linha:** `PMR_Dias` usa `LOOKUPVALUE(fVendas[placed_at], ...)` em vez de `USERELATIONSHIP` porque compara duas datas no mesmo contexto de linha de `fPagamentos` (`placed_at` vs `paid_at`) ponderado por `amount`; `PMPF_Dias` calcula `DATEDIFF(placed_at, expected_delivery_at, DAY)` direto na linha de `fCompras` ponderado por `total`.
- **Auditoria Python e Higiene de Modelo:** `etl_lh_nautical.py` e `indicium.ipynb` validam ingestão via DuckDB, DDL PostgreSQL com proteção contra perda de zeros à esquerda e estouro de chave NF-e, compliance check CSV vs SQL linha a linha, média móvel MM3 e similaridade de cosseno. `fRecebimentos` está oculta (`IsHidden`) para auditoria futura, `dCliente` filtra `is_primary = true` em M, e as 25 medidas seguem as 5 pastas literais de `_Medidas.tmdl` (`01 - DRE & Margem Real`, `02 - Prazos Médios Ponderados (Fluxo de Caixa)`, `03 - Operacional POS & Auditoria ERP`, `04 - Curva de Pareto (Devoluções)`, `05 - Dashboard`), incluindo `Margem Lucro (%)`.

### Grupo Disbrava (`consumo-papel-disbrava`)
- **Ingestão e Normalização `30D`:** Carga embarcada em M via `Table.FromRows` (39 linhas, sem Gateway local) mantendo o `.xlsx` original versionado em `data/raw/`. A coluna calculada `30D` (`INT(DIVIDE(Gasto * 30, Diff Dias, BLANK()))`) materializa a normalização proporcional dos ciclos irregulares (25–55 dias), tornando `SUM` e `AVERAGEX` aditivos sem recalcular pesos a cada visual.
- **Contadores Cumulativos e Datas Compartilhadas:** `Consumo Impressão PC` e `Consumo Cópias` usam `SUMX(VALUES(Dados_Papeis[Localidade]), CALCULATE(MAX - MIN))` para extrair o delta real de medidores cumulativos por equipamento via transição de contexto. `Dias Medidos` e `Subtitulo Dias` usam `MAXX(SUMMARIZE(..., Localidade, "TotalDias", SUM(Diff Dias)), [TotalDias])` para não triplicar os 396 dias compartilhados pelas 3 unidades (evitando `1.188`).
- **Guardas Analíticos e `SortByColumn`:** Todas as medidas per capita (`Média Per Capita 30d`, `Pico Per Capita 30d`, `Per Capita 30d Mês`) aplicam `IF(SELECTEDVALUE(Dados_Papeis[Localidade]) = "Financeiro Ford", ..., BLANK())`, impedindo médias inválidas em setores sem headcount cadastrado. `Cor Per Capita` e `% vs Média 30d` usam `ALLSELECTED(Dados_Papeis[Mes/Ano], Dados_Papeis[AnoMes Ordem])` para preservar compatibilidade com `SortByColumn`.
- **Estrutura de Medidas:** As 30 medidas em `_medidas.tmdl` estão em 6 `displayFolders` literais exibidos em 5 acordeões na documentação (`Custo Papel Mín` e `% vs Média 30d` residem em `02 - Visão Geral`, agrupadas junto a `02 - Visão Geral (Setores e Custos)`).

---

## 4. Pontos de Atenção / Perguntas Difíceis

### LH Nautical
1. **Por que a rosca "Faturamento por Meio de Pagamento" não reflete a distribuição real do `payments.csv`?**
   Pelo relacionamento unidirecional `fPagamentos -> dPedido <- fVendas`, filtrar `fPagamentos[method_traduzido]` não propaga até `fVendas`, repetindo `[Faturamento_Bruto]` nos 6 meios (`16,67%` cada) em vez do mix real de `payments.csv` (`PIX 34,81%`, `Crédito 29,87%`, `Débito 15,03%`, `Boleto 10,17%`, `Transf. 5,10%`, `Dinheiro 5,02%`). A correção correta no modelo é usar `SUM(fPagamentos[amount])` ou propagar `order_id` via `TREATAS`, evitando afirmar equilíbrio de `17%` na narrativa.
2. **Por que o donut de canal mostra `70,46% / 29,54%` enquanto o líquido real nos CSVs é `70,17% / 29,83%`?**
   Como `fVendas[channel_traduzido]` não filtra `fDevolucoes` no modelo unidirecional, `Total_Devolucoes` (`R$ 7,64 Mi`) não é fatiado por canal antes de subtrair em `Faturamento_Liquido`. Para fatiar devoluções por canal ou categoria com precisão, o caminho é propagar `order_id` via `TREATAS` (como fiz em `Valor_Devolucao_Produto`).
3. **Por que `Media_Vendas_Diaria_Real` resulta em `277,15` itens/dia em vez de `~317` (809.822 / 2.557 dias)?**
   Sem filtro de ano, `dCalendario` usa `MAX(fPagamentos[paid_at])`, que chega a `2027-01-01`, estendendo a tabela até `31/12/2027` (`2.922` dias). Ao filtrar os anos de venda (2020–2026), o denominador cai automaticamente para `2.557` dias; o ajuste definitivo é travar `MaxDataGeral` em `fVendas[placed_at]`.
4. **Você validou o `status` das notas em `Pedidos_Com_NFe` e `Pedidos_Pendentes_NFe`?**
   Não: ambas verificam presença de `order_id` em `fNotasFiscais` via `INTERSECT`/`EXCEPT`, englobando os status `authorized` (`31.583`), `cancelled` (`1.737`) e `rejected` (`1.045`). Para auditoria fiscal estrita, o passo seguinte é filtrar `fNotasFiscais[status] = "authorized"` na variável `vPedidosComNF`.
5. **Por que há 12 relacionamentos inativos em `dCalendario`, mas `PMR_Dias` usa `LOOKUPVALUE` e existe uma medida `Medida` em `fVendas.tmdl`?**
   Os 12 inativos impedem ambiguidade mantendo datas secundárias prontas para `USERELATIONSHIP`; em `PMR_Dias`, porém, precisei comparar duas datas (`placed_at` vs `paid_at`) no contexto de linha de cada pagamento, tornando `LOOKUPVALUE` mais direto que alternar relacionamento. A medida residual `Medida = SUM(fVendas[line_total])` em `fVendas.tmdl` é resquício fora de `_Medidas.tmdl` que pode ser removido na próxima limpeza do `.pbip`.

### Grupo Disbrava
1. **Por que você manteve o Auto Time Intelligence (`__PBI_TimeIntelligenceEnabled = 1`) e a `LocalDateTable` automática?**
   Por ser um modelo diagnóstico enxuto de tabela única (39 linhas e 1 único campo de data), o custo de memória e manutenção da `LocalDateTable_e758c7e7-7cb1-4723-a4bd-42646a96f2ac` é desprezível. Em modelos maiores ou com múltiplas fatos (como na LH Nautical), desativo o recurso e crio uma `dCalendario` explícita.
2. **Por que a tabela `Dados_Papeis` está embarcada via `Table.FromRows` em vez de ler o `.xlsx` via GitHub Raw?**
   Embutir as 39 linhas em M eliminou dependência de Gateway local e latência de rede mantendo o `.xlsx` auditável em `data/raw/`. Se o volume crescer ou exigir atualização recorrente, troco apenas a etapa `Source` para o conector Web/Excel apontando ao repositório.
3. **Por que normalizar `30D` em coluna calculada em vez de medida DAX?**
   A razão `Gasto * 30 / Diff Dias` depende estritamente do intervalo de cada linha (`Diff Dias` de 25 a 55 dias) e é estática após a carga. Materializar `30D` como coluna calculada garante aditividade direta em `SUM` e `AVERAGEX` e evita recálculo de razão em cada interação visual.
4. **Por que as medidas per capita retornam `BLANK()` fora de `Financeiro Ford`?**
   Apenas o Financeiro Ford possui contagem de equipe confirmada (`32` colaboradores). Retornar `BLANK()` via `SELECTEDVALUE` evita exibir números enganosos por pessoa para Pós-Venda Ford ou Hyundai Venda e orienta o usuário via subtítulo dinâmico.

---

## 5. Versão Curta em Inglês (EN)

- Built an auditable BI portfolio (`https://habini86.github.io`) with versioned Power BI `.pbip` (`TMDL`/`PBIR`), raw datasets, Python/SQL scripts, and bilingual documentation.
- **LH Nautical (Marine Retail, 2020–2026):** Unified 24 ERP CSVs using Python, DuckDB, PostgreSQL (DDL + CSV-to-SQL compliance check), and Power Query M into a Star Schema (8 dimensions, 9 facts, 42 single-direction relationships [30 active / 12 inactive], 25 DAX measures).
- Delivered `R$ 1.13B` net revenue (`R$ 1.44B` gross), `R$ 302.42M` net profit (`26.82%` margin), `32-day` cash-cycle cushion (`0.50` collection vs `32.75` supplier days), and flagged `7,335` paid/confirmed orders (`17.59%`) missing NF-e records across `49K` orders and `810K` items.
- Applied advanced DAX patterns (`SUMX` with `RELATED`, `TREATAS` fact-to-fact propagation, scoped `CROSSFILTER(..., Both)`, `EXCEPT`/`INTERSECT`, `LOOKUPVALUE` vs `USERELATIONSHIP`) to prevent model-wide bidirectional ambiguity.
- **Grupo Disbrava (Automotive Paper Audit, 396 days):** Normalized irregular printer meter cycles (25–55 days) via a `30D` DAX calculated column and built 30 DAX measures across 2 report pages from 39 embedded Power Query M rows (`Table.FromRows`).
- Quantified `191,695` printed pages (`66%` in Financeiro Ford, `99%` PC prints vs `1%` copies), `R$ 5,732`–`R$ 11,463` paper cost, and normalized per-capita load (`297` sheets/month average, `13.5`/business day, Feb/2025 peak `384`, `+29%`).
- Handled cumulative hardware counters (`SUMX(VALUES(...), CALCULATE(MAX - MIN))`), prevented 3× shared-date duplication (`MAXX(SUMMARIZE(...))`), safeguarded `SortByColumn` in `ALLSELECTED`, and transparently documented single-direction filter-propagation edge cases.
