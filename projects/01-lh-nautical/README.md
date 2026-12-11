# 01 — LH Nautical — Performance Estratégica, Operacional & Faturamento (`01-lh-nautical`)

> **Dashboard ao vivo:** Teste a vitrine interativa em [https://habini86.github.io](https://habini86.github.io) (ou acesse diretamente o relatório no [Power BI Service](https://app.powerbi.com/view?r=eyJrIjoiMmEzYjNiYzAtNDJmOS00NTE3LWE2MDctY2Q0OGQzYmQ3MDA4IiwidCI6ImJmYWNkMWU0LWM1M2EtNGEzNS04NTlmLTVhZjdmNDkwZjc2OSJ9&pageName=73cdb22a7d08270352b1)).
> **Documentação HTML do Modelo (PT/EN):** [https://habini86.github.io/projects/01-lh-nautical/docs/model-doc.html](https://habini86.github.io/projects/01-lh-nautical/docs/model-doc.html)

Documentação técnica e executiva estruturada para auditoria rápida por Tech Leads, Gestores de BI e Recrutadores.

---

## 1. Contexto & Dor de Negócio

- **Objetivo:** Consolidar em nível executivo (C-Level) a operação de vendas multicanal da **LH Nautical** — comparando **E-commerce (29,54%)** e **Lojas Físicas & Armazéns (70,46%)** — para monitorar receita bruta e líquida, erosão de margem por impostos/devoluções/CMV, sazonalidade mensal e eficiência comercial e fiscal.
- **Público-alvo:** Diretoria Executiva, Gerência Comercial, Operações/Logística e Controladoria Financeira.
- **Decisões suportadas:**
  - Rastrear a composição entre Faturamento Bruto, Impostos (`ICMS` + `IPI`), Devoluções concluídas e CMV na formação da Margem Líquida por canal e unidade.
  - Identificar sazonalidade mensal e desvios de faturamento frente à média histórica (destaque para recuperação acima de **R$ 94,0 Mi/mês** no 4º trimestre).
  - Auditar fluxo de caixa ponderado (`PMR_Dias` vs. `PMPF_Dias`), gargalos de emissão fiscal (`Pedidos_Pendentes_NFe`) e concentração de devoluções por produto (Curva de Pareto).

---

## 2. Indicadores-Chave Auditados

| Indicador | Valor Auditado | Regra / Medida Principal (`_Medidas.tmdl`) |
| :--- | :--- | :--- |
| **Faturamento Bruto** | `R$ 1,44 Bi` | `Faturamento_Bruto` (`SUM(fVendas[line_total])`) |
| **Faturamento Líquido** | `R$ 1,13 Bi` | `Faturamento_Liquido` (`[Faturamento_Bruto] - [Impostos_Vendas] - [Total_Devolucoes]`) |
| **Lucro Líquido** | `R$ 302,42 Mi` | `Lucro_Liquido_Real` (`[Faturamento_Liquido] - [CMV_Total]`) |
| **Margem Líquida** | `26,82%` | `Margem Lucro (%)` (`DIVIDE([Lucro_Liquido_Real], [Faturamento_Liquido], 0)`) |
| **Pedidos** | `49 mil` | `Total_Pedidos` (`DISTINCTCOUNT(fVendas[order_id])`) |
| **Itens Vendidos** | `810 mil` | `Qtd_Itens_Vendidos` (`SUM(fVendas[quantity])`) |
| **Ticket Médio** | `R$ 29,33 mil` | `Ticket_Medio` (`DIVIDE([Faturamento_Bruto], [Total_Pedidos], 0)`) |
| **Clientes Ativos** | `2 mil` | `Clientes_Ativos` (`DISTINCTCOUNT(fVendas[customer_id])`) |
| **Média Mensal (Q4)** | `> R$ 94,0 Mi/mês` | Recuperação de faturamento acima da média no 4º trimestre |

---

## 3. Arquitetura & Engenharia de Dados

### 3.1. Dados Brutos (`./data/raw/`)

Conjunto de **24 arquivos `.csv`** (todos abaixo de 10 MB, maior arquivo `stock_movements.csv` com `9,10 MB`) refletindo o domínio completo do ERP:

- **Comercial & Fiscal:** `orders.csv`, `order_items.csv`, `customers.csv`, `addresses.csv`, `payments.csv`, `fiscal_invoices.csv`, `returns.csv`, `return_items.csv`.
- **Produtos & Catálogo:** `products.csv`, `product_variants.csv`, `brands.csv`, `categories.csv`, `attributes.csv`, `variant_attribute_values.csv`, `product_suppliers.csv`.
- **Operações, Compras & Estoque:** `locations.csv`, `employees.csv`, `suppliers.csv`, `purchase_orders.csv`, `purchase_order_items.csv`, `goods_receipts.csv`, `goods_receipt_items.csv`, `stock_levels.csv`, `stock_movements.csv`.

### 3.2. Pipeline Python & Análise Exploratória (`./scripts/`)

O script [scripts/etl_lh_nautical.py](https://github.com/Habini86/habini86.github.io/blob/main/projects/01-lh-nautical/scripts/etl_lh_nautical.py) e o notebook [scripts/indicium.ipynb](https://github.com/Habini86/habini86.github.io/blob/main/projects/01-lh-nautical/scripts/indicium.ipynb) estruturam o pipeline analítico ponta a ponta em 7 blocos + geração de layout:

1. **Análise Exploratória com DuckDB (`gerar_e_testar_eda`):** consulta SQL direta sobre `orders.csv` (`COUNT(*)`, `MIN/MAX(created_at)`, `MIN/MAX/AVG(total)`) para auditoria volumétrica e financeira.
2. **Inferência Automática de Schema SQL (`inferir_tipo_dado`, `definir_tipo_coluna`, `gerar_schema_sql`):** varredura de tipos sobre os CSVs (`INTEGER`, `BIGINT`, `NUMERIC`, `TIMESTAMP`, `BOOLEAN`, `TEXT`) para geração de DDL PostgreSQL.
3. **Carga & Checagem de Conformidade (`carregar_dados_postgres`, `full_compliance_check`):** ingestão automatizada no PostgreSQL e validação integral de consistência dos dados.
4. **Análise de Clientes & Dimensão Calendário (`compliance_e_download_q4`, `compliance_e_download_q5`):** geração e validação de consultas analíticas de perfil de clientes e série temporal.
5. **Previsão de Demanda & Recomendação (`executar_previsao_demanda`, `gerar_e_executar_recomendacao`, `recomendar_produtos`):** módulos analíticos avançados para projeção de demanda e recomendação de produtos.
6. **Geração de Fundos Executivos (`gerar_fundo_dashboard_fiel`):** criação programática dos templates visuais salvos em `./docs/`.

### 3.3. Camada Semântica & Modelagem Dimensional (`./powerbi/lh_nautical.pbip`)

Projeto versionado em **`.pbip`** (**TMDL** em `lh_nautical.SemanticModel/` e **PBIR** em `lh_nautical.Report/`):

- **Power Query M (`definition/expressions.tmdl`):** Ingestão parametrizada via `CaminhoPasta` e `00_Base_Arquivos` (`Folder.Files` + `Csv.Document` com encoding UTF-8 e tipagem explícita).
- **Constelação de Fatos / Star Schema (`definition/relationships.tmdl`):** **8 Dimensões** (`dCalendario`, `dCliente`, `dProduto`, `dCaracteristicasProduto`, `dLoja`, `dFuncionario`, `dFornecedor`, `dPedido`) conectadas a **9 Tabelas Fato** (`fVendas`, `fCompras`, `fDevolucoes`, `fNotasFiscais`, `fPagamentos`, `fMovimentacaoEstoque`, `fPosicaoEstoque`, `fRecebimentos`, `fCatalogoFornecedor`).

```mermaid
erDiagram
    dCalendario ||--o{ fVendas : "Date -> created_at"
    dCalendario ||--o{ fCompras : "Date -> created_at"
    dCalendario ||--o{ fDevolucoes : "Date -> created_at"
    dCalendario ||--o{ fNotasFiscais : "Date -> created_at"
    dCalendario ||--o{ fPagamentos : "Date -> created_at"
    dCalendario ||--o{ fMovimentacaoEstoque : "Date -> created_at"
    dCalendario ||--o{ fPosicaoEstoque : "Date -> updated_at"
    dCalendario ||--o{ fRecebimentos : "Date -> created_at"
    dCalendario ||--o{ fCatalogoFornecedor : "Date -> created_at"

    dProduto ||--o{ fVendas : "id_product_variants -> product_variant_id"
    dProduto ||--o{ fCompras : "id_product_variants -> product_variant_id"
    dProduto ||--o{ fMovimentacaoEstoque : "id_product_variants -> product_variant_id"
    dProduto ||--o{ fPosicaoEstoque : "id_product_variants -> product_variant_id"
    dProduto ||--o{ fCatalogoFornecedor : "id_product_variants -> product_variant_id"
    dProduto ||--o{ dCaracteristicasProduto : "id_product_variants -> product_variant_id"

    dCliente ||--o{ fVendas : "customer_id"
    dCliente ||--o{ fDevolucoes : "customer_id"

    dLoja ||--o{ fVendas : "id_locations -> location_id"
    dLoja ||--o{ fCompras : "id_locations -> destination_location_id"
    dLoja ||--o{ fDevolucoes : "id_locations -> received_at_location_id"
    dLoja ||--o{ fMovimentacaoEstoque : "id_locations -> location_id"
    dLoja ||--o{ fPosicaoEstoque : "id_locations -> location_id"

    dPedido ||--o{ fVendas : "order_id"
    dPedido ||--o{ fPagamentos : "order_id"
    dPedido ||--o{ fNotasFiscais : "order_id"
    dPedido ||--o{ fDevolucoes : "order_id"

    dFornecedor ||--o{ fCompras : "id_suppliers -> supplier_id"
    dFornecedor ||--o{ fCatalogoFornecedor : "id_suppliers -> supplier_id"

    dFuncionario ||--o{ fVendas : "id_employees -> salesperson_id"
    dFuncionario ||--o{ fCompras : "id_employees -> buyer_id"
```

### 3.4. Medidas DAX Auditadas (`_Medidas.tmdl`)

As regras de negócio ficam versionadas em `lh_nautical.SemanticModel/definition/tables/_Medidas.tmdl` e organizadas em 5 pastas (`01 - DRE & Margem Real`, `02 - Prazos Médios Ponderados (Fluxo de Caixa)`, `03 - Operacional POS & Auditoria ERP`, `04 - Curva de Pareto (Devoluções)`, `05 - Dashboard`). Abaixo estão **5 medidas reais** extraídas literalmente do modelo:

```dax
measure Faturamento_Liquido =
    [Faturamento_Bruto] - [Impostos_Vendas] - [Total_Devolucoes]

measure 'Margem Lucro (%)' =
    VAR vFatLiquido = [Faturamento_Liquido]
    VAR vLucroLiquido = [Lucro_Liquido_Real]
    RETURN
    IF(
        ISBLANK(vFatLiquido) || vFatLiquido <= 0,
        0,
        DIVIDE(vLucroLiquido, vFatLiquido, 0)
    )

measure PMR_Dias =
    VAR TabPag =
        FILTER(
            fPagamentos,
            NOT(ISBLANK(fPagamentos[paid_at])) && fPagamentos[status] = "approved"
        )
    RETURN
    DIVIDE(
        SUMX(
            TabPag,
            VAR DataVenda = LOOKUPVALUE(fVendas[placed_at], fVendas[order_id], fPagamentos[order_id])
            RETURN
            IF(
                NOT(ISBLANK(DataVenda)),
                DATEDIFF(DataVenda, fPagamentos[paid_at], DAY) * fPagamentos[amount],
                0
            )
        ),
        SUMX(TabPag, fPagamentos[amount]),
        0
    )

measure Pareto_Acumulado_Devolucoes_% =
    VAR ValorAtual = [Valor_Devolucao_Produto]
    RETURN
    IF(
        ISBLANK(ValorAtual) || ValorAtual <= 0,
        BLANK(),
        VAR TabelaProdutos =
            ADDCOLUMNS(
                ALLSELECTED(dProduto[name_products]),
                "@ValorDev", [Valor_Devolucao_Produto]
            )
        VAR TotalGeral = SUMX(TabelaProdutos, [@ValorDev])
        VAR Acumulado =
            SUMX(
                FILTER(
                    TabelaProdutos,
                    [@ValorDev] >= ValorAtual
                ),
                [@ValorDev]
            )
        RETURN
        DIVIDE(Acumulado, TotalGeral, 0)
    )

measure Pedidos_Pendentes_NFe =
    VAR vPedidosPagos =
        CALCULATETABLE(
            VALUES(fVendas[order_id]),
            fVendas[status] IN {"paid", "confirmed"}
        )
    VAR vPedidosComNF =
        VALUES(fNotasFiscais[order_id])
    VAR vPedidosSemNF =
        EXCEPT(vPedidosPagos, vPedidosComNF)
    RETURN
    COUNTROWS(vPedidosSemNF)
```

### 3.5. Camada Visual PBIR & Templates (`./docs/` e `./powerbi/lh_nautical.Report/`)

O relatório possui **3 visões analíticas** com fundos dedicados em `./docs/`:

- **Estratégico** (`fundo_dashboard_lh_nautical_estrategico.jpg`) — Visão executiva de canais, rentabilidade, sazonalidade e matriz Armazéns vs. Lojas Físicas.
- **Operacional** (`fundo_dashboard_lh_nautical_operacional.jpg`) — Performance POS, auditoria de emissão de NF-e e Pareto de devoluções.
- **Faturamento** (`fundo_dashboard_lh_nautical_faturamento.jpg`) — Detalhamento de receita bruta, deduções fiscais, CMV e ciclo financeiro.

---

## 4. Como Abrir Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/Habini86/habini86.github.io.git
   ```
2. No **Power BI Desktop**, habilite em *Arquivo > Opções > Recursos de visualização* as opções **Salvar projeto do Power BI (.pbip)**, **TMDL** e **PBIR**.
3. Abra `./projects/01-lh-nautical/powerbi/lh_nautical.pbip`.
4. Para atualizar os dados localmente, ajuste o parâmetro `CaminhoPasta` no Power Query para apontar para o diretório local `./projects/01-lh-nautical/data/raw`.

---

## 5. Padrões de UX/UI & Integração na Vitrine

Este case serve de referência prática para os padrões de UX/UI e acessibilidade do portfólio:

- **Catálogo Dinâmico & Salto Direto (`#catalogo-projetos` → `#active-project`):** O card do projeto exibe categoria, título e os 2 KPIs principais (`R$ 1,13 Bi` e `R$ 302,42 Mi`), com botão **Ver detalhes** que carrega dinamicamente o case e rola até os detalhes sem rolagem manual excessiva.
- **Dobra Superior & KPIs Acima da Dobra:** Ao selecionar o case, os 4 KPIs executivos (`R$ 1,13 Bi`, `R$ 302,42 Mi`, `26,82%`, `49 Mil`) e os links discretos de auditoria (`.pbip`, `README`, `Dados Raw`, `Documentação HTML`) aparecem imediatamente antes dos 3 cards STAR concisos.
- **Palco 16:9 com Facade Executiva (`web.dev`):** O `<iframe>` do Power BI permanece suspenso até o clique no CTA único (`bg-amber-500` — **Carregar Dashboard Interativo**), exibindo antes do carregamento as 4 pílulas de KPI reais, aplicando `preconnect` sob demanda e oferecendo **Abrir Relatório em Tela Cheia** em destaque no mobile (`< 640px`).
- **Documentação HTML Bilíngue (`./docs/model-doc.html` + `./docs/model-doc.js`):** Tradução completa `PT / EN` sincronizada via `localStorage` (`habini86_bi_lang`), contraste WCAG AA (`slate-300`/`slate-400` sobre `slate-950`) e zero overflow horizontal no mobile.
