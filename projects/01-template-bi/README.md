# XX — Nome do Projeto BI

> **Vitrine interativa:** acesse o case em `https://habini86.github.io/#case/XX-nome-do-projeto` ou abra direto o relatório no Power BI Service `<link-publish-to-web>`.
> **Documentação HTML do modelo:** `https://habini86.github.io/projects/XX-nome-do-projeto/docs/model-doc.html`

---

## 1. Sobre o Negócio e os Dados

- **Quem é a empresa:** explique em 2 ou 3 linhas o ramo da empresa, o que vende ou opera e quem toma decisões usando o painel no dia a dia.
- **Como opera:** descreva os canais, filiais, centros de distribuição ou áreas envolvidas e a participação aproximada de cada canal no resultado.
- **O que há na base:** informe quantos arquivos ou tabelas foram integrados, qual é o recorte histórico de datas e o volume aproximado de pedidos, clientes ou registros.

---

## 2. O Contexto, Como Construí e O Que Descobri

Escreva sempre em primeira pessoa, com verbos de ação, arredondando percentuais na narrativa, sem usar parênteses explicativos no texto corrido e adotando vocabulário direto de negócio como `queda` ou `menor movimento` no lugar de termos literais de gráfico como `vale`:

- **O Contexto:** qual gargalo operacional, fiscal ou de rentabilidade impedia uma visão única antes do painel.
- **Como Construí:** o que você validou em Python, SQL ou Power Query M e como modelou o Star Schema e versionou o projeto `.pbip` em TMDL e PBIR.
- **O Que Descobri:** quais números principais consolidou, quanto sobra de margem ou caixa e qual ação prática os dados revelaram.

---

## 3. Perguntas Que o Painel Responde

Para cada página configurada no relatório PBIR, registre a pergunta de negócio, a descoberta direta e a linha de análise usada para chegar ao número:

### Página 1 — Nome da Aba
- **Pergunta principal:** qual pergunta executiva ou financeira abre esta página?
- **Descoberta:** entregue o resultado concreto encontrado nos dados logo de saída.
- **Como analisei:** explique quais métricas, dimensões e curvas foram cruzadas para responder à pergunta.

### Página 2 — Nome da Aba
- **Pergunta principal:** qual pergunta operacional, fiscal ou comercial orienta esta visão?
- **Descoberta:** destaque o gargalo, padrão semanal ou ranking revelado pelo relatório.
- **Como analisei:** descreva o critério de comparação, filtro ou classificação aplicado no modelo.

---

## 4. Indicadores Conferidos no Modelo

| Indicador | Valor | Medida Principal em `_Medidas.tmdl` |
| :--- | :--- | :--- |
| **Faturamento Bruto** | `R$ X,XX Mi` | `Faturamento_Bruto` |
| **Faturamento Líquido** | `R$ X,XX Mi` | `Faturamento_Liquido` |
| **Lucro Líquido Real** | `R$ X,XX Mi` | `Lucro_Liquido_Real` |
| **Margem Líquida Real** | `XX,XX%` | `Margem Lucro %` |

---

## 5. Arquitetura e Engenharia de Dados

### 5.1. Bases Brutas em `./data/raw/`
- Armazene as bases `.csv` ou `.xlsx` originais em `./data/raw/` e consuma pelo Power Query via **Conector Web do GitHub Raw**, dispensando Gateway local no Power BI Service:
  - `https://raw.githubusercontent.com/Habini86/habini86.github.io/main/projects/XX-nome-do-projeto/data/raw/<arquivo>.csv`
- Liste aqui os principais arquivos por domínio, por exemplo comercial, catálogo, operações ou estoque.

### 5.2. Pipeline Python e Análise Exploratória em `./scripts/`
- Versione em `./scripts/` o script principal de tratamento e auditoria — a partir do modelo `./scripts/etl_template.py` — mantendo nas primeiras linhas uma docstring clara explicando exatamente o papel do código na preparação ou validação dos dados.
- Caso utilize notebooks exploratórios `.ipynb` ou consultas SQL, documente o fluxo executado sem manter artefatos pesados ou credenciais.

### 5.3. Modelagem Dimensional em `./powerbi/<nome_projeto>.pbip`
- **Power Query M:** tipagem explícita, padronização de chaves e ingestão parametrizada em `./powerbi/`.
- **Star Schema:** documente o relacionamento `1:N` unidirecional das dimensões para as tabelas fato conforme `definition/relationships.tmdl`:

```mermaid
erDiagram
    dCalendario ||--o{ fVendas : "Date -> created_at"
    dProdutos ||--o{ fVendas : "id_produto"
    dClientes ||--o{ fVendas : "id_cliente"
```

### 5.4. Catálogo Completo das Medidas DAX em `_Medidas.tmdl`

Separe as medidas entre KPIs exibidos diretamente nos visuais, medidas auxiliares usadas em cálculos terceiros, formatação dinâmica e apoio analítico:

| Medida | Pasta | Papel | O Que Alimenta ou Resolve |
| :--- | :--- | :--- | :--- |
| `Faturamento_Liquido` | `01 - DRE e Margem` | Exibida no painel | Base para `Lucro_Liquido_Real` e `Margem Lucro %` |
| `CMV_Total` | `01 - DRE e Margem` | Auxiliar de cálculo | Deduzida para calcular `Lucro_Liquido_Real` |
| `Status_Semaforo` | `02 - Dashboard` | Rótulo e cor dinâmica | Texto e cor condicional em cartões executivos |
| `Status_Auditoria` | `02 - Dashboard` | Apoio analítico | Sinaliza registros pendentes em tabelas de inspeção |

Exemplo de registro literal extraído de `_Medidas.tmdl`:

```dax
measure Faturamento_Liquido =
    [Faturamento_Bruto] - [Impostos_Vendas] - [Total_Devolucoes]
```

---

## 6. Como Abrir Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/Habini86/habini86.github.io.git
   ```
2. No **Power BI Desktop**, habilite em *Arquivo > Opções > Recursos de visualização* as opções **Salvar projeto do Power BI**, **TMDL** e **PBIR**.
3. Abra `./projects/XX-nome-do-projeto/powerbi/<nome_projeto>.pbip`.
4. Se o projeto usar parâmetro de pasta local no Power Query, aponte-o para `./projects/XX-nome-do-projeto/data/raw` antes de atualizar os dados.

---

## 7. Checklist de Integração na Vitrine Web (Sistema Híbrido)

1. **Miniatura da Home:** exporte a página principal do relatório em alta nitidez, redimensione para `1280px` de largura com qualidade JPEG `95` e salve em `assets/img/thumbs/XX-nome-do-projeto.jpg`.
2. **Previews do Palco 16:9:** extraia as páginas do relatório a partir do PDF em `2400px` de largura e salve em `docs/preview_<aba>.jpg`.
3. **Documentação Técnica HTML:** personalize `docs/model-doc.html` e `docs/model-doc.js` ajustando os links diretos no GitHub para `relationships.tmdl` e `_Medidas.tmdl`.
4. **Cadastro em `assets/js/projects-data.js`:** registre `id`, `slug`, `category`, pilares macro em `tools`, `businessContext`, `storytelling`, `questions`, `thumbPath`, `previews`, `modelDocUrl`, `scriptUrl` e `iframeUrl`.
5. **Regra do Sistema Híbrido:** mantenha a casca HTML fixa dentro do Design System do portfólio e adapte a paleta e os visuais do novo painel Power BI ao setor de negócio analisado.
