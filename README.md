# Portfólio BI | Habini86

Repositório híbrido para **GitHub Pages** (`habini86.github.io`): combina uma vitrine web 100% estática (HTML5 + Tailwind Play CDN + Alpine.js + Lucide, sem Node.js ou etapa de build) com um monorepo padronizado de projetos de Business Intelligence em `./projects/` (bases `.xlsx`/`.csv`, código aberto `.pbip`/TMDL, scripts e documentações).

## Como Testar Localmente

1. Abra a pasta do repositório no **VS Code**.
2. Inicie o **Live Server** (extensão `ritwickdey.LiveServer`) sobre `index.html` para validar caminhos relativos (`./assets/...`) e embeds sem erros de CORS local.

## Como Publicar um Novo Dashboard (3 Passos)

1. Duplique `./projects/01-template-bi/` para `./projects/XX-nome-do-projeto/` mantendo `data/raw/`, `powerbi/`, `scripts/`, `docs/` e atualizando o `README.md`.
2. Salve as bases em `data/raw/` (consumidas via URL GitHub Raw no Power Query) e salve o projeto Power BI Desktop em formato `.pbip` dentro de `powerbi/`.
3. Adicione o card bilíngue e a URL *Publish to Web* no array `projects` em `./assets/js/projects-data.js`.
