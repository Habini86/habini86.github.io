# Portfólio BI | Habini86

Repositório híbrido hospedado no **GitHub Pages** em `https://habini86.github.io`, unindo uma vitrine web estática sem Node.js ou etapa de build e um monorepo de projetos de Business Intelligence em `projects/`.

## Mapa do Repositório

- `index.html`: Estrutura semântica principal da vitrine web com cards de negócio, narrativa, perguntas respondidas e palco 16:9.
- `assets/css/style.css`: Variáveis CSS para o tema escuro Carvão e Âmbar e o tema claro editorial Papel Quente e Mostarda, escala tipográfica fluida, `[x-cloak]`, scrollbar e `.iframe-frame`.
- `assets/js/tailwind.config.js`: Configuração dos tokens semânticos e das fontes `Space Grotesk`, `Inter` e `JetBrains Mono` para o Tailwind Play CDN.
- `assets/js/projects-data.js`: Fonte única de verdade `window.PORTFOLIO_CONFIG` com perfil, dicionário bilíngue `pt`/`en` e catálogo de projetos.
- `assets/js/app.js`: Componente Alpine.js `portfolioApp` com estado de idioma, tema claro e escuro, seleção de projeto, padrão Facade para `<iframe>` e ícones Lucide.
- `assets/img/thumbs/`: Miniaturas estáticas opcionais dos projetos.
- `projects/`: Diretório padronizado de cases de BI com `data/raw/`, `data/processed/`, `powerbi/`, `scripts/`, `docs/` e `README.md`.
- `.agents/rules/architecture-and-maintenance.md`: Regras imutáveis de arquitetura, separação de responsabilidades e embeds.

## Fluxo Padrão para Novos Projetos

1. **Criar pasta do projeto**: Duplique `projects/01-template-bi/` para `projects/XX-nome-do-projeto/` mantendo as subpastas `data/raw/`, `data/processed/`, `powerbi/`, `scripts/`, `docs/` e o `README.md`.
2. **Versionar dados e `.pbip`**: Salve as bases `.xlsx` ou `.csv` em `data/raw/` consumidas via conector Web pela URL `https://raw.githubusercontent.com/Habini86/habini86.github.io/main/projects/XX-nome-do-projeto/data/raw/...`, dispensando Gateway no Power BI Service, e salve o projeto Power BI Desktop no formato `.pbip` dentro de `powerbi/`.
3. **Publicar na vitrine com storytelling claro e Sistema Híbrido**: Cadastre em `assets/js/projects-data.js` os textos bilíngues `pt`/`en` incluindo `summary`, `businessContext`, `storytelling`, `questions`, `thumbPath`, `previews`, links de código e a `iframeUrl`. Escreva em primeira pessoa com verbos de ação, explicando o negócio antes dos números, evitando parênteses explicativos no texto corrido e usando vocabulário natural de negócio em vez de termos literais de gráfico como `vale`, preferindo expressões diretas como `queda` ou `menor movimento`. Mantenha a casca HTML fixa no Design System da vitrine e adapte a paleta e os visuais de cada novo dashboard Power BI ao setor de negócio.
