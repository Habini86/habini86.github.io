# XX — Nome do Projeto BI

> **Vitrine interativa:** enlace para o case em `https://habini86.github.io/#case/XX-nome-do-projeto` e para o relatório publicado no Power BI Service.

---

## 1. Sobre o Negócio e os Dados

- **O Negócio:** explique em 2 ou 3 linhas o que a empresa vende ou opera, quais canais existem e quem usa este painel no dia a dia.
- **A Base de Dados:** descreva quantos arquivos ou tabelas foram integrados, qual é o recorte de datas e o volume aproximado de registros.

---

## 2. O Contexto, Como Construí e O Que Descobri

Escreva em primeira pessoa, com verbos de ação e sem parênteses explicativos no texto corrido:

- **O Contexto:** qual gargalo operacional ou dúvida financeira existia antes do painel.
- **Como Construí:** o que você tratou em Python, SQL ou Power Query M e como estruturou o Star Schema e o projeto `.pbip`.
- **O Que Descobri:** quais números principais consolidou, arredondando percentuais na narrativa, e qual decisão prática os dados revelaram.

---

## 3. Perguntas Que o Painel Responde

Para cada página do relatório PBIR, registre a pergunta de negócio e os visuais construídos:

- **Página 1:** pergunta principal respondida e quais gráficos, matrizes ou cartões respondem a ela.
- **Página 2:** pergunta principal respondida e quais indicadores dão suporte à decisão.

---

## 4. Arquitetura de Dados e ETL

- **Origem em `data/raw/`:** bases brutas `.csv` ou `.xlsx` versionadas no repositório e consumidas pelo Power Query via **Conector Web do GitHub Raw**, dispensando Gateway local no Power BI Service:
  - `https://raw.githubusercontent.com/Habini86/habini86.github.io/main/projects/XX-nome-do-projeto/data/raw/<arquivo>.xlsx`
- **Camada de Tratamento em `scripts/` e Power Query M:** tipagem explícita, padronização de chaves e scripts auxiliares SQL ou Python armazenados em `./scripts/`.

---

## 5. Modelagem em Star Schema

Arquitetura **Star Schema** com relacionamentos `1:N` unidirecionais das dimensões para as tabelas fato e tabela `dCalendario` dedicada.

```mermaid
erDiagram
    dCalendario ||--o{ fVendas : "DataPedido"
    dProdutos ||--o{ fVendas : "IdProduto"
    dClientes ||--o{ fVendas : "IdCliente"
```

---

## 6. Principais Medidas DAX

As definições completas das tabelas e medidas em formato **TMDL** ficam versionadas em `./powerbi/*.SemanticModel/definition/tables/`.

| Medida | Pergunta que Resolve | Objetivo no Negócio |
| :--- | :--- | :--- |
| `Receita Líquida` | Quanto sobra após deduções? | Faturamento efetivo sem impostos e devoluções |
| `Margem Real %` | Qual é a rentabilidade líquida? | Percentual de lucro sobre a receita líquida |
| `YoY %` | O resultado cresceu frente ao ano anterior? | Comparação anual com `SAMEPERIODLASTYEAR` |

---

## 7. Como Abrir Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/Habini86/habini86.github.io.git
   ```
2. No **Power BI Desktop**, habilite **Salvar projeto do Power BI**, **TMDL** e **PBIR** em *Arquivo > Opções > Recursos de visualização*.
3. Abra o arquivo `.pbip` dentro de `./powerbi/` para inspecionar modelo, scripts M e medidas DAX localmente.
