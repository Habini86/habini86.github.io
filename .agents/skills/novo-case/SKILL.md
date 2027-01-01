---
name: novo-case
description: >-
  Workflow plug-and-play para publicar novos cases multi-disciplina (Power BI,
  Automação n8n/RPA, SQL e Python) em projects/<slug>/ neste portfólio
  (Habini86), sem alterar index.html ou style.css. Garante auditoria 1:1 contra
  artefatos reais, paridade bilíngue PT-BR/EN, higiene LGPD e QA responsivo via
  look.mjs em 1440px, 1024px, 768px, 390px e 320px.
---

# Novo Case (Multi-Disciplina) — Workflow Obrigatório

Sempre que o usuário pedir para adicionar, publicar ou documentar um novo case em `projects/<slug>/` (**Power BI**, **Automação / n8n / RPA**, **SQL** ou **Python**), siga este guia sem editar a estrutura de `index.html` ou `assets/css/style.css`. Respeite integralmente `.agents/rules/portfolio-padrao.md` e `.agents/rules/architecture-and-maintenance.md`.

**Premissa fixa:** nunca invente números, colunas, scripts, workflows ou resultados. Nunca altere `.pbip`, `.pbir`, `.tmdl`, scripts Python/SQL ou bases `data/raw/` sem pedido explícito do usuário.

---

## Passo 1 — Escolher o Contrato Real (`track` + `stage.mode`)

O motor em `assets/js/app.js` lê `window.PORTFOLIO_CONFIG.projects[]` em `assets/js/projects-data.js` e renderiza automaticamente o card, o filtro de trilha (`availableTracks` só aparece quando há `>= 2` trilhas distintas publicadas), a barra de links de auditoria e o palco polimórfico.

### Contrato 1 — Power BI (`track: 'bi'`, `stage.mode: 'powerbi-embed'`)

Use para relatórios Power BI salvos em `.pbip` (`TMDL` / `PBIR`).

**Auditoria 1:1 obrigatória antes de escrever qualquer texto:**
1. **`.SemanticModel/definition/`:**
   - `model.tmdl`: confirme `__PBI_TimeIntelligenceEnabled` (`0` ou `1`), cultura e tabelas.
   - `relationships.tmdl`: conte relacionamentos ativos e inativos, direção de filtro e colunas literais `fromColumn` / `toColumn`.
   - `tables/*.tmdl`: confirme nomes literais, grão das fatos, colunas calculadas, origem Power Query M e tabelas ocultas (`IsHidden`).
   - `_Medidas.tmdl` ou `_medidas.tmdl`: extraia contagem total, nomes literais, `displayFolder` e expressões DAX exatas. Verifique medidas residuais fora da tabela de medidas.
2. **`.Report/definition/pages/`:** mapeie uso real das medidas (`visual`, `helper`, `format`, `audit`) e possíveis travas de propagação unidirecional (`fA -> dShared <- fB`).
3. **`data/raw/` e `scripts/`:** recalcule KPIs, percentuais e datas direto das bases; deixe `scriptUrl: ''` se não houver script Python versionado.

**Exemplo completo para `assets/js/projects-data.js`:**
```js
{
  id: '03-vendas-comerciais',
  slug: '03-vendas-comerciais',
  track: 'bi',
  stage: { mode: 'powerbi-embed' },
  category: { pt: 'Comercial e Margem', en: 'Sales & Margin' },
  tools: ['Power BI', 'DAX', 'Star Schema'],
  title: {
    pt: 'Nome Direto do Case: Foco de Negócio',
    en: 'Direct Case Name: Business Focus'
  },
  summary: {
    pt: 'Resumo em 1ª pessoa sobre problema, período e resultado principal.',
    en: 'First-person summary covering problem, timeframe, and core result.'
  },
  businessContext: {
    pt: { aboutBusiness: '...', aboutData: '...' },
    en: { aboutBusiness: '...', aboutData: '...' }
  },
  storytelling: {
    pt: { context: '...', solution: '...', findings: '...', howToTest: '...' },
    en: { context: '...', solution: '...', findings: '...', howToTest: '...' }
  },
  questions: {
    pt: [{ page: 'Estratégico', question: '...', answer: '...', reasoning: '...' }],
    en: [{ page: 'Strategic', question: '...', answer: '...', reasoning: '...' }]
  },
  kpis: [
    // accent permitido: 'gold' | 'emerald' | 'amber' | 'slate'
    { value: { pt: 'R$ 10 Mi', en: 'R$ 10M' }, label: { pt: 'Receita Líq.', en: 'Net Revenue' }, accent: 'gold' }
  ],
  thumbPath: './assets/img/thumbs/03-vendas-comerciais.jpg',
  previews: [
    { id: 'estrategico', label: { pt: 'Estratégico', en: 'Strategic' }, src: './projects/03-vendas-comerciais/docs/preview_estrategico.jpg' }
  ],
  iframeUrl: 'https://app.powerbi.com/view?r=CODIGO_PUBLISH_TO_WEB',
  pbipFolderUrl: 'https://github.com/Habini86/habini86.github.io/tree/main/projects/03-vendas-comerciais/powerbi',
  scriptUrl: '', // deixe vazio se não houver .py versionado
  dataFolderUrl: 'https://github.com/Habini86/habini86.github.io/tree/main/projects/03-vendas-comerciais/data/raw',
  projectReadmeUrl: 'https://github.com/Habini86/habini86.github.io/blob/main/projects/03-vendas-comerciais/README.md',
  docHtmlPath: './projects/03-vendas-comerciais/docs/model-doc.html'
}
```

**Regras para `projects/<slug>/docs/model-doc.html`:**
- Copie de `projects/01-template-bi/docs/model-doc.{html,js}`.
- Preserve caminhos relativos `../../../assets/...`, `<script src="../../../assets/js/theme-init.js?v=20270104"></script>` no `<head>`, `<div class="reading-progress" aria-hidden="true"></div>` após o skip link e `.lazy-section--docs-table` / `.lazy-section--docs-dax`.

---

### Contrato 2 — Automação / n8n / RPA (`track: 'automation'`, `stage.mode: 'architecture-flow'`)

Use para fluxos n8n, Power Automate, Google Apps Script ou integrações via API REST sem embed Power BI.

**Regras estritas de LGPD / Projetos Lab:**
- **Nunca versione** URLs de webhooks produtivos, tokens, chaves de API, senhas, CPFs, telefones, e-mails de clientes ou prints com dados pessoais reais.
- Para fluxos corporativos (ex.: Detran-TO / Disbrava), publique apenas versões **anonimizadas** (`<WEBHOOK_URL>`, `<API_KEY>`, `<INSTANCE>`) ou projetos Lab reproduzíveis com dados sintéticos.
- Prefira `impactDelta` (`before` → `after`) para deixar o ganho operacional imediatamente legível para RH e gestores.

**Exemplo completo para `assets/js/projects-data.js`:**
```js
{
  id: '04-automacao-triagem-glpi',
  slug: '04-automacao-triagem-glpi',
  track: 'automation',
  category: { pt: 'Automação e Integração', en: 'Automation & Integration' },
  tools: ['n8n', 'PostgreSQL', 'Evolution API', 'GLPI'],
  title: {
    pt: 'Automação de Chamados: WhatsApp, n8n e GLPI',
    en: 'Ticket Intake Automation: WhatsApp, n8n & GLPI'
  },
  summary: {
    pt: 'Integrei entrada padronizada via WhatsApp ao GLPI com sessões em PostgreSQL usando fluxo anonimizado e dados sintéticos.',
    en: 'I connected standardized WhatsApp intake to GLPI with PostgreSQL sessions using an anonymized workflow and synthetic data.'
  },
  // Exibe Antes riscado -> Depois em destaque no card e no cabeçalho do case
  impactDelta: {
    before: { pt: 'Pedidos informais', en: 'Ad-hoc requests' },
    after: { pt: '~50 chamados/mês padronizados', en: '~50 tickets/mo standardized' }
  },
  stage: {
    mode: 'architecture-flow',
    layout: 'pipeline', // 'pipeline' (horizontal 4 cols -> vertical mobile) ou 'flow' (vertical com badges numerados)
    steps: [
      { step: '01', tag: { pt: 'Gatilho', en: 'Trigger' }, title: { pt: 'WhatsApp', en: 'WhatsApp' }, desc: { pt: 'Mensagem recebida via Evolution API.', en: 'Message received via Evolution API.' } },
      { step: '02', tag: { pt: 'Orquestração', en: 'Orchestration' }, title: { pt: 'n8n', en: 'n8n' }, desc: { pt: 'Valida campos obrigatórios e roteia a demanda.', en: 'Validates required fields and routes the request.' } },
      { step: '03', tag: { pt: 'Estado', en: 'State' }, title: { pt: 'PostgreSQL', en: 'PostgreSQL' }, desc: { pt: 'Controla sessões e histórico para SLA.', en: 'Tracks sessions and history for SLA metrics.' } },
      { step: '04', tag: { pt: 'Destino', en: 'Target' }, title: { pt: 'GLPI', en: 'GLPI' }, desc: { pt: 'Abre ticket classificado automaticamente.', en: 'Creates a classified ticket automatically.' } }
    ]
  },
  // thumbPath opcional: sem imagem, o card exibe ícone da trilha automaticamente
  thumbPath: '',
  businessContext: {
    pt: { aboutBusiness: '...', aboutData: '...' },
    en: { aboutBusiness: '...', aboutData: '...' }
  },
  storytelling: {
    pt: { context: '...', solution: '...', findings: '...', howToTest: '...' },
    en: { context: '...', solution: '...', findings: '...', howToTest: '...' }
  },
  questions: {
    pt: [{ page: 'Fluxo', question: '...', answer: '...', reasoning: '...' }],
    en: [{ page: 'Flow', question: '...', answer: '...', reasoning: '...' }]
  },
  kpis: [
    { value: { pt: '~50/mês', en: '~50/mo' }, label: { pt: 'Chamados Padronizados', en: 'Standardized Tickets' }, accent: 'gold' }
  ],
  // Barra dinâmica de links (tipos aceitos: 'workflow' | 'sql' | 'script' | 'data' | 'readme' | 'doc' | 'pbip')
  links: [
    { type: 'workflow', label: { pt: 'Fluxo n8n (JSON)', en: 'n8n Workflow (JSON)' }, url: 'https://github.com/Habini86/habini86.github.io/blob/main/projects/04-automacao-triagem-glpi/scripts/workflow-anon.json' },
    { type: 'sql', label: { pt: 'Consultas SQL', en: 'SQL Queries' }, url: 'https://github.com/Habini86/habini86.github.io/blob/main/projects/04-automacao-triagem-glpi/scripts/schema.sql' },
    { type: 'readme', label: { pt: 'README do Projeto', en: 'Project README' }, url: 'https://github.com/Habini86/habini86.github.io/blob/main/projects/04-automacao-triagem-glpi/README.md' }
  ]
}
```

---

### Contrato 3 — SQL & Engenharia / Python (`track: 'sql'` ou `'python'`, `stage.mode: 'code-showcase'` ou `'gallery'`)

Use para estudos de caso em PostgreSQL/DuckDB, auditorias SQL com CTEs/Views, pipelines Python/Pandas ou galerias de evidências visuais.

**Segurança garantida:** o conteúdo de `codeTabs[].code` é renderizado exclusivamente via **`x-text`** (nunca `x-html`), com `JetBrains Mono`, abas WAI-ARIA e botão `Copiar código`.

**Exemplo completo para `assets/js/projects-data.js`:**
```js
{
  id: '05-auditoria-sla-postgresql',
  slug: '05-auditoria-sla-postgresql',
  track: 'sql', // ou 'python'
  category: { pt: 'SQL e Indicadores SLA', en: 'SQL & SLA Metrics' },
  tools: ['PostgreSQL', 'SQL', 'CTEs', 'Views'],
  title: {
    pt: 'Auditoria de SLA e Gargalos em PostgreSQL',
    en: 'SLA & Bottleneck Auditing in PostgreSQL'
  },
  summary: {
    pt: 'Estruturei CTEs e Views sobre base sintética para auditar prazos de atendimento e consistência cadastral.',
    en: 'I built CTEs and Views over a synthetic dataset to audit service SLAs and master-data consistency.'
  },
  stage: {
    mode: 'code-showcase', // ou 'gallery' (usando previews[] no lugar de codeTabs[])
    codeTabs: [
      {
        id: 'sla-cte',
        label: { pt: 'SLA por Unidade (SQL)', en: 'SLA by Unit (SQL)' },
        lang: 'sql',
        summary: {
          pt: 'Calcula tempo médio de resolução e taxa de cumprimento dentro do prazo.',
          en: 'Computes average resolution time and on-time completion rate.'
        },
        code: `WITH base_chamados AS (\n  SELECT unidade, status, EXTRACT(EPOCH FROM (fechado_em - aberto_em)) / 3600.0 AS horas\n  FROM chamados_sinteticos\n  WHERE status = 'fechado'\n)\nSELECT unidade, COUNT(*) AS total, ROUND(AVG(horas), 1) AS media_horas\nFROM base_chamados\nGROUP BY unidade\nORDER BY media_horas DESC;`
      }
    ]
  },
  thumbPath: '', // opcional; ou './assets/img/thumbs/05-auditoria-sla-postgresql.jpg'
  businessContext: {
    pt: { aboutBusiness: '...', aboutData: '...' },
    en: { aboutBusiness: '...', aboutData: '...' }
  },
  storytelling: {
    pt: { context: '...', solution: '...', findings: '...', howToTest: '...' },
    en: { context: '...', solution: '...', findings: '...', howToTest: '...' }
  },
  questions: {
    pt: [{ page: 'SQL', question: '...', answer: '...', reasoning: '...' }],
    en: [{ page: 'SQL', question: '...', answer: '...', reasoning: '...' }]
  },
  kpis: [
    { value: { pt: '94,2%', en: '94.2%' }, label: { pt: 'Dentro do SLA', en: 'Within SLA' }, accent: 'emerald' }
  ],
  links: [
    { type: 'sql', label: { pt: 'Script SQL', en: 'SQL Script' }, url: 'https://github.com/Habini86/habini86.github.io/blob/main/projects/05-auditoria-sla-postgresql/scripts/sla_audit.sql' },
    { type: 'readme', label: { pt: 'README do Projeto', en: 'Project README' }, url: 'https://github.com/Habini86/habini86.github.io/blob/main/projects/05-auditoria-sla-postgresql/README.md' }
  ]
}
```

---

## Passo 2 — Redação Editorial (Camada 1)

Siga `.agents/rules/portfolio-padrao.md`, `copy-editing`, `taste-copywriting` e `humanizer`:
- Primeira pessoa ativa em PT-BR e EN (`estruturei, cruzei, modelei, identifiquei` / `I structured, I cross-checked, I modeled, I flagged`).
- Fluxo **Problema → Método → Resultado** (`context` → `solution`/`reasoning` → `findings`/`answer`).
- Formatação localizada (`pt`: `R$ 1,13 Bi`, `26,82%`, `191.695`; `en`: `R$ 1.13B`, `26.82%`, `191,695`).
- Sem código DAX/M/chaves TMDL na Camada 1, sem telefone celular, sem clichês de IA e sem parênteses explicativos desnecessários no texto corrido.
- **Vínculo em `skills[]`:** se o novo case comprovar uma competência existente em `PORTFOLIO_CONFIG.skills.items[]`, adicione a entrada `{ type: 'case', target: '<slug>', label: { pt, en } }` em `evidences[]` (zero *tech fluff*).

---

## Passo 3 — Documentação do Case (`projects/<slug>/README.md` e `PORTFOLIO-CONTEXT.md`)

1. Crie ou atualize `projects/<slug>/README.md` com contexto, métricas conferidas, arquitetura (diagrama Mermaid fiel aos arquivos reais) e instruções de reprodução local.
2. Para cases de Power BI (`track: 'bi'`), crie também `projects/<slug>/docs/model-doc.{html,js}` a partir de `projects/01-template-bi/docs/` preservando `theme-init.js`, `.reading-progress` e `.lazy-section--docs-*`.
3. Atualize `PORTFOLIO-CONTEXT.md` mantendo 100% de paridade numérica com os artefatos.

---

## Passo 4 — Checklist Obrigatório de Validação Pós-Cadastro

1. **Sintaxe JS:**
   ```powershell
   node --check assets/js/projects-data.js
   ```
   *(e `node --check projects/<slug>/docs/model-doc.js` se houver.)*
2. **Paridade bilíngue e segurança:**
   - 100% das chaves e textos preenchidos tanto em `pt` quanto em `en` (incluindo novas entradas em `skills.items[].evidences[]`).
   - Zero `x-html`, zero telefone celular, zero credenciais/webhooks reais (LGPD).
   - 100% dos caminhos locais relativos (`./projects/...`, `./assets/...`, zero `/` inicial) existentes em disco.
3. **Cache-busting (`?v=`):**
   - Atualize a query string `?v=YYYYMMDD` de `projects-data.js` em `index.html` (e nos `docs/model-doc.html` alterados).
4. **QA visual e responsivo via `look.mjs` (5 breakpoints: `1440`, `1024`, `768`, `390`, `320`):**
   ```powershell
   node ".agents/skills/design-taste-frontend/scripts/look.mjs" index.html --kind portfolio --full --name home
   node ".agents/skills/design-taste-frontend/scripts/look.mjs" "index.html#case/<novo-slug>" --kind portfolio --full --name case-<novo-slug>
   ```
   - Confirme na Home que **`availableTracks` ativou automaticamente a barra de filtros** quando houver `>= 2` trilhas distintas publicadas.
   - Confirme **0 `FIX`**, **0 erros de console** e **0 overflow horizontal** em `1440px`, `1024px`, `768px`, `390px` e `320px`.
5. **Higiene Git:**
   - Confirme via `git status --short` que nenhum `cache.abf`, `localSettings.json`, `*.pbix`, arquivo temporário ou `.taste-skill/` está rastreado.
