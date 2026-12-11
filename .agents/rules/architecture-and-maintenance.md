---
trigger: always_on
description: Regras imutáveis de separação HTML/CSS/JS, estrutura de pastas BI (.pbip/Excel) e embeds Power BI para GitHub Pages
---

# Regras de Arquitetura e Manutenção

1. **Stack Estática Pura**: Utilizar exclusivamente HTML5, Tailwind Play CDN, Alpine.js CDN e Lucide CDN. É proibido introduzir Node.js, `package.json`, `npm`, Vite, React ou qualquer ferramenta de build/transpilação. O site deve funcionar nativamente no GitHub Pages e no VS Code Live Server.
2. **Separação Estrita de Responsabilidades (SoC)**:
   - `index.html`: apenas marcação HTML5 semântica e diretivas Alpine declarativas.
   - `assets/js/tailwind.config.js`: apenas configuração do tema Tailwind.
   - `assets/css/style.css`: apenas regras CSS nativas e utilitárias que não conflitem com o Tailwind (`[x-cloak]`, `:root`, `scroll-behavior`, scrollbar, `.iframe-frame`).
   - `assets/js/projects-data.js`: apenas `window.PORTFOLIO_CONFIG` (perfil, textos `i18n` `pt`/`en` e array `projects` com links e `iframeUrl`).
   - `assets/js/app.js`: apenas lógica reativa do componente Alpine (`portfolioApp`).
   - `projects/<slug>/`: artefatos de engenharia de dados e BI isolados em `data/`, `powerbi/`, `scripts/` e `docs/`.
3. **Caminhos Relativos Explícitos**: Usar exclusivamente caminhos relativos começando com `./assets/...` e `./projects/...`. É proibido usar caminhos iniciados pela raiz absoluta `/`.
4. **Higiene de Versionamento BI**: Nunca versionar `cache.abf`, `localSettings.json`, arquivos `.pbix`/`.pbit` pesados ou arquivos temporários do Excel (`~$*.xlsx`, `~$*.xls`, `~$*.csv`).
5. **Sem JS/JSON Inline no HTML**: Nunca colocar JavaScript complexo inline ou objetos JSON extensos dentro do `index.html`.
6. **Padrão de Embed Power BI (16:9 + Facade)**: Todo embed de relatório Power BI deve usar um container responsivo 16:9 (`aspect-video`) e implementar o padrão Facade click-to-load — o atributo `src` do `<iframe>` só pode ser injetado após interação explícita (clique) do usuário, preservando memória e desempenho do navegador.
