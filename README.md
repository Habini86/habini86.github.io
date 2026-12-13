# Portfólio BI | Habini86

Repositório hospedado no **GitHub Pages** em [habini86.github.io](https://habini86.github.io) que reúne uma **vitrine web 100% estática** e um **monorepo de Business Intelligence** em `./projects/` com bases abertas, projetos `.pbip` em TMDL e PBIR, scripts e documentações bilíngues.

---

## 1. Arquitetura e Separação de Responsabilidades

| Arquivo ou Pasta | Responsabilidade Única |
| :--- | :--- |
| `./index.html` | Marcação HTML5 semântica, skip link, catálogo de projetos, seção `#active-project` e palco 16:9 com diretivas Alpine. |
| `./assets/css/style.css` | Tokens CSS para os temas Carvão e Âmbar e Papel Quente e Mostarda, escala tipográfica fluida com `clamp`, `[x-cloak]`, scrollbar e `.iframe-frame`. |
| `./assets/js/tailwind.config.js` | Configuração do Tailwind Play CDN ligando tokens semânticos como `canvas`, `surface`, `elevated`, `ink` e `accent-*` às variáveis CSS, além das fontes `Space Grotesk`, `Inter` e `JetBrains Mono`. |
| `./assets/js/projects-data.js` | **Fonte única de verdade `window.PORTFOLIO_CONFIG`**: perfil, dicionário bilíngue `pt`/`en` e array `projects`. |
| `./assets/js/app.js` | Lógica reativa Alpine em `portfolioApp`: seleção de case, navegação por hash `#case/<slug>`, alternância de tema e idioma, `isValidLink` e Facade com `preconnect`. |
| `./projects/<slug>/` | Artefatos isolados de cada case: `data/raw/`, `data/processed/`, `powerbi/`, `scripts/`, `docs/` e `README.md`. |

> **Regra de caminhos e versionamento:** utilize apenas caminhos relativos explícitos começando com `./assets/...`, `./projects/...` ou `../../../` dentro de `docs/`. Nunca use caminhos iniciados por `/` e nunca versione `cache.abf`, `localSettings.json`, `.pbix` pesados ou arquivos temporários `~$*`.

---

## 2. Identidade Visual, Escrita e Padrões de UX

A vitrine foi desenhada para que **Tech Leads, Gestores de BI e Recrutadores** conheçam primeiro o perfil profissional e o impacto de negócio de cada projeto antes de explorar os bastidores técnicos:

1. **Identidade Visual Dual, Header Unificado e Alinhamento Editorial:**
   - **Tema Escuro padrão — Paleta Carvão e Âmbar:** fundo em carvão `#0F1115`, cartões em grafite `#181B22` e destaques em âmbar `#F59E0B` e ouro `#FACC15`.
   - **Tema Claro Editorial — Paleta Papel Quente e Mostarda:** fundo em papel `#FAF8F5`, superfície `#F2EFE9`, texto em carvão `#1C1917` e links em âmbar escuro `#B45309`.
   - **Tipografia e Alinhamento de Cards:** títulos e KPIs em `Space Grotesk`, corpo em `Inter` e código em `JetBrains Mono`. Cards irmãos sincronizam suas faixas internas pelo topo com **CSS Subgrid**, títulos equilibrados via `text-wrap: balance`, parágrafos alinhados à esquerda com `text-align: left` e `text-wrap: pretty`, evitando buracos brancos em colunas estreitas, e rodapés travados na mesma régua horizontal.
   - **Header Unificado, Contato Direto e Preferências Sincronizadas:** `index.html` e `docs/model-doc.html` compartilham o mesmo cabeçalho com retorno direto à Home, GitHub, LinkedIn na cor oficial `#0A66C2`, alternância de tema `habini86_bi_theme` e idioma `habini86_bi_lang` em `localStorage`, além de faixa de contato no rodapé com botão **`Copiar E-mail`** e link **`Falar no LinkedIn`**.
2. **Hero Pessoal e Divisão Clara entre Resultados e Bastidores Técnicos:**
   - **Home Introdutória:** apresenta **Vinicius Zerbini** e sua atuação em Business Intelligence e Análise de Dados sem amarrar o portfólio inteiro às ferramentas de um único case.
   - **Página do Case:** foca em contexto de negócio, **O Trabalho Feito**, **O Que Descobri** e **Perguntas Que o Painel Responde** entregando diretamente as descobertas reais, seguida pelo bloco de destaque **Bastidores Técnicos** que leva à documentação técnica.
   - **Documentação do Modelo:** em `docs/model-doc.html`, exibe a linha de raciocínio analítico por página, a estrutura dimensional e o catálogo completo de medidas DAX em acordeão exclusivo com todas as pastas inicialmente fechadas e rolagem automática ao abrir.
   - **Escrita Limpa:** use verbos de ação em primeira pessoa, arredonde percentuais no texto corrido, evite parênteses explicativos e prefira vocabulário natural de negócio como `queda` ou `menor movimento` no lugar de termos literais como `vale`.
3. **Palco 16:9 com Miniatura e Micro-Tags na Home, Preview em Abas e CTA na Barra Superior:**
   - O card do catálogo na Home exibe a miniatura em `assets/img/thumbs/` com carregamento `loading="lazy"` junto das micro-tags de stack do projeto para leitura rápida em segundos.
   - No topo do case, o botão **`Ver Telas do Painel`** rola suavemente até o palco sem alterar o hash da rota e o link **`Script Python`** aponta diretamente para o arquivo `.py` quando houver ETL versionado.
   - Na barra superior do palco 16:9 ficam agrupados as abas de telas reais, o CTA primário **`Carregar Dashboard Interativo`**, **`Encerrar Embed`** e **`Abrir em Tela Cheia`**, deixando as imagens de preview 100% livres sem tampar nenhum KPI do relatório.
   - Ao carregar o relatório, `.iframe-frame--loaded` compensa dinamicamente a barra inferior do Power BI Service em qualquer largura ou nível de zoom, evitando faixas brancas nas laterais.
4. **Sistema Híbrido para Novos Projetos:**
   - **Casca HTML fixa:** mantenha em todos os projetos a mesma estrutura e identidade Carvão e Âmbar ou Papel Quente e Mostarda da vitrine web.
   - **Dashboards Power BI adaptativos ao domínio:** mantenha a disciplina ergonômica de navegação, filtros padronizados e cartões com respiro, mas adapte a paleta institucional e os tipos de gráficos ao setor de cada novo projeto.

---

## 3. Como Criar Cada Componente de um Novo Projeto

### Passo 1 — Criar a estrutura da pasta do case
Duplique `./projects/01-template-bi/` sem alterar o template original para `./projects/XX-nome-do-projeto/`, mantendo a estrutura padrão:

```text
projects/XX-nome-do-projeto/
├── data/
│   ├── raw/          # Bases .csv ou .xlsx originais consumidas via GitHub Raw
│   └── processed/    # Saídas intermediárias se aplicável
├── powerbi/          # Projeto salvo em .pbip com SemanticModel TMDL e Report PBIR
├── scripts/          # Scripts Python, SQL ou notebooks de EDA e ETL
├── docs/             # Documentação HTML bilíngue e imagens de apoio
└── README.md         # Documentação executiva e técnica do case
```

### Passo 2 — Versionar dados Raw e Power BI em `.pbip`
1. Coloque as bases `.csv` ou `.xlsx` em `data/raw/`, que podem ser consumidas via conector Web pela URL `https://raw.githubusercontent.com/Habini86/habini86.github.io/main/projects/XX-nome-do-projeto/data/raw/<arquivo>` sem precisar de Gateway local.
2. No Power BI Desktop, habilite **Salvar projeto do Power BI**, **TMDL** e **PBIR** em *Arquivo > Opções > Recursos de visualização* e salve em `powerbi/`.
3. Documente no `README.md` do projeto o contexto do negócio, o que cada página do painel responde, os KPIs conferidos, o diagrama ER em Mermaid, as medidas DAX reais e os passos para abrir localmente.

### Passo 3 — Cadastrar dinamicamente na vitrine em `./assets/js/projects-data.js`
Não é necessário editar `index.html` nem `app.js`. Adicione um objeto ao array `window.PORTFOLIO_CONFIG.projects` em `./assets/js/projects-data.js` com `accent` usando `'gold'`, `'emerald'`, `'amber'` ou `'slate'`:

```js
{
  id: '02-nome-do-projeto',
  slug: '02-nome-do-projeto',
  category: { pt: 'Comercial e Margem', en: 'Sales and Margin' },
  tools: ['Power BI', 'Python', 'Star Schema'],
  title: {
    pt: 'Nome Direto do Projeto',
    en: 'Direct Project Title'
  },
  summary: {
    pt: 'Resumo de 2 linhas sobre a empresa, o período dos dados e o objetivo do painel.',
    en: '2-line summary covering the company, data period, and report goal.'
  },
  businessContext: {
    pt: {
      aboutBusiness: 'O que a empresa faz, quais canais opera e para quem vende.',
      aboutData: 'Quantos arquivos e tabelas foram usados, período histórico e volume.'
    },
    en: {
      aboutBusiness: 'What the company does, its channels, and its customer profile.',
      aboutData: 'How many files and tables were used, date range, and data volume.'
    }
  },
  storytelling: {
    pt: {
      context: 'Qual problema existia nos dados antes do painel em 2 ou 3 linhas.',
      solution: 'O trabalho entregue ao negócio em linguagem direta.',
      findings: 'O que descobri nos números e qual decisão isso destrava.',
      howToTest: 'Onde filtrar e quais páginas comparar dentro do dashboard.'
    },
    en: {
      context: 'What data or business problem existed prior to the report.',
      solution: 'What I delivered for the business in direct terms.',
      findings: 'What the numbers revealed and what decision it supports.',
      howToTest: 'Which slicers and report pages to test inside the embed.'
    }
  },
  questions: {
    pt: [
      {
        page: 'Estratégico',
        question: 'Pergunta de negócio respondida na primeira página?',
        answer: 'Resposta com a descoberta real exibida no card do case.',
        reasoning: 'Linha de raciocínio técnico exibida na página de documentação.'
      }
    ],
    en: [
      {
        page: 'Strategic',
        question: 'Business question answered on the first page?',
        answer: 'Answer with the real business finding shown on the case card.',
        reasoning: 'Analytical reasoning shown on the technical documentation page.'
      }
    ]
  },
  kpis: [
    { value: { pt: 'R$ 10 Mi', en: 'R$ 10M' }, label: { pt: 'Receita Líq.', en: 'Net Revenue' }, accent: 'gold' },
    { value: { pt: 'R$ 2,5 Mi', en: 'R$ 2.5M' }, label: { pt: 'Lucro Líq.', en: 'Net Profit' }, accent: 'emerald' },
    { value: { pt: '25,0%', en: '25.0%' }, label: { pt: 'Margem Real', en: 'Real Margin' }, accent: 'amber' },
    { value: { pt: '12 Mil', en: '12K' }, label: { pt: 'Pedidos', en: 'Orders' }, accent: 'slate' }
  ],
  thumbPath: './assets/img/thumbs/02-nome-do-projeto.jpg',
  previews: [
    { id: 'estrategico', label: { pt: 'Estratégico', en: 'Strategic' }, src: './projects/02-nome-do-projeto/docs/preview_1.jpg' }
  ],
  iframeUrl: 'https://app.powerbi.com/view?r=SEU_CODIGO_PUBLISH_TO_WEB',
  pbipFolderUrl: 'https://github.com/Habini86/habini86.github.io/tree/main/projects/02-nome-do-projeto/powerbi',
  scriptUrl: 'https://github.com/Habini86/habini86.github.io/blob/main/projects/02-nome-do-projeto/scripts/etl.py',
  dataFolderUrl: 'https://github.com/Habini86/habini86.github.io/tree/main/projects/02-nome-do-projeto/data/raw',
  projectReadmeUrl: 'https://github.com/Habini86/habini86.github.io/blob/main/projects/02-nome-do-projeto/README.md',
  docHtmlPath: './projects/02-nome-do-projeto/docs/model-doc.html'
}
```

### Passo 4 — Criar a Documentação HTML Bilíngue em `docs/`
Para manter tema e idioma sincronizados com a vitrine:
1. Copie `./projects/01-lh-nautical/docs/model-doc.html` e `./projects/01-lh-nautical/docs/model-doc.js` para a pasta `docs/` do novo projeto.
2. Mantenha os caminhos relativos `../../../assets/css/style.css`, `../../../assets/js/tailwind.config.js` e `../../../index.html`.
3. Atualize o dicionário `I18N.pt` e `I18N.en` em `model-doc.js`, incluindo o resumo do negócio, o papel de cada página do relatório e as medidas DAX acompanhadas da pergunta que cada uma resolve.

---

## 4. Como Testar Localmente

1. Abra o repositório no **VS Code** e inicie o **Live Server** sobre `index.html`.
2. Valide em Desktop `1440×900` e Mobile `390×844`:
   - Zero erros no Console JS e zero rolagem horizontal no Mobile.
   - Clique no card do projeto no catálogo e confirme a abertura de `#active-project` com o bloco de negócio, narrativa e perguntas.
   - Teste a troca de tema **`Claro / Escuro`** e idioma **`PT / EN`** na página principal e dentro de `docs/model-doc.html`.
   - Teste **`Carregar Dashboard Interativo`**, **`Encerrar Embed`** e todos os links de código e bases.
