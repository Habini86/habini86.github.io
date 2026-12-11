# 01 — Template Padrão de Projeto BI (`01-template-bi`)

Documentação técnica e executiva estruturada para auditoria rápida por Tech Leads, Gestores e Recrutadores.

---

## 1. Contexto & Problema de Negócio

- **Objetivo:** Descreva em 2–3 linhas a dor operacional ou estratégica que originou este painel (ex.: consolidação manual de planilhas, falta de visibilidade de margem ou SLA).
- **Público-alvo:** Diretoria, Gerência Comercial / Operações / Financeiro.
- **Perguntas-chave respondidas:** Liste de 3 a 4 decisões que o relatório destrava.

---

## 2. Arquitetura de Dados & ETL

- **Origem (`data/raw/`):** Bases brutas em `.xlsx` / `.csv` versionadas neste repositório e consumidas diretamente pelo Power Query via **Conector Web (GitHub Raw)**, eliminando a necessidade de Gateway local no Power BI Service:
  - `https://raw.githubusercontent.com/Habini86/habini86.github.io/main/projects/01-template-bi/data/raw/<arquivo>.xlsx`
- **Camada de Tratamento (`scripts/` e Power Query M):**
  - Tipagem estrita, remoção de duplicidades, padronização de datas e desnormalização controlada na origem antes da carga no modelo tabular.
  - Scripts auxiliares SQL, Python ou snippets `.pq` ficam armazenados em `./scripts/`.

---

## 3. Modelagem Dimensional (Star Schema)

- Arquitetura **Star Schema** com relacionamentos `1:N` unidirecionais (`Dimensões -> Fato`) e tabela calendário (`dCalendario`) dedicada para Time Intelligence.
- Prints do diagrama de relacionamentos ou documentação gerada pelo *PBI Doc Generator* devem ser salvos em `./docs/`.

```mermaid
erDiagram
    dCalendario ||--o{ fVendas : "DataPedido"
    dProdutos ||--o{ fVendas : "IdProduto"
    dClientes ||--o{ fVendas : "IdCliente"
```

---

## 4. Principais Medidas DAX

As definições completas das tabelas e medidas em formato **TMDL** ficam versionadas e auditáveis em `./powerbi/*.SemanticModel/definition/tables/`.

| Medida | Regra de Negócio | Objetivo |
| :--- | :--- | :--- |
| `Receita Líquida` | `SUM(fVendas[ValorLiquido])` | Faturamento efetivo após deduções |
| `Margem Bruta %` | `DIVIDE([Lucro Bruto], [Receita Líquida])` | Rentabilidade sobre vendas |
| `YoY %` | `DIVIDE([Receita Líquida] - [Receita LY], [Receita LY])` | Comparação anual via `SAMEPERIODLASTYEAR` |

---

## 5. Como Abrir Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/Habini86/habini86.github.io.git
   ```
2. No **Power BI Desktop**, habilite os recursos de visualização **Salvar projeto do Power BI (.pbip)**, **TMDL** e **PBIR** em *Arquivo > Opções > Recursos de visualização*.
3. Abra o arquivo `.pbip` dentro de `./powerbi/` para inspecionar modelo, scripts M e medidas DAX localmente.
