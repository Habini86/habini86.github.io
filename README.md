# Portfólio BI | Habini86

Repositório híbrido hospedado no **GitHub Pages** ([habini86.github.io](https://habini86.github.io)) que une uma **vitrine web 100% estática** (HTML5 + Tailwind Play CDN + Alpine.js + Lucide, sem Node.js ou etapa de build) e um **monorepo auditável de Business Intelligence** em `./projects/` (bases `.xlsx`/`.csv`, projetos `.pbip` em TMDL/PBIR, scripts e documentações bilíngues).

---

## 1. Arquitetura & Separação de Responsabilidades (SoC)

| Arquivo / Pasta | Responsabilidade Única |
| :--- | :--- |
| `./index.html` | Marcação HTML5 semântica, skip link, catálogo dinâmico de projetos, seção `#active-project` e palco 16:9 com diretivas Alpine. |
| `./assets/css/style.css` | Tokens CSS (`:root`), `[x-cloak]`, scrollbar customizada, foco visível (`:focus-visible`) e acabamento `.iframe-frame`. |
| `./assets/js/tailwind.config.js` | Configuração do tema escuro executivo (`slate`, `sky`, `amber`) para o Tailwind Play CDN. |
| `./assets/js/projects-data.js` | **Fonte única de verdade (`window.PORTFOLIO_CONFIG`)**: perfil, dicionário bilíngue (`pt`/`en`) e array `projects`. |
| `./assets/js/app.js` | Lógica reativa Alpine (`portfolioApp`): seleção de projeto, rolagem suave até `#active-project`, `isValidLink()`, Facade + `preconnect` e sincronização de idioma. |
| `./projects/<slug>/` | Artefatos isolados de cada case: `data/raw/`, `data/processed/`, `powerbi/`, `scripts/`, `docs/` e `README.md`. |

> **Regra de caminhos:** utilize apenas caminhos relativos explícitos (`./assets/...`, `./projects/...` ou `../../../` dentro de `docs/`). Nunca use caminhos iniciados por `/` e nunca versione `cache.abf`, `localSettings.json`, `.pbix` pesados ou arquivos temporários `~$*`.

---

## 2. Padrões de UX/UI, Performance & Acessibilidade

A vitrine foi desenhada para **Tech Leads, Gestores de BI e Recrutadores** validarem impacto de negócio e rigor técnico em segundos:

1. **Escaneabilidade Executiva (F-Pattern & Dobra Compacta):**
   - Header fixo compacto (`h-14`) com ícones SVG inline para marcas (`GitHub` e `LinkedIn` de [Vinícius Zerbini](https://www.linkedin.com/in/vinicius-zerbini/)) e alternância de idioma `PT / EN`.
   - Hero enxuto seguido imediatamente pelo **Catálogo Dinâmico de Projetos (`#catalogo-projetos`)**, exibindo categoria, título e os 2 KPIs principais de cada case.
   - Ao clicar em qualquer card do catálogo (`Abrir case`), `openProject(index)` navega para a visão dedicada do projeto (`#case/<slug>`), ocultando o catálogo e preenchendo dinamicamente título, KPIs, links de auditoria, cards STAR, dica `Onde clicar` e palco 16:9, com botão explícito **Voltar aos projetos** (`goHome()`) e suporte ao botão Voltar do navegador.
2. **Lei de Hick & Hierarquia Visual:**
   - **1 único CTA Primário** de alto contraste (`bg-amber-500 text-slate-950`): **`Carregar Dashboard Interativo`**.
   - **Links Secundários Técnicos** discretos e agrupados (`border-slate-800 bg-slate-900/60`): `Auditar Projeto .pbip`, `README Técnico`, `Dados Raw` e `Documentação HTML`.
   - Controles vazios, placeholder `'#'` ou fora de contexto são ocultados automaticamente (`isValidLink()` para links externos e `x-show="isIframeLoaded"` para `Encerrar Embed`).
3. **Padrão de Embed Power BI (`web.dev/articles/embed-best-practices`):**
   - **Container 16:9 (`aspect-video`)** reservado desde o carregamento inicial para **zero CLS** (*Cumulative Layout Shift*).
   - **Facade Executiva (Click-to-Load):** antes do clique, exibe título, resumo e 4 pílulas com os KPIs reais do case dentro do palco — mantendo o `<iframe>` desmontado até a interação do usuário.
   - **`preconnect` sob demanda + `loading="lazy"` + `title` descritivo:** ao passar o mouse ou focar o CTA (`@pointerenter` / `@focus`), injeta `<link rel="preconnect">` para a origem do Power BI reduzindo latência no clique.
   - **Experiência Mobile (`< 640px`):** destaca o botão **`Abrir Relatório em Tela Cheia`** logo abaixo do palco para evitar frustração de toque em iframes reduzidos.
4. **WCAG AA em Dark Mode & Bilíngue Sincronizado (`PT / EN`):**
   - Textos secundários em `slate-300` e `slate-400` sobre `slate-950`/`slate-900`, anel de foco `:focus-visible` em âmbar (`2px solid #f59e0b`) e link *skip-to-content* (`#main-content`).
   - Preferência de idioma salva em `localStorage` (`habini86_bi_lang`), compartilhada entre `index.html` e as documentações HTML (`docs/model-doc.html`).

---

## 3. Como Criar Cada Componente de um Novo Projeto

### Passo 1 — Criar a estrutura da pasta do case
Duplique `./projects/01-template-bi/` (sem alterar o template original) para `./projects/XX-nome-do-projeto/`, mantendo a estrutura padrão:

```text
projects/XX-nome-do-projeto/
├── data/
│   ├── raw/          # Bases .csv / .xlsx originais consumidas via GitHub Raw
│   └── processed/    # Saídas intermediárias (se aplicável)
├── powerbi/          # Projeto salvo em .pbip (SemanticModel TMDL + Report PBIR)
├── scripts/          # Scripts Python / SQL / notebooks de EDA e ETL
├── docs/             # Documentação HTML bilíngue (model-doc.html + model-doc.js) e imagens
└── README.md         # Documentação técnica e executiva do case
```

### Passo 2 — Versionar dados Raw e Power BI (`.pbip`)
1. Coloque as bases `.csv`/`.xlsx` em `data/raw/` (consumidas via conector Web pela URL `https://raw.githubusercontent.com/Habini86/habini86.github.io/main/projects/XX-nome-do-projeto/data/raw/<arquivo>` para atualizar sem Gateway).
2. No Power BI Desktop, habilite **Salvar projeto do Power BI (.pbip)**, **TMDL** e **PBIR** e salve em `powerbi/`.
3. Documente no `README.md` do projeto a dor de negócio, tabela de KPIs auditados, diagrama ER em Mermaid, medidas DAX reais e instruções locais.

### Passo 3 — Cadastrar dinamicamente na vitrine (`./assets/js/projects-data.js`)
Não é necessário editar `index.html` nem `app.js`. Basta adicionar um novo objeto ao array `window.PORTFOLIO_CONFIG.projects` em `./assets/js/projects-data.js` seguindo os limites de escaneabilidade (**2 a 3 linhas por card STAR** e **4 KPIs**):

```js
{
  id: '02-nome-do-projeto',
  slug: '02-nome-do-projeto',
  category: { pt: 'Comercial & Margem', en: 'Sales & Margin' },
  tools: ['Power BI', 'Star Schema', 'DAX / TMDL', 'Power Query M', 'PBIP'],
  title: {
    pt: 'Nome Executivo do Projeto',
    en: 'Executive Project Title'
  },
  storytelling: {
    pt: {
      problem: 'Resumo objetivo da dor de negócio em 2-3 linhas.',
      engineering: 'Resumo da pipeline, Star Schema, DAX e .pbip em 2-3 linhas.',
      impact: 'Métricas principais e insight de decisão em 2-3 linhas.',
      howToTest: 'Instrução prática de onde filtrar e comparar no dashboard.'
    },
    en: {
      problem: 'Concise 2-3 line business pain summary.',
      engineering: 'Concise 2-3 line pipeline, Star Schema, DAX & .pbip summary.',
      impact: 'Core metrics and executive insight in 2-3 lines.',
      howToTest: 'Practical guide on which slicers and pages to explore.'
    }
  },
  kpis: [
    { value: { pt: 'R$ 10 Mi', en: 'R$ 10M' }, label: { pt: 'Receita Líq.', en: 'Net Revenue' }, accent: 'sky' },
    { value: { pt: 'R$ 2,5 Mi', en: 'R$ 2.5M' }, label: { pt: 'Lucro', en: 'Net Profit' }, accent: 'emerald' },
    { value: { pt: '25,0%', en: '25.0%' }, label: { pt: 'Margem', en: 'Margin' }, accent: 'amber' },
    { value: { pt: '12 Mil', en: '12K' }, label: { pt: 'Pedidos', en: 'Orders' }, accent: 'slate' }
  ],
  iframeUrl: 'https://app.powerbi.com/view?r=SEU_CODIGO_PUBLISH_TO_WEB',
  pbipFolderUrl: 'https://github.com/Habini86/habini86.github.io/tree/main/projects/02-nome-do-projeto/powerbi',
  dataFolderUrl: 'https://github.com/Habini86/habini86.github.io/tree/main/projects/02-nome-do-projeto/data/raw',
  projectReadmeUrl: 'https://github.com/Habini86/habini86.github.io/blob/main/projects/02-nome-do-projeto/README.md',
  docHtmlPath: './projects/02-nome-do-projeto/docs/model-doc.html' // ou '' para ocultar o botão
}
```

### Passo 4 — Criar a Documentação HTML Bilíngue (`docs/model-doc.html` + `docs/model-doc.js`)
Para manter a mesma experiência `PT / EN` sincronizada da vitrine:
1. Copie `./projects/01-lh-nautical/docs/model-doc.html` e `./projects/01-lh-nautical/docs/model-doc.js` para a pasta `docs/` do novo projeto.
2. Mantenha os caminhos relativos `../../../assets/css/style.css`, `../../../assets/js/tailwind.config.js` e `../../../index.html`.
3. Atualize os dicionários `I18N.pt` e `I18N.en` em `model-doc.js` (que lê a chave `habini86_bi_lang` do `localStorage`) e mantenha o código DAX bruto nos blocos `<pre><code>` de `model-doc.html`.

---

## 4. Como Testar Localmente (Checklist)

1. Abra o repositório no **VS Code** e inicie o **Live Server** (`ritwickdey.LiveServer`) sobre `index.html`.
2. Valide em Desktop (`1440×900`) e Mobile (`390×844`):
   - **0 erros no Console JS** e **0 overflow horizontal** no Mobile.
   - Clique no card do projeto no catálogo e confirme a atualização dinâmica + rolagem suave até `#active-project`.
   - Teste a troca **`PT / EN`** na página principal e dentro de `docs/model-doc.html`.
   - Teste **`Carregar Dashboard Interativo`**, **`Encerrar Embed`** e todos os links de auditoria.
