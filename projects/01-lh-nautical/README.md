# 01 — LH Nautical: Margem Real, Canais e Ciclo Financeiro

> **Vitrine interativa:** acesse o case em [habini86.github.io](https://habini86.github.io/#case/01-lh-nautical) ou abra direto o relatório no [Power BI Service](https://app.powerbi.com/view?r=eyJrIjoiMmEzYjNiYzAtNDJmOS00NTE3LWE2MDctY2Q0OGQzYmQ3MDA4IiwidCI6ImJmYWNkMWU0LWM1M2EtNGEzNS04NTlmLTVhZjdmNDkwZjc2OSJ9&pageName=73cdb22a7d08270352b1).
> **Documentação HTML do modelo:** [habini86.github.io/projects/01-lh-nautical/docs/model-doc.html](https://habini86.github.io/projects/01-lh-nautical/docs/model-doc.html)

---

## 1. Sobre o Negócio e os Dados

- **Quem é a empresa:** a **LH Nautical** é uma rede brasileira de varejo e distribuição de equipamentos náuticos. O catálogo cobre **14 categorias** — entre elas Motores, Eletrônica Náutica, Equipamentos, Velas, Âncoras, Hélices, Coletes Salva-Vidas, Pesca, Acessórios de Convés, Iluminação, Pintura Marítima, Manutenção, Cabos e Segurança — com **12 marcas** como Yamaha Marine, Mercury Marine, Garmin, Raymarine e Volvo Penta.
- **Como opera:** atende clientes pessoa física e jurídica através do **e-commerce**, que concentra **70% da receita bruta**, e de vendas de **balcão/POS**, que respondem pelos **30%** restantes. Ambos os canais são operados tanto pelos **3 armazéns regionais** (**50,95%** da receita líquida) quanto pelas **3 lojas físicas** (**49,05%** da receita líquida).
- **O que há na base:** trabalhei sobre **24 arquivos CSV** exportados do ERP cobrindo **7 anos de 2020 a 2026**. Os dados reúnem **49 mil pedidos**, **810 mil itens vendidos**, **500 produtos em 1.009 variantes**, **2 mil clientes**, **25 fornecedores**, além de pagamentos, notas fiscais, pedidos de compra, recebimentos, estoque e devoluções.

---

## 2. O Contexto, Como Construí e O Que Descobri

- **O Contexto:** as vendas digitais e de balcão ficavam em tabelas separadas do ERP sem cruzar automaticamente impostos de ICMS e IPI, devoluções concluídas e custo dos produtos vendidos. Sem essa amarração, não havia clareza sobre a margem real por canal e unidade nem visibilidade sobre pedidos pagos que seguiam sem nota fiscal emitida.
- **Como Construí:** validei o esquema e o volume dos 24 CSVs em Python com DuckDB e PostgreSQL, estruturei a ingestão parametrizada em Power Query M e modelei um **Star Schema com 8 dimensões, 9 tabelas fato e 42 relacionamentos** no Power BI. Escrevi **25 medidas DAX** para DRE real, prazos ponderados de caixa e auditoria fiscal, versionando todo o projeto no Git em formato `.pbip` com TMDL e PBIR.
- **O Que Descobri:** consolidei **R$ 1,13 Bi de receita líquida** e **R$ 302,42 Mi de lucro líquido** com margem de **26,82%**, identificando forte alta no quarto trimestre acima da **média mensal acumulada dos 7 anos de R$ 94 Mi**. Na operação fiscal, expus **7.335 pedidos pagos ou confirmados** (**17,59%**) ainda pendentes de emissão de NF-e frente a **34.365 pedidos com registro em `fNotasFiscais`**, além de **777 devoluções concluídas**.

---

## 3. Perguntas Que o Painel Responde

### Página Estratégico
- **Pergunta principal:** quanto sobra de lucro real, qual canal puxa a receita e existe sazonalidade?
- **Descoberta:** o lucro líquido soma **R$ 302,42 Mi** com margem estável de **26,82%** nas 6 unidades. O e-commerce gera **70%** da receita e a demanda acompanha a sazonalidade náutica, com pico no verão entre dezembro e janeiro e menor movimento em julho.
- **Como analisei:** cruzei receita bruta, ICMS, IPI, devoluções concluídas e CMV na curva mensal acumulada dos 7 anos e na matriz entre armazéns e lojas físicas.

### Página Operacional
- **Pergunta principal:** onde estão os gargalos de NF-e, quais dias vendem mais e quem são os clientes mais fiéis?
- **Descoberta:** **17,59%** dos pedidos pagos ou confirmados, somando **7.335 pedidos**, estão sem NF-e emitida, gargalo recorrente até 2026. No balcão, quarta, sexta e sábado lideram o faturamento diário, e os 10 clientes mais fiéis compram nas **14 categorias** com ticket acima de **R$ 36,5 mil**.
- **Como analisei:** comparei pedidos pagos ou confirmados com notas fiscais emitidas e registradas em `fNotasFiscais`, medi a média diária presencial por dia da semana e ranqueei clientes por variedade de categorias.

### Página Faturamento
- **Pergunta principal:** o que mais pesa na DRE, quais categorias lideram e o caixa fecha antes dos fornecedores?
- **Descoberta:** impostos consomem **21%** da receita bruta, enquanto devoluções concluídas ficam em **0,5%**. Hélices lideram a receita líquida com **R$ 107 Mi** e o ciclo financeiro fecha com **32 dias de folga no caixa**, recebendo em **0,5 dia** e pagando fornecedores em **32,8 dias**.
- **Como analisei:** abri a DRE por unidade e categoria e calculei a diferença entre o prazo médio de recebimento em **0,5 dia** e o pagamento a fornecedores em **32,8 dias**.

---

## 4. Indicadores Conferidos no Modelo

| Indicador | Valor | Medida Principal em `_Medidas.tmdl` |
| :--- | :--- | :--- |
| **Faturamento Bruto** | `R$ 1,44 Bi` | `Faturamento_Bruto` |
| **Faturamento Líquido** | `R$ 1,13 Bi` | `Faturamento_Liquido` |
| **Lucro Líquido Real** | `R$ 302,42 Mi` | `Lucro_Liquido_Real` |
| **Margem Líquida Real** | `26,82%` | `Margem Lucro (%)` |
| **Pedidos** | `49 mil` | `Total_Pedidos` |
| **Itens Vendidos** | `810 mil` | `Qtd_Itens_Vendidos` |
| **Ticket Médio** | `R$ 29,33 mil` | `Ticket_Medio` |
| **Clientes Ativos** | `2 mil` | `Clientes_Ativos` |
| **Notas Fiscais Emitidas** | `34.365` | `Pedidos_Com_NFe` |
| **Pedidos Pendentes de NF-e** | `7.335` | `Pedidos_Pendentes_NFe` |

---

## 5. Arquitetura e Engenharia de Dados

### 5.1. Bases Brutas em `./data/raw/`
Conjunto de **24 arquivos `.csv`**, todos abaixo de 10 MB, refletindo o ERP da LH Nautical:
- **Comercial e Fiscal:** `orders.csv`, `order_items.csv`, `customers.csv`, `addresses.csv`, `payments.csv`, `fiscal_invoices.csv`, `returns.csv`, `return_items.csv`.
- **Produtos e Catálogo:** `products.csv`, `product_variants.csv`, `brands.csv`, `categories.csv`, `attributes.csv`, `variant_attribute_values.csv`, `product_suppliers.csv`.
- **Operações, Compras e Estoque:** `locations.csv`, `employees.csv`, `suppliers.csv`, `purchase_orders.csv`, `purchase_order_items.csv`, `goods_receipts.csv`, `goods_receipt_items.csv`, `stock_levels.csv`, `stock_movements.csv`.

### 5.2. Pipeline Python e Análise Exploratória em `./scripts/`
O script [scripts/etl_lh_nautical.py](https://github.com/Habini86/habini86.github.io/blob/main/projects/01-lh-nautical/scripts/etl_lh_nautical.py) e o notebook [scripts/indicium.ipynb](https://github.com/Habini86/habini86.github.io/blob/main/projects/01-lh-nautical/scripts/indicium.ipynb) cobrem:
1. Análise exploratória via SQL no **DuckDB** sobre `orders.csv`.
2. Inferência automática de tipos SQL para geração de DDL **PostgreSQL**.
3. Carga e checagem de integridade das tabelas no banco relacional.
4. Consultas analíticas de perfil de clientes, série temporal, previsão de demanda e recomendação de produtos.
5. Geração programática dos fundos visuais usados nas três páginas em `./docs/`.

### 5.3. Modelagem Dimensional em `./powerbi/lh_nautical.pbip`
- **Power Query M:** ingestão parametrizada via `CaminhoPasta` e `00_Base_Arquivos` com `Folder.Files` e `Csv.Document` em UTF-8.
- **Star Schema e Relacionamentos:** **8 Dimensões** conectadas a **9 Tabelas Fato** (`fRecebimentos` marcada como `IsHidden`), totalizando **42 relacionamentos unidirecionais (`*:1`)** em `definition/relationships.tmdl`: **30 ativos** e **12 inativos** em datas secundárias de `dCalendario[Date]` (`placed_at`, `paid_at`, `expected_delivery_at`, `received_at`, `occurred_at`, `updated_at`), evitando ambiguidade e prontos para `USERELATIONSHIP`. O `Auto Time Intelligence` está desativado (`__PBI_TimeIntelligenceEnabled = 0`) e `dCalendario` cobre **2020–2027** (`2.922` dias) porque `MAX(fPagamentos[paid_at])` alcança `2027-01-01`.
- **Nota de propagação de filtro unidirecional:** o relacionamento `fPagamentos -> dPedido <- fVendas` não propaga filtro de meio de pagamento para `[Faturamento_Bruto]` sem `TREATAS` (o que repete o total nos 6 meios no visual de rosca atual em vez do mix real de `payments.csv`). Na mesma lógica, `fVendas[channel_traduzido]` não filtra `fDevolucoes`, explicando `70,46% / 29,54%` no donut do relatório frente aos `70,17% / 29,83%` líquidos reais. Em `fVendas.tmdl` há ainda a medida residual `Medida`, fora de `_Medidas.tmdl`.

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

### 5.4. Catálogo Completo das 25 Medidas DAX em `_Medidas.tmdl`

Organizei as **25 medidas** do modelo em **5 pastas** separando KPIs exibidos diretamente nos visuais, medidas auxiliares que alimentam cálculos terceiros e medidas de formatação dinâmica e auditoria:

| Medida | Pasta | Papel | O Que Alimenta ou Resolve |
| :--- | :--- | :--- | :--- |
| `Faturamento_Bruto` | `01 - DRE & Margem Real` | Exibida no painel | Base para `Faturamento_Liquido` e `Ticket_Medio` |
| `Impostos_Vendas` | `01 - DRE & Margem Real` | Exibida no painel | Deduzida em `Faturamento_Liquido` |
| `Total_Devolucoes` | `01 - DRE & Margem Real` | Exibida no painel | Deduzida em `Faturamento_Liquido` |
| `Faturamento_Liquido` | `01 - DRE & Margem Real` | Exibida no painel | Base para `Lucro_Liquido_Real` e `Margem Lucro (%)` |
| `CMV_Total` | `01 - DRE & Margem Real` | Auxiliar de cálculo | Deduzida para calcular `Lucro_Liquido_Real` |
| `Lucro_Liquido_Real` | `01 - DRE & Margem Real` | Exibida no painel | Numerador de `Margem Lucro (%)` |
| `Margem Lucro (%)` | `01 - DRE & Margem Real` | Exibida no painel | Rentabilidade líquida sobre vendas |
| `PMR_Dias` | `02 - Prazos Médios Ponderados (Fluxo de Caixa)` | Exibida no painel | Compõe `Diferenca_Fluxo_Caixa_Dias` |
| `PMPF_Dias` | `02 - Prazos Médios Ponderados (Fluxo de Caixa)` | Exibida no painel | Compõe `Diferenca_Fluxo_Caixa_Dias` |
| `Diferenca_Fluxo_Caixa_Dias` | `02 - Prazos Médios Ponderados (Fluxo de Caixa)` | Exibida no painel | Alimenta `Status_Ciclo_Financeiro` e `Cor_Ciclo_Financeiro` |
| `Media_Vendas_Diaria_Real` | `03 - Operacional POS & Auditoria ERP` | Exibida no painel | Média diária de itens vendidos no período |
| `Status_Auditoria_ERP` | `03 - Operacional POS & Auditoria ERP` | Apoio analítico | Sinaliza pedidos pagos sem NF-e em tabelas de detalhe |
| `Valor_Devolucao_Produto` | `04 - Curva de Pareto (Devoluções)` | Auxiliar de cálculo | Base para calcular `Pareto_Acumulado_Devolucoes_%` |
| `Pareto_Acumulado_Devolucoes_%` | `04 - Curva de Pareto (Devoluções)` | Apoio analítico | Concentração acumulada de devoluções por produto |
| `Total_Pedidos` | `05 - Dashboard` | Exibida no painel | Denominador de `Ticket_Medio` |
| `Ticket_Medio` | `05 - Dashboard` | Exibida no painel | Valor médio bruto por pedido |
| `Qtd_Itens_Vendidos` | `05 - Dashboard` | Exibida no painel | Volume físico total vendido |
| `Clientes_Ativos` | `05 - Dashboard` | Exibida no painel | Clientes únicos no recorte selecionado |
| `Status_Ciclo_Financeiro` | `05 - Dashboard` | Rótulo e cor dinâmica | Texto explicativo no cartão de ciclo financeiro |
| `Cor_Ciclo_Financeiro` | `05 - Dashboard` | Rótulo e cor dinâmica | Cor condicional no cartão de ciclo financeiro |
| `Media_Vendas_Dia_Semana_POS` | `05 - Dashboard` | Exibida no painel | Faturamento médio diário nas lojas por dia da semana |
| `Pedidos_Pendentes_NFe` | `05 - Dashboard` | Exibida no painel | Pedidos pagos ou confirmados sem NF-e |
| `Pedidos_Com_NFe` | `05 - Dashboard` | Exibida no painel | Pedidos pagos ou confirmados com NF-e |
| `% Pedidos Com NF-e` | `05 - Dashboard` | Apoio analítico | Cobertura de emissão fiscal sobre pedidos |
| `Diversidade_Categorias` | `05 - Dashboard` | Exibida no painel | Quantidade de categorias distintas por cliente |

Abaixo estão cinco fórmulas centrais extraídas literalmente do arquivo `_Medidas.tmdl`:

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

---

## 6. Como Abrir Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/Habini86/habini86.github.io.git
   ```
2. No **Power BI Desktop**, habilite em *Arquivo > Opções > Recursos de visualização* as opções **Salvar projeto do Power BI**, **TMDL** e **PBIR**.
3. Abra `./projects/01-lh-nautical/powerbi/lh_nautical.pbip`.
4. Para atualizar os dados na sua máquina, ajuste o parâmetro `CaminhoPasta` no Power Query apontando para a pasta local `./projects/01-lh-nautical/data/raw`.

---

## 7. Integração na Vitrine Web

- **Miniatura na Home e Atalhos Diretos:** o card da Home exibe a miniatura da tela Estratégico em `assets/img/thumbs/01-lh-nautical.jpg` com `loading="lazy"`, enquanto o topo do case oferece o botão âncora **`Ver Telas do Painel`** e o link direto **`Script Python`** apontando para `scripts/etl_lh_nautical.py`.
- **Tags Macro e Foco em Negócio:** o case exibe apenas pilares macro `Power BI`, `Python` e `Star Schema`, priorizando na página inicial do projeto o bloco **Sobre o Negócio e os Dados**, os cards **O Contexto**, **O Trabalho Feito** e **O Que Descobri**, além dos 3 cards de **Perguntas Que o Painel Responde** entregando diretamente as descobertas reais.
- **Bastidores Técnicos com Links Diretos TMDL:** logo abaixo das perguntas, o bloco de destaque **Bastidores Técnicos** direciona para `./docs/model-doc.html`, onde ficam links diretos no GitHub para `relationships.tmdl` e `_Medidas.tmdl`, a linha de raciocínio por aba, o diagrama dimensional e o acordeão exclusivo das 5 pastas DAX com auto-scroll.
- **Palco 16:9 com Preview em 3 Abas:** antes do clique em **`Carregar Dashboard Interativo`**, o palco exibe as 3 telas reais em abas **`Estratégico`**, **`Operacional`** e **`Faturamento`** e, ao carregar o Power BI ao vivo, compensa dinamicamente a barra inferior do Power BI Service evitando faixas brancas nas laterais em qualquer zoom.
- **Sincronização Bilíngue e de Tema:** `./docs/model-doc.html` e `./docs/model-doc.js` compartilham idioma e tema Carvão e Âmbar ou Papel Quente e Mostarda com a vitrine via `localStorage`.
