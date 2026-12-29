---
trigger: always_on
description: Padrão do portfólio BI Habini86 — stack estática fixa, tema claro/escuro, alternância PT-BR/EN, escrita problema->método->resultado e fonte única da verdade em .tmdl e scripts
---

# Padrão do Portfólio BI | Habini86

Regras operacionais e editoriais deste repositório, complementares a `.agents/rules/architecture-and-maintenance.md`. Qualquer alteração visual, textual ou documental (incluindo uso de Agent Skills em `.agents/skills/`) deve respeitar todas as cláusulas abaixo.

---

## 1. Stack Fixa e Estrutura Real do Repositório

O portfólio é **100% estático**, publicado no **GitHub Pages** em `https://habini86.github.io` e compatível com VS Code Live Server.

- **Stack obrigatória**: `HTML5` estático, `Tailwind Play CDN`, `Alpine.js 3` (CDN), `Lucide` (CDN) e Google Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`).
- **Proibido**: adicionar bundlers, transpiladores, gerenciadores de build ou frameworks de aplicação (`Node.js` no projeto do site, `package.json`, `node_modules/`, Vite, Webpack, Parcel, React, Vue, Next.js, TypeScript compilado ou CSS pré-processado).
- **GitHub Pages e higiene Git**:
  - Manter `.nojekyll` vazio na raiz do repositório.
  - Ignorar `.taste-skill/`, binários/caches Power BI (`*.pbix`, `*.pbit`, `**/.pbi/cache.abf`, `**/.pbi/localSettings.json`) e temporários do Excel (`~$*`) no `.gitignore`.
  - Manter `.agents/` versionado no Git.
  - Usar apenas caminhos relativos explícitos: `./assets/...` e `./projects/...` na raiz; `../../../` dentro de `projects/<slug>/docs/`. Nunca usar caminhos absolutos iniciados por `/`.

### Mapa Real dos Arquivos

| Caminho | Função no Repositório |
| :--- | :--- |
| `index.html` | Vitrine principal: Home (Hero + catálogo dinâmico), visão de case por hash `#case/<slug>`, palco 16:9 com Facade click-to-load e banner de cookies. |
| `assets/css/style.css` | Tokens CSS dos temas claro e escuro (`:root`/`html.dark`, `html.light`), escala tipográfica fluida (`clamp`), CSS Subgrid, `[x-cloak]`, `.iframe-frame` e estilos do cookie banner. |
| `assets/js/tailwind.config.js` | `darkMode: 'class'`, mapeamento dos tokens semânticos (`canvas`, `surface`, `elevated`, `subtle`, `ink`, `ink-secondary`, `ink-muted`, `accent-*`, `kpi-gold`, `semantic-*`, `header-bg`, `code-bg`) e tipografia. |
| `assets/js/projects-data.js` | Objeto `window.PORTFOLIO_CONFIG` com `profile`, `analytics`, dicionário bilíngue `i18n.pt`/`i18n.en` e catálogo `projects[]`. |
| `assets/js/app.js` | Componente Alpine `portfolioApp` (navegação `#case/<slug>`, tema, idioma, Facade com `preconnect`, cópia de e-mail e ícones Lucide). |
| `assets/js/analytics.js` | Telemetria opcional controlada por consentimento (`habini86_bi_consent`). |
| `assets/img/thumbs/` | Miniaturas 16:9 exibidas nos cards da Home. |
| `projects/01-template-bi/` | Template base para novos cases (`data/raw/`, `data/processed/`, `powerbi/`, `scripts/etl_template.py`, `docs/model-doc.html`, `docs/model-doc.js`, `README.md`). |
| `projects/01-lh-nautical/` | Case LH Nautical: 24 CSVs em `data/raw/`, `scripts/etl_lh_nautical.py`, `scripts/indicium.ipynb`, `powerbi/lh_nautical.SemanticModel/definition/*.tmdl` e `docs/model-doc.{html,js}`. |
| `projects/consumo-papel-disbrava/` | Case Grupo Disbrava: `data/raw/consumo_papel_disbrava.xlsx`, `powerbi/Consumo_Papel_Disbrava.SemanticModel/definition/*.tmdl` e `docs/model-doc.{html,js}`. |

---

## 2. Tema Claro/Escuro e Alternância PT-BR / EN (Obrigatórios)

Nenhuma edição em `index.html`, `assets/` ou `projects/<slug>/docs/model-doc.{html,js}` pode remover, quebrar ou dessincronizar o tema claro/escuro ou a troca de idioma.

### 2.1. Tema Claro e Escuro

- Estado persistido em `localStorage` sob a chave **`habini86_bi_theme`** (`dark` padrão — Carvão e Âmbar; `light` — Papel Quente e Mostarda) e refletido nas classes `dark` / `light` do elemento `<html>` em `index.html` e em todas as páginas `docs/model-doc.html`.
- Use sempre classes ligadas aos tokens semânticos (`bg-canvas`, `bg-surface`, `bg-elevated`, `border-subtle`, `text-ink`, `text-ink-secondary`, `text-ink-muted`, `text-accent-link`, `bg-accent-cta`, `text-on-yellow`, `text-kpi-gold`, `bg-code-bg`).
- Evite cores hexadecimais fixas no HTML; exceções permitidas apenas para marcas oficiais (ex.: LinkedIn `#0A66C2`) e para o contraste inverso intencional do cookie banner em `assets/css/style.css`.
- **Sistema híbrido**: a casca web mantém sempre o Design System da vitrine; apenas o relatório Power BI embutido adapta paleta e visuais ao setor do case.

### 2.2. Idioma PT-BR / EN

- Estado persistido em `localStorage` sob a chave **`habini86_bi_lang`** (`pt` padrão → `lang="pt-BR"`; `en` → `lang="en"`), sincronizado entre `index.html` e todas as páginas `projects/<slug>/docs/model-doc.html`.
- **Paridade completa obrigatória**: toda string visível de interface, card, resumo, narrativa, pergunta, tabela de modelo e descrição de medida deve existir tanto em `pt` quanto em `en` em `assets/js/projects-data.js` e em `projects/<slug>/docs/model-doc.js`, mantendo coerentes também os textos de fallback estáticos no HTML.
- **Formatação numérica localizada**:
  - `pt`: vírgula decimal e ponto de milhar (`R$ 1,13 Bi`, `26,82%`, `191.695`).
  - `en`: ponto decimal e vírgula de milhar (`R$ 1.13B`, `26.82%`, `191,695`).

---

## 3. Diretriz Editorial: Primeira Pessoa e Fluxo Problema → Método → Resultado

- **Voz**: escreva sempre em **primeira pessoa**, de forma direta e objetiva, com verbos de ação (*estruturei, cruzei, modelei, validei, identifiquei*).
- **Estrutura obrigatória (`problema → método → resultado`)**:
  - Explique primeiro o contexto do negócio antes dos números.
  - Estruture a narrativa do case na sequência: **Problema** (`storytelling.context` — gargalo ou dor de decisão) → **Método** (`storytelling.solution` e `reasoning` — tratamento, modelagem e cálculo aplicados) → **Resultado** (`storytelling.findings` e `answer` — impacto quantificado e achado acionável).
- **Estilo limpo**:
  - Evite parênteses explicativos no texto corrido, frases de enchimento, clichês de IA e adjetivação promocional.
  - Use vocabulário natural de negócio (`queda`, `menor movimento`) em vez de jargão literal de gráfico (`vale`).
- **Separação entre executivo e técnico**:
  - `index.html#case/<slug>` (`assets/js/projects-data.js`): linguagem de negócio e resultados; não incluir código DAX, Power Query M ou listas de chaves TMDL.
  - `projects/<slug>/docs/model-doc.html` + `model-doc.js` e `projects/<slug>/README.md`: decisões analíticas por página, estrutura tabular, relacionamentos e catálogo completo de medidas DAX.

---

## 4. Fonte Única da Verdade (`.tmdl` e `scripts/` vs. HTMLs PT e EN)

Os arquivos técnicos dentro de `projects/<slug>/` são a **fonte única da verdade**. Nenhum número, nome técnico ou contagem pode ser inventado, aproximado sem aviso ou mantido desatualizado nos HTMLs/JS.

### Artefatos de Referência

1. **Tabelas, colunas calculadas e medidas DAX**: `projects/<slug>/powerbi/*.SemanticModel/definition/tables/*.tmdl` (incluindo `_Medidas.tmdl` ou `_medidas.tmdl`).
2. **Relacionamentos e chaves**: `projects/<slug>/powerbi/*.SemanticModel/definition/relationships.tmdl`.
3. **Pipelines, auditorias e bases**: `projects/<slug>/scripts/` (ex.: `etl_lh_nautical.py`, `indicium.ipynb`) e `projects/<slug>/data/raw/`.
4. **Conferência executiva**: seção *Indicadores Conferidos no Modelo* em `projects/<slug>/README.md`.

### Regras de Conferência Obrigatória (PT e EN)

Sempre que criar ou editar qualquer case, HTML (`index.html`, `docs/model-doc.html`), arquivo de dados (`projects-data.js`, `docs/model-doc.js`) ou `README.md`, valide 1:1 contra os `.tmdl` e scripts:

1. **KPIs e métricas**: mesmo valor, recorte temporal, definição e unidade nos cards da Home, cabeçalho do case, capa Facade, narrativas PT/EN, `docs/model-doc.js`, `README.md` e imagens de preview. Quando a prosa usar arredondamento para fluidez (ex.: `perto de 27%`), explicite a aproximação e mantenha consistência matemática com o valor exato dos cards (ex.: `26,82%`).
2. **Nomes exatos de tabelas e colunas**: respeite grafia, capitalização, prefixos e acentos literais dos arquivos `.tmdl` (ex.: `dCalendario`, `fVendas`, `_Medidas` em `01-lh-nautical`; `Dados_Papeis`, `LocalDateTable`, `_medidas`, `Data relátorio`, `30D` em `consumo-papel-disbrava`).
3. **Chaves de relacionamento**: toda coluna de origem e destino documentada em `docs/model-doc.html` / `docs/model-doc.js` (PT e EN) e no Mermaid ER do `README.md` deve bater exatamente com `fromColumn` e `toColumn` em `relationships.tmdl`.
4. **Contagem e catálogo de medidas DAX**: a contagem declarada em títulos, cards resumo, `<meta name="description">`, textos de fallback no HTML e objetos `pt`/`en` do `model-doc.js`, bem como nomes de pastas (`displayFolder`), nomes de medidas e expressões DAX, devem corresponder exatamente ao arquivo de medidas `.tmdl`.
   - Referência atual conferida nos `.tmdl`:
     - `01-lh-nautical`: **8 dimensões**, **9 tabelas fato**, **42 relacionamentos** em `relationships.tmdl`, **25 medidas DAX** em `_Medidas.tmdl` e **24 CSVs** em `data/raw/`.
     - `consumo-papel-disbrava`: **3 tabelas** (`Dados_Papeis`, `LocalDateTable`, `_medidas`), **1 relacionamento** em `relationships.tmdl`, **30 medidas DAX** em `_medidas.tmdl` e **1 planilha `.xlsx`** em `data/raw/`.
5. **Scripts e ferramental citados**: só documente scripts, consultas SQL/DuckDB/PostgreSQL, Power Query M ou bases que existam de fato em `projects/<slug>/scripts/`, `powerbi/` e `data/raw/`.

---

## 5. Uso Coordenado das Agent Skills

As skills instaladas em `.agents/skills/` (`design-taste-frontend`, `taste-copywriting`, `copy-editing`, `google-developer-docs` e `humanizer`) operam subordinadas a este padrão:

- Skills de interface (`design-taste-frontend`) não podem alterar a stack estática, introduzir `package.json`/bundlers nem quebrar os toggles de tema claro/escuro e idioma PT-BR/EN.
- Skills de texto e documentação (`taste-copywriting`, `copy-editing`, `humanizer`, `google-developer-docs`) devem melhorar clareza mantendo primeira pessoa, fluxo `problema → método → resultado`, paridade PT/EN e fidelidade absoluta aos números, tabelas, chaves e contagens dos arquivos `.tmdl` e scripts.
