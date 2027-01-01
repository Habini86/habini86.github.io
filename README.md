# Portfólio de Dados, BI & Automação | Vinicius Zerbini (Habini86)

Portfólio publicado no **GitHub Pages** em [habini86.github.io](https://habini86.github.io), reunindo cases auditáveis de **Business Intelligence (Power BI `.pbip`, TMDL e DAX)**, **SQL (PostgreSQL e DuckDB)**, **Python/ETL** e **Automação de Processos (n8n e Power Automate)**.

O repositório une duas camadas no mesmo lugar:
- **Vitrine web 100% estática** (sem Node.js, sem bundler e sem etapa de build), projetada para leitura rápida de recrutadores e profundidade técnica a um clique para gestores de dados.
- **Monorepo técnico em `./projects/`**, com bases de dados abertas, modelos semânticos Power BI em formato `.pbip`, scripts de auditoria/ETL e documentações bilíngues PT-BR / EN.

---

## 1. Cases Auditáveis Publicados

A política deste portfólio é **auditoria 1:1**: apenas projetos com artefatos reais e verificáveis são exibidos no catálogo público.

| Case | Trilha | Destaques Auditados | Artefatos |
| :--- | :--- | :--- | :--- |
| [**LH Nautical**](./projects/01-lh-nautical/) | Power BI / BI | `R$ 1,13 Bi` receita líquida, `R$ 302,42 Mi` lucro real (`26,82%`), `49 mil` pedidos, `7.335` sem NF-e, ciclo de `32 dias` | `.pbip` (8 dim, 9 fatos, 42 rel., 25 DAX), 24 CSVs, Python/DuckDB/PostgreSQL, `docs/model-doc.html` |
| [**Grupo Disbrava**](./projects/consumo-papel-disbrava/) | Power BI / BI | `191.695` páginas em 396 dias, `66%` no Financeiro Ford, `99%` impressão PC, normalização `30D`, custo de até `R$ 11.463` | `.pbip` (3 tabelas, 1 rel., 30 DAX), `.xlsx`, `docs/model-doc.html` |

Entregas reais de **SQL em PostgreSQL**, **n8n + WhatsApp (Evolution API) + GLPI** (`~50 chamados/mês` no Detran-TO) e **RPA Power Automate + Python/Pandas** (`48 empresas`, `8h/semana` poupadas na Disbrava Ford) estão detalhadas na seção **Trajetória Profissional** e vinculadas ao painel **Competências e Evidências** na Home.

---

## 2. Arquitetura e Engenharia Front-End Estática

| Caminho | Responsabilidade |
| :--- | :--- |
| `./index.html` | HTML5 semântico, SEO/Open Graph/JSON-LD (`Person` + `ProfilePage`), região `aria-live="polite"`, header responsivo com drawer mobile, Hero executivo, catálogo multi-disciplina, painel de competências (`radiogroup`), trajetória, contato guiado e palco polimórfico. |
| `./assets/js/theme-init.js` | Script síncrono mínimo no `<head>` que aplica tema (`dark`/`light`) e `lang` antes da primeira pintura (**zero flash**). |
| `./assets/css/style.css` | Folha única sem `@import` em cascata: tokens Carvão & Âmbar e Papel Quente & Mostarda, escala fluida (`clamp`), CSS Subgrid, Container Queries (`cqi`), barra de leitura CSS (`animation-timeline: scroll()`), `content-visibility: auto` calibrado por seção, `prefers-reduced-motion`, micro-interações táteis e componentes polimórficos (`.stage-pipeline`, `.stage-flow`, `.metric-delta`, `.timeline-list`, `.code-showcase`). |
| `./assets/js/tailwind.config.js` | Tokens semânticos do Tailwind Play CDN e famílias tipográficas (`Space Grotesk`, `Inter`, `JetBrains Mono`). |
| `./assets/js/projects-data.js` | **Fonte única de verdade `window.PORTFOLIO_CONFIG`**: perfil, highlights, trilhas, 16 competências com evidências reais, trajetória/formação/certificações, opções de contato, dicionário `i18n` `pt`/`en` e catálogo `projects[]`. |
| `./assets/js/app.js` | Componente Alpine.js `portfolioApp`: View Transitions com `await Alpine.nextTick()`, `IntersectionObserver` de reveal, hash router tolerante case-insensitive (`#case/<slug>`), navegação WAI-ARIA por teclado (`radiogroup` e `tablist`), filtros dinâmicos `availableTracks`, CV anti-404, palco polimórfico (com `x-text` seguro contra XSS) e contato guiado (`mailto:` + copiar mensagem pronta). |
| `./assets/js/analytics.js` | Telemetria opcional controlada por consentimento (`habini86_bi_consent`). |
| `./assets/cv/` | Pasta opcional para os PDFs de currículo (ver Seção 3 abaixo). |
| `./projects/<slug>/` | Artefatos isolados de cada case: `data/raw/`, `data/processed/`, `powerbi/`, `scripts/`, `docs/` e `README.md`. |

**Padrões de acessibilidade, performance e privacidade:**
- Sem exposição de número de telefone celular no código público; e-mail oficial único `vinicius11234585@gmail.com`.
- Cards do catálogo como links `<a :href>` reais (suporte a abrir em nova aba e URL direta `#case/<slug>`).
- Navegação por teclado em abas de preview (`tablist`) e teclas de competências (`radiogroup` com roving `tabindex`).
- Respeito integral a `prefers-reduced-motion: reduce`.
- Nota sobre rotas hash: em hospedagem estática no GitHub Pages, fragmentos `#case/<slug>` compartilham os metadados Open Graph estáticos da raiz.

---

## 3. Ativação do Download de CV (`./assets/cv/`)

O botão **Baixar CV (PDF)** no Hero suporta dois arquivos de foco dentro de `./assets/cv/`:

- `./assets/cv/vinicius-zerbini-dados-sql-bi.pdf` *(Dados, SQL & Python)*
- `./assets/cv/vinicius-zerbini-powerbi-financas.pdf` *(Power BI & Finanças)*

**Trava anti-404 automática:** o clique verifica via `HEAD` se o PDF existe antes de disparar o download. Enquanto os arquivos não forem depositados em `./assets/cv/`, o visitante não cai em página 404 — vê uma mensagem amigável com atalho para o **Contato Guiado** e **LinkedIn**. Se apenas um dos dois arquivos existir, o portfólio baixa a versão disponível avisando o usuário.

---

## 4. Como Adicionar Novos Cases (Multi-Disciplina)

Não é necessário editar `index.html` nem `assets/css/style.css`. Cadastre um novo objeto em `window.PORTFOLIO_CONFIG.projects` dentro de `./assets/js/projects-data.js` seguindo um dos 3 contratos documentados em [`.agents/skills/novo-case/SKILL.md`](./.agents/skills/novo-case/SKILL.md):

1. **Power BI (`track: 'bi'`, `stage.mode: 'powerbi-embed'`):** duplique `./projects/01-template-bi/`, mantenha auditoria 1:1 contra `.pbip` / `.tmdl` / `.pbir`, adicione `previews[]` e `docHtmlPath`.
2. **Automação / n8n / RPA (`track: 'automation'`, `stage.mode: 'architecture-flow'`):** use `impactDelta` (`before` → `after`), `stage.layout` (`'pipeline'` ou `'flow'`), `stage.steps[]` e `links[]` com workflows anonimizados (LGPD).
3. **SQL & Engenharia / Python (`track: 'sql'` ou `'python'`, `stage.mode: 'code-showcase'` ou `'gallery'`):** use `stage.codeTabs[]` (renderizado com `x-text` e botão copiar) e `links[]` para os scripts reais em `projects/<slug>/scripts/`.

> **Regra automática de filtros (`availableTracks`):** enquanto houver apenas 1 trilha publicada (atualmente `'bi'`), a barra de filtros do catálogo permanece oculta. Assim que o primeiro case de outra trilha (`'automation'`, `'sql'` ou `'python'`) for adicionado em `projects-data.js`, os botões de filtro aparecem automaticamente na Home.

---

## 5. Como Testar Localmente

1. Abra o repositório no **VS Code** e inicie o **Live Server** sobre `index.html` (ou sirva localmente com qualquer servidor HTTP estático).
2. Valide sintaxe dos scripts JavaScript:
   ```powershell
   node --check assets/js/theme-init.js
   node --check assets/js/tailwind.config.js
   node --check assets/js/projects-data.js
   node --check assets/js/analytics.js
   node --check assets/js/app.js
   ```
3. Valide visual e responsividade nos 5 breakpoints (`1440px`, `1024px`, `768px`, `390px`, `320px`) com `look.mjs`:
   ```powershell
   node ".agents/skills/design-taste-frontend/scripts/look.mjs" index.html --kind portfolio --full --name home
   node ".agents/skills/design-taste-frontend/scripts/look.mjs" "index.html#case/01-lh-nautical" --kind portfolio --full --name case-lh-nautical
   node ".agents/skills/design-taste-frontend/scripts/look.mjs" projects/01-lh-nautical/docs/model-doc.html --root . --kind portfolio --full --name doc-lh-nautical
   ```
4. Confirme **zero erros de console**, **zero overflow horizontal** e **paridade PT-BR / EN** em tema claro e escuro.
