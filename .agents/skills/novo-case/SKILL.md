---
name: novo-case
description: >-
  Workflow obrigatório para publicar um novo case de Business Intelligence em
  projects/<slug>/ neste portfólio (Habini86), garantindo auditoria 1:1 contra
  .pbip/.tmdl/.pbir, paridade bilíngue PT-BR/EN nas Camadas 1 e 2, README
  sincronizado e QA responsivo via look.mjs em 1440px, 390px e 320px.
---

# Novo Case de BI — Workflow Obrigatório

Sempre que o usuário pedir para adicionar, publicar ou documentar um novo case em `projects/<slug>/`, execute os **5 passos abaixo em ordem**. Respeite integralmente `.agents/rules/portfolio-padrao.md` e `.agents/rules/architecture-and-maintenance.md`.

**Premissa fixa:** nunca altere `.pbip`, `.pbir`, `.tmdl`, scripts Python ou bases `data/raw/` sem pedido explícito do usuário, e nunca invente números, nomes de colunas ou resultados.

---

## Passo 1 — Auditoria Real (Fonte Única da Verdade)

Antes de escrever qualquer linha de texto em HTML, JS ou Markdown, inspecione todos os artefatos reais de `projects/<slug>/`:

1. **Modelo semântico (`.SemanticModel/definition/`):**
   - `model.tmdl`: confirme `__PBI_TimeIntelligenceEnabled` (`0` ou `1`), cultura e lista de tabelas.
   - `relationships.tmdl`: conte relacionamentos **ativos** e **inativos**, direção de filtro e colunas exatas `fromColumn` / `toColumn`.
   - `tables/*.tmdl`: confirme nomes literais (capitalização, prefixos, acentos), grão de cada tabela fato, colunas calculadas, origem Power Query M (CSV/XLSX/Web/`Table.FromRows`) e tabelas ocultas (`IsHidden`).
   - `_Medidas.tmdl` ou `_medidas.tmdl`: extraia contagem total, nomes literais (ex.: `Margem Lucro (%)`), strings literais de `displayFolder` e expressões DAX exatas. Verifique também se há medidas residuais fora da tabela de medidas.
2. **Relatório PBIR (`.Report/definition/pages/`):**
   - Mapeie quais medidas estão efetivamente usadas em visuais, tooltips ou formatação condicional para atribuir corretamente o papel (`visual`, `helper`, `format`, `audit`).
   - Verifique travas de propagação de filtro unidirecional entre tabelas fato que compartilham dimensão (`fA -> dShared <- fB`) e identifique se algum gráfico repete totais ou diverge da base bruta por falta de `TREATAS` ou filtro cruzado.
3. **Bases e scripts (`data/raw/` e `scripts/`):**
   - Recalcule KPIs, percentuais, médias, datas mínimas/máximas e desvios diretamente a partir dos dados reais.
   - Só cite scripts, SQL, DuckDB, PostgreSQL ou notebooks que existam em `projects/<slug>/scripts/`.

---

## Passo 2 — Camada 1: Vitrine Executiva (`assets/js/projects-data.js`)

Cadastre o novo objeto no array `window.PORTFOLIO_CONFIG.projects` com **paridade total `pt`/`en`**:

- **Foco:** RH, recrutadores e gestores de negócio (leitura em menos de 10 segundos).
- **Skills de escrita obrigatórias:** `.agents/rules/portfolio-padrao.md`, `copy-editing`, `taste-copywriting` e `humanizer`.
- **Estrutura editorial:**
  - Primeira pessoa ativa em PT-BR e EN (`estruturei, cruzei, modelei, identifiquei` / `I structured, I cross-checked, I modeled, I flagged`).
  - Fluxo obrigatório: **Problema** (`storytelling.context`) → **Método** (`storytelling.solution` e `questions[].reasoning`) → **Resultado** (`storytelling.findings` e `questions[].answer`).
  - Explique o negócio antes dos números.
  - Formatação numérica localizada (`pt`: `R$ 1,13 Bi`, `26,82%`, `191.695`; `en`: `R$ 1.13B`, `26.82%`, `191,695`).
  - Sem código DAX, Power Query M ou listas de chaves TMDL na Camada 1.
  - Sem parênteses explicativos em texto corrido, sem `vale` (prefira `queda` ou `menor movimento`), sem travessões dramáticos, sem gerúndios conclusivos pendurados (`comprovando...`, `proving...`) e sem clichês de IA.
- **Mídia e links:**
  - Use apenas caminhos relativos explícitos (`./assets/img/thumbs/<slug>.jpg`, `./projects/<slug>/docs/...`).
  - Deixe `scriptUrl: ''` se o case não tiver script Python versionado.
  - Use `accent` apenas entre `'gold'`, `'emerald'`, `'amber'` e `'slate'`.
- **Miniatura e previews:** confirme que `thumbPath` e todas as entradas de `previews[]` existem no disco e correspondem às páginas reais do relatório.

---

## Passo 3 — Camada 2: Detalhamento Técnico (`projects/<slug>/docs/`)

1. **Copie a base atualizada do template:**
   - `projects/01-template-bi/docs/model-doc.html` → `projects/<slug>/docs/model-doc.html`
   - `projects/01-template-bi/docs/model-doc.js` → `projects/<slug>/docs/model-doc.js`
2. **Ajuste referências em `model-doc.html`:**
   - Substitua `XX-nome-do-projeto` e `<nome_projeto>` pelos caminhos e slug reais.
   - Mantenha todos os caminhos relativos `../../../assets/...` e `../../../index.html#case/<slug>`.
   - Preserve intactos: skip link `sr-only`, hierarquia semântica `h1/h2/h3`, botão `PT / EN` com contraste `text-accent-link` / `text-ink-secondary`, `flex-wrap` no header, tabela TMDL com `min-w-[620px]` e `min-w-[160px] max-w-[240px]` na coluna `Tabela`, e acordeões DAX sem `truncate` rígido.
3. **Preencha `I18N.pt` e `I18N.en` em `model-doc.js` (`google-developer-docs` + `humanizer`):**
   - Voz ativa em 1ª pessoa de engenharia (sem metatexto como `Neste documento mostro como...` ou `Here I document how...`).
   - `structureIntro`: explique a estratégia de tempo (`__PBI_TimeIntelligenceEnabled`), total de relacionamentos ativos/inativos, dimensão compartilhada, decisão por `USERELATIONSHIP`/`TREATAS`/`CROSSFILTER` e qualquer limitação real de propagação unidirecional.
   - `tables[]`: indique o grão de cada tabela fato, relacionamentos ativos e inativos exatos, colunas calculadas relevantes e se a tabela está oculta (`IsHidden`).
   - `measureGroups[]`: preserve nomes literais de medidas e códigos DAX exatos de `_Medidas.tmdl`/`_medidas.tmdl`. Use os nomes literais de `displayFolder` em PT (caso agrupe duas pastas similares em um acordeão, documente explicitamente a pasta literal em `daxSectionIntro` e no `why` das medidas afetadas).
   - No campo `why` de cada medida, explique a **decisão técnica real** (granularidade de `SUMX`, `RELATED` em `*:1`, `LOOKUPVALUE` vs `USERELATIONSHIP`, propagação via `TREATAS`, `CROSSFILTER` escopado em `CALCULATE`, `ALLSELECTED` com `SortByColumn`, guarda `SELECTEDVALUE`, horizonte real de `dCalendario`).

---

## Passo 4 — Paridade Documental (`projects/<slug>/README.md`)

Gere ou atualize `projects/<slug>/README.md` com **100% de paridade** contra os arquivos `.tmdl`, a Camada 1 e a Camada 2:

1. Contexto do negócio e dados (separando claramente canal de venda de tipo de unidade, quando aplicável).
2. Narrativa *Contexto → Como Construí → O Que Descobri*.
3. *Perguntas Que o Painel Responde* alinhadas 1:1 com `projects-data.js` e `model-doc.js`.
4. Tabela *Indicadores Conferidos no Modelo* com valor exato e medida principal no `.tmdl`.
5. Arquitetura técnica: bases em `data/raw/`, scripts existentes (se houver), estratégia M/DAX, diagrama ER em Mermaid fiel a `relationships.tmdl` (indicando ativos/inativos e notas de propagação unidirecional) e catálogo completo de medidas DAX com nomes literais e `displayFolder`s.
6. Instruções de abertura local do `.pbip` e seção de integração na vitrine web.

---

## Passo 5 — QA Obrigatório (Paridade + `look.mjs`)

1. **Cache-busting (`?v=`):** atualize `?v=YYYYMMDD` nos `<link>` e `<script>` modificados em `index.html` e `projects/<slug>/docs/model-doc.html`.
2. **Checagens automáticas de sintaxe e paridade:**
   - Rode `node --check assets/js/projects-data.js` e `node --check projects/<slug>/docs/model-doc.js`.
   - Valide paridade de chaves entre `pt` e `en` e conferência exata de nomes de medidas e contagens contra `_Medidas.tmdl`/`_medidas.tmdl`.
3. **QA visual e responsivo no navegador (`look.mjs`):**
   Execute os 3 comandos abaixo (usando `BypassSandbox: true` apenas se o Chrome/loopback bloquear no sandbox):
   ```powershell
   node ".agents/skills/design-taste-frontend/scripts/look.mjs" index.html --kind portfolio --full --name home
   node ".agents/skills/design-taste-frontend/scripts/look.mjs" "index.html#case/<slug>" --kind portfolio --full --name case-<slug>
   node ".agents/skills/design-taste-frontend/scripts/look.mjs" projects/<slug>/docs/model-doc.html --root . --kind portfolio --full --name doc-<slug>
   ```
   - Inspecione `report.json`, `overview.jpg` e `page.jpg` em `.taste-skill/look/` confirmando **0 erros de console** e **0 overflow horizontal** em `1440px`, `1024px`, `768px`, `390px` e `320px`.
   - Verifique também que `cache.abf`, `localSettings.json`, `*.pbix` e `.taste-skill/` não estão rastreados pelo Git.
   - Remova eventuais scripts temporários criados na raiz antes de commitar.
