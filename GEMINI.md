# Portfólio BI | Habini86

Repositório híbrido hospedado no **GitHub Pages** (`https://habini86.github.io`), unindo uma vitrine web estática (sem Node.js ou etapa de build) e um monorepo auditável de projetos de Business Intelligence em `projects/`.

## Mapa do Repositório

- `index.html`: Estrutura semântica principal da vitrine web.
- `assets/css/style.css`: Variáveis CSS globais, `[x-cloak]`, scrollbar e acabamento `.iframe-frame` do palco 16:9.
- `assets/js/tailwind.config.js`: Configuração do tema escuro executivo (`slate`, `amber`, `sky`) para o Tailwind Play CDN.
- `assets/js/projects-data.js`: Fonte única de verdade (`window.PORTFOLIO_CONFIG`) com perfil, dicionário bilíngue `pt`/`en` e catálogo de projetos.
- `assets/js/app.js`: Componente Alpine.js (`portfolioApp`) com estado de idioma, seleção de projeto, padrão Facade para `<iframe>` e sincronização de ícones Lucide.
- `assets/img/thumbs/`: Miniaturas estáticas opcionais dos projetos.
- `projects/`: Diretório padronizado de cases de BI (`data/raw/`, `data/processed/`, `powerbi/`, `scripts/`, `docs/`, `README.md`).
- `.agents/rules/architecture-and-maintenance.md`: Regras imutáveis de arquitetura, separação de responsabilidades e embeds.

## Fluxo Padrão para Novos Projetos

1. **Criar pasta do projeto**: Duplique `projects/01-template-bi/` para `projects/XX-nome-do-projeto/` mantendo as subpastas `data/raw/`, `data/processed/`, `powerbi/`, `scripts/`, `docs/` e o `README.md`.
2. **Versionar dados e `.pbip`**: Salve as bases `.xlsx`/`.csv` em `data/raw/` (consumidas via conector Web no Power Query pela URL `https://raw.githubusercontent.com/Habini86/habini86.github.io/main/projects/XX-nome-do-projeto/data/raw/...`, dispensando Gateway no Power BI Service) e salve o projeto Power BI Desktop no formato `.pbip` dentro de `powerbi/`.
3. **Publicar na vitrine**: Cadastre o card bilíngue (`pt`/`en`), links de auditoria e a URL do `<iframe>` (Publish to Web) editando **apenas** `assets/js/projects-data.js`.
