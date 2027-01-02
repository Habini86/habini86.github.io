/**
 * COMO ADICIONAR UM NOVO PROJETO (MULTI-DISCIPLINA — SEM EDITAR HTML/CSS):
 * Consulte os 3 contratos completos em `.agents/skills/novo-case/SKILL.md`:
 *
 * 1. Power BI (`track: 'bi'`, `stage.mode: 'powerbi-embed'`):
 *    Duplique `projects/01-template-bi/`, audite 1:1 contra `.pbip/.tmdl/.pbir`,
 *    preencha `thumbPath`, `previews[]`, `iframeUrl`, `pbipFolderUrl` e `docHtmlPath`.
 *
 * 2. Automação / n8n / RPA (`track: 'automation'`, `stage.mode: 'architecture-flow'`):
 *    Use `impactDelta: { before, after }`, `stage: { mode: 'architecture-flow', layout: 'pipeline' | 'flow', steps: [...] }`
 *    e `links[]` (`type: 'workflow' | 'sql' | 'script' | 'readme' | 'doc'`) com payloads anonimizados (LGPD).
 *
 * 3. SQL / Python (`track: 'sql' | 'python'`, `stage.mode: 'code-showcase' | 'gallery'`):
 *    Use `stage: { mode: 'code-showcase', codeTabs: [{ id, label, lang, summary, code }] }`
 *    (renderizado via `x-text`, seguro contra XSS) ou `mode: 'gallery'` com `previews[]`.
 *
 * REGRA DE FILTRO AUTOMÁTICO:
 * `availableTracks` exibe a barra de filtros apenas quando houver >= 2 trilhas distintas publicadas.
 * Escreva sempre em 1ª pessoa ativa com paridade 100% `pt`/`en`, sem telefone celular.
 */

window.PORTFOLIO_CONFIG = {
  profile: {
    name: 'Vinicius Zerbini',
    username: 'Habini86',
    email: 'vinicius11234585@gmail.com',
    githubUrl: 'https://github.com/Habini86',
    linkedinUrl: 'https://www.linkedin.com/in/vinicius-zerbini',
    role: {
      pt: 'Analista de Dados & BI | SQL, Power BI, Python & Automação',
      en: 'Data & BI Analyst | SQL, Power BI, Python & Automation'
    },
    location: {
      pt: 'Palmas, TO — Remoto, Híbrido ou Presencial',
      en: 'Palmas, TO (Brazil) — Remote, Hybrid, or On-site'
    },
    educationBadge: {
      pt: 'Graduação Superior em ADS — IFTO (Concluído)',
      en: 'Higher Education Degree in Systems Analysis & Dev — IFTO (Completed)'
    },
    cvOptions: [
      {
        id: 'analise-dados-bi',
        path: './assets/cv/vinicius-zerbini-analise-dados-bi.pdf',
        filename: 'Vinicius-Zerbini-Analise-Dados-BI.pdf',
        label: { pt: 'Análise de Dados & BI', en: 'Data Analytics & BI' },
        desc: {
          pt: 'Power BI, SQL, Python e Automação',
          en: 'Power BI, SQL, Python & Automation'
        }
      },
      {
        id: 'analista-financeiro',
        path: './assets/cv/vinicius-zerbini-financeiro.pdf',
        filename: 'Vinicius-Zerbini-Analista-Assistente-Financeiro.pdf',
        label: { pt: 'Analista / Assistente Financeiro', en: 'Financial Analyst / Assistant' },
        desc: {
          pt: 'Conciliação, ERP, Excel e Power BI',
          en: 'Reconciliation, ERP, Excel & Power BI'
        }
      }
    ],
    highlights: [
      {
        value: { pt: 'R$ 480 mil', en: 'R$ 480K' },
        label: {
          pt: 'regularizados no ERP (-70% pendências)',
          en: 'reconciled in ERP (-70% backlog)'
        },
        accent: 'gold'
      },
      {
        value: { pt: '8h/sem', en: '8h/wk' },
        label: {
          pt: 'poupadas em 48 empresas via RPA',
          en: 'saved across 48 companies via RPA'
        },
        accent: 'emerald'
      },
      {
        value: { pt: '~50/mês', en: '~50/mo' },
        label: {
          pt: 'chamados padronizados (n8n + GLPI + SQL)',
          en: 'tickets standardized (n8n + GLPI + SQL)'
        },
        accent: 'amber'
      }
    ]
  },

  tracks: [
    { id: 'all', label: { pt: 'Todos', en: 'All' } },
    { id: 'bi', label: { pt: 'Power BI & BI', en: 'Power BI & BI' } },
    { id: 'automation', label: { pt: 'Automação & RPA', en: 'Automation & RPA' } },
    { id: 'sql', label: { pt: 'SQL & Dados', en: 'SQL & Data' } },
    { id: 'python', label: { pt: 'Python & ETL', en: 'Python & ETL' } }
  ],

  skills: {
    groups: [
      { id: 'bi', label: { pt: 'Power BI & Modelagem', en: 'Power BI & Modeling' } },
      { id: 'data-sql', label: { pt: 'SQL & Dados', en: 'SQL & Data' } },
      { id: 'automation-ai', label: { pt: 'Automação & IA', en: 'Automation & AI' } },
      { id: 'finance-erp', label: { pt: 'Finanças & ERP', en: 'Finance & ERP' } }
    ],
    items: [
      {
        id: 'powerbi',
        groupId: 'bi',
        name: 'Power BI & .pbip',
        short: 'BI',
        context: { pt: 'Dashboards e versionamento Git', en: 'Dashboards & Git versioning' },
        summary: {
          pt: 'Construo painéis executivos e operacionais em formato .pbip com TMDL e PBIR, garantindo auditoria completa de modelo, páginas e medidas fora de binários fechados.',
          en: 'I build executive and operational reports in .pbip format with TMDL and PBIR so models, pages, and measures stay auditable in Git.'
        },
        deliverables: {
          pt: [
            'LH Nautical com 3 páginas, 25 medidas e 42 relacionamentos versionados.',
            'Grupo Disbrava com 2 páginas, 30 medidas e publicação web sob demanda.'
          ],
          en: [
            'LH Nautical with 3 pages, 25 measures, and 42 versioned relationships.',
            'Grupo Disbrava with 2 pages, 30 measures, and on-demand web embed.'
          ]
        },
        evidences: [
          { type: 'case', target: '01-lh-nautical', label: { pt: 'Case LH Nautical', en: 'LH Nautical Case' } },
          { type: 'case', target: 'consumo-papel-disbrava', label: { pt: 'Case Disbrava', en: 'Disbrava Case' } }
        ]
      },
      {
        id: 'dax',
        groupId: 'bi',
        name: 'DAX',
        short: 'KPIs',
        context: { pt: 'Cálculos financeiros e auditoria', en: 'Financial math & auditing' },
        summary: {
          pt: 'Escrevo medidas em nível de linha e contexto controlado com SUMX, RELATED, TREATAS, EXCEPT e SELECTEDVALUE, evitando ambiguidade bidirecional global.',
          en: 'I write row-level and scoped-context measures using SUMX, RELATED, TREATAS, EXCEPT, and SELECTEDVALUE while avoiding global bidirectional ambiguity.'
        },
        deliverables: {
          pt: [
            'Margem real líquida de 26,82% e ciclo de caixa de 32 dias na LH Nautical.',
            'Normalização de ciclos irregulares de 25 a 55 dias para base 30D na Disbrava.'
          ],
          en: [
            '26.82% real net margin and 32-day cash cycle in LH Nautical.',
            'Normalized 25–55 day reading cycles onto a 30D baseline in Disbrava.'
          ]
        },
        evidences: [
          { type: 'case', target: '01-lh-nautical', label: { pt: '25 medidas LH Nautical', en: '25 LH Nautical measures' } },
          { type: 'case', target: 'consumo-papel-disbrava', label: { pt: '30 medidas Disbrava', en: '30 Disbrava measures' } }
        ]
      },
      {
        id: 'powerquery',
        groupId: 'bi',
        name: 'Power Query M',
        short: 'ETL',
        context: { pt: 'Ingestão e tratamento sem Gateway', en: 'Ingestion & shaping without Gateway' },
        summary: {
          pt: 'Estruturo consultas parametrizadas, tipagem rigorosa e limpeza de bases CSV e Excel diretamente no Power Query M, preservando rastreabilidade da origem.',
          en: 'I build parameterized queries, strict typing, and CSV/Excel cleanup directly in Power Query M while preserving source traceability.'
        },
        deliverables: {
          pt: [
            'Ingestão parametrizada dos 24 CSVs do ERP na LH Nautical.',
            'Carga embarcada via Table.FromRows das 13 leituras na Disbrava.'
          ],
          en: [
            'Parameterized ingestion of 24 ERP CSVs in LH Nautical.',
            'Embedded Table.FromRows load of 13 meter readings in Disbrava.'
          ]
        },
        evidences: [
          { type: 'case', target: 'consumo-papel-disbrava', label: { pt: 'Ver Case Disbrava', en: 'View Disbrava Case' } },
          { type: 'exp', target: 'exp-disbrava', label: { pt: 'Atuação na Disbrava', en: 'Disbrava Role' } }
        ]
      },
      {
        id: 'starschema',
        groupId: 'bi',
        name: 'Star Schema',
        short: 'Model',
        context: { pt: 'Modelagem dimensional escalável', en: 'Scalable dimensional modeling' },
        summary: {
          pt: 'Separo fatos de dimensões com calendário único e relacionamentos 1:* unidirecionais para manter performance estável e métricas consistentes entre áreas.',
          en: 'I separate facts and dimensions with a single calendar table and 1:* single-direction relationships for stable performance and trustworthy KPIs.'
        },
        deliverables: {
          pt: [
            '8 dimensões, 9 tabelas fato e 42 relacionamentos (30 ativos / 12 inativos).',
            'Auto Time Intelligence desativado com dCalendario centralizada.'
          ],
          en: [
            '8 dimensions, 9 fact tables, and 42 relationships (30 active / 12 inactive).',
            'Auto Time Intelligence disabled with a centralized dCalendario.'
          ]
        },
        evidences: [
          { type: 'case', target: '01-lh-nautical', label: { pt: 'Ver Modelo LH Nautical', en: 'View LH Nautical Model' } }
        ]
      },
      {
        id: 'postgresql',
        groupId: 'data-sql',
        name: 'PostgreSQL & SQL',
        short: 'SQL',
        context: { pt: 'Consultas, SLA e controle de sessões', en: 'Queries, SLA & session state' },
        summary: {
          pt: 'Estruturo consultas com JOINs, CTEs, Views e agregações para auditar cadastros, medir SLA de chamados e controlar sessões de automação em produção.',
          en: 'I write queries with JOINs, CTEs, Views, and aggregations to audit records, track ticket SLAs, and manage automation session state in production.'
        },
        deliverables: {
          pt: [
            'Histórico e gargalos de atendimento no GLPI acompanhados via PostgreSQL no Detran-TO.',
            'DDL e validação CSV vs SQL com proteção de zeros à esquerda na LH Nautical.'
          ],
          en: [
            'GLPI service history and SLA bottlenecks monitored via PostgreSQL at Detran-TO.',
            'DDL and CSV-vs-SQL validation protecting leading zeros in LH Nautical.'
          ]
        },
        evidences: [
          { type: 'exp', target: 'exp-detran', label: { pt: 'Atuação no Detran-TO', en: 'Detran-TO Role' } },
          { type: 'case', target: '01-lh-nautical', label: { pt: 'Validação LH Nautical', en: 'LH Nautical Audit' } }
        ]
      },
      {
        id: 'duckdb',
        groupId: 'data-sql',
        name: 'DuckDB',
        short: 'OLAP',
        context: { pt: 'Validação analítica local', en: 'Local analytical validation' },
        summary: {
          pt: 'Uso DuckDB para consultar grandes lotes de CSVs localmente em SQL antes da modelagem no Power BI, checando chaves, nulos e reconciliação de totais.',
          en: 'I use DuckDB to query CSV batches locally in SQL before Power BI modeling, checking keys, nulls, and total reconciliation.'
        },
        deliverables: {
          pt: [
            'Auditoria de integridade sobre 49 mil pedidos e 810 mil itens vendidos.',
            'Reconciliação de receita bruta, impostos e devoluções antes do PBIP.'
          ],
          en: [
            'Integrity audit across 49K orders and 810K items sold.',
            'Gross revenue, tax, and return reconciliation prior to PBIP modeling.'
          ]
        },
        evidences: [
          { type: 'case', target: '01-lh-nautical', label: { pt: 'Case LH Nautical', en: 'LH Nautical Case' } }
        ]
      },
      {
        id: 'python',
        groupId: 'data-sql',
        name: 'Python & Pandas',
        short: 'Py',
        context: { pt: 'ETL, EDA e automação de planilhas', en: 'ETL, EDA & spreadsheet pipelines' },
        summary: {
          pt: 'Escrevo scripts em Python e Pandas para auditar esquemas, padronizar arquivos operacionais e alimentar rotinas automáticas integradas ao Google Sheets.',
          en: 'I write Python and Pandas scripts to audit schemas, standardize operational files, and feed automated pipelines into Google Sheets.'
        },
        deliverables: {
          pt: [
            'Pipeline etl_lh_nautical.py e notebook indicium.ipynb versionados no GitHub.',
            'Integração Python no PythonAnywhere com Google Apps Script na Disbrava.'
          ],
          en: [
            'etl_lh_nautical.py script and indicium.ipynb notebook versioned on GitHub.',
            'PythonAnywhere scripts paired with Google Apps Script at Disbrava.'
          ]
        },
        evidences: [
          { type: 'case', target: '01-lh-nautical', label: { pt: 'Script LH Nautical', en: 'LH Nautical Script' } },
          { type: 'exp', target: 'exp-disbrava', label: { pt: 'Atuação na Disbrava', en: 'Disbrava Role' } }
        ]
      },
      {
        id: 'dataquality',
        groupId: 'data-sql',
        name: { pt: 'Auditoria de Dados', en: 'Data Auditing' },
        short: 'QA',
        context: { pt: 'Consistência e confiabilidade', en: 'Consistency & reliability' },
        summary: {
          pt: 'Cruzo tabelas do ERP, notas fiscais e cadastros para expor lacunas silenciosas antes que elas cheguem aos relatórios da diretoria.',
          en: 'I cross-check ERP tables, invoices, and master data to catch silent gaps before numbers reach executive reports.'
        },
        deliverables: {
          pt: [
            'Identificação de 7.335 pedidos pagos ou confirmados sem NF-e na LH Nautical.',
            'Auditoria cadastral e de qualidade no GLPI no Detran-TO.'
          ],
          en: [
            'Flagged 7,335 paid or confirmed orders missing NF-e in LH Nautical.',
            'Record quality and consistency auditing in GLPI at Detran-TO.'
          ]
        },
        evidences: [
          { type: 'case', target: '01-lh-nautical', label: { pt: 'Auditoria NF-e', en: 'NF-e Audit' } },
          { type: 'exp', target: 'exp-detran', label: { pt: 'Qualidade no Detran-TO', en: 'Detran-TO Quality' } }
        ]
      },
      {
        id: 'n8n',
        groupId: 'automation-ai',
        name: 'n8n & APIs REST',
        short: 'Flow',
        context: { pt: 'Orquestração de atendimento', en: 'Service orchestration' },
        summary: {
          pt: 'Desenvolvo fluxos no n8n conectando webhooks, APIs REST e banco de dados para eliminar registros informais e padronizar a entrada de demandas.',
          en: 'I build n8n workflows linking webhooks, REST APIs, and databases to eliminate ad-hoc requests and standardize ticket intake.'
        },
        deliverables: {
          pt: [
            'Chatbot WhatsApp via Evolution API integrado ao GLPI com sessões no PostgreSQL.',
            'Cerca de 50 chamados mensais padronizados no Detran-TO.'
          ],
          en: [
            'WhatsApp bot via Evolution API integrated with GLPI and PostgreSQL sessions.',
            'Around 50 monthly tickets standardized at Detran-TO.'
          ]
        },
        evidences: [
          { type: 'exp', target: 'exp-detran', label: { pt: 'Ver Entrega no Detran-TO', en: 'View Detran-TO Delivery' } }
        ]
      },
      {
        id: 'powerautomate',
        groupId: 'automation-ai',
        name: 'Power Automate',
        short: 'RPA',
        context: { pt: 'Extração contábil repetitiva', en: 'Repetitive accounting extraction' },
        summary: {
          pt: 'Automatizo downloads, navegação e consolidação de relatórios em desktop com Power Automate para devolver horas semanais à gestão.',
          en: 'I automate desktop downloads, navigation, and report consolidation with Power Automate to return weekly hours to management.'
        },
        deliverables: {
          pt: [
            'Extração automática de relatórios contábeis de 48 empresas do grupo.',
            'Economia de 8 horas semanais da diretoria financeira na Disbrava Ford.'
          ],
          en: [
            'Automated accounting report extraction for 48 group companies.',
            '8 hours saved per week for finance leadership at Disbrava Ford.'
          ]
        },
        evidences: [
          { type: 'exp', target: 'exp-disbrava', label: { pt: 'Ver Entrega na Disbrava', en: 'View Disbrava Delivery' } }
        ]
      },
      {
        id: 'appsscript',
        groupId: 'automation-ai',
        name: 'Apps Script',
        short: 'GAS',
        context: { pt: 'Automação leve em nuvem', en: 'Lightweight cloud automation' },
        summary: {
          pt: 'Conecto scripts Python a planilhas Google Sheets com Apps Script para manter controles operacionais atualizados sem intervenção manual.',
          en: 'I connect Python scripts to Google Sheets via Apps Script to keep operational trackers up to date without manual work.'
        },
        deliverables: {
          pt: [
            'Atualização automatizada de controles financeiros e operacionais na Disbrava.',
            'Eliminação de etapas manuais de download e formatação.'
          ],
          en: [
            'Automated refresh of financial and operational sheets at Disbrava.',
            'Eliminated manual download and formatting steps.'
          ]
        },
        evidences: [
          { type: 'exp', target: 'exp-disbrava', label: { pt: 'Atuação na Disbrava', en: 'Disbrava Role' } }
        ]
      },
      {
        id: 'genai',
        groupId: 'automation-ai',
        name: { pt: 'IA com LGPD', en: 'AI & Privacy (LGPD)' },
        short: 'AI',
        context: { pt: 'Aceleração técnica segura', en: 'Safe technical acceleration' },
        summary: {
          pt: 'Utilizo Claude e Gemini com prompts estruturados para revisar SQL, acelerar fluxos n8n e documentar modelos sem expor dados sensíveis.',
          en: 'I use Claude and Gemini with structured prompts to review SQL, accelerate n8n flows, and document models without exposing sensitive data.'
        },
        deliverables: {
          pt: [
            'Revisão de consultas PostgreSQL e documentação técnica no Detran-TO.',
            'Aceleração de scripts Python e medidas DAX na Disbrava respeitando LGPD.'
          ],
          en: [
            'PostgreSQL review and technical documentation at Detran-TO.',
            'Faster Python scripts and DAX authoring at Disbrava with strict privacy care.'
          ]
        },
        evidences: [
          { type: 'exp', target: 'exp-detran', label: { pt: 'Uso no Detran-TO', en: 'Detran-TO Usage' } },
          { type: 'exp', target: 'exp-disbrava', label: { pt: 'Uso na Disbrava', en: 'Disbrava Usage' } }
        ]
      },
      {
        id: 'dre',
        groupId: 'finance-erp',
        name: { pt: 'DRE & Margem Real', en: 'P&L & Real Margin' },
        short: 'P&L',
        context: { pt: 'Visão líquida de resultado', en: 'Net profitability view' },
        summary: {
          pt: 'Estruturo DRE líquida separando impostos, devoluções e CMV da receita bruta para apoiar precificação e leitura real de resultado por unidade.',
          en: 'I build net P&L views separating taxes, returns, and COGS from gross revenue so leadership sees true margin by unit.'
        },
        deliverables: {
          pt: [
            'Apuração de R$ 1,13 Bi líquidos e R$ 302,42 Mi de lucro real na LH Nautical.',
            'Pacote mensal conciliado para apoio à DRE na Disbrava Ford.'
          ],
          en: [
            'Consolidated R$ 1.13B net revenue and R$ 302.42M real profit in LH Nautical.',
            'Monthly reconciled package supporting P&L closing at Disbrava Ford.'
          ]
        },
        evidences: [
          { type: 'case', target: '01-lh-nautical', label: { pt: 'DRE LH Nautical', en: 'LH Nautical P&L' } },
          { type: 'exp', target: 'exp-disbrava', label: { pt: 'Fechamento Disbrava', en: 'Disbrava Closing' } }
        ]
      },
      {
        id: 'conciliacao',
        groupId: 'finance-erp',
        name: { pt: 'Conciliação ERP', en: 'ERP Reconciliation' },
        short: 'ERP',
        context: { pt: 'Saneamento de títulos e saldos', en: 'Balance & ledger cleanup' },
        summary: {
          pt: 'Cruzo recebimentos, notas fiscais, repasses de marketplace e títulos em aberto no ERP DealerNet para zerar divergências financeiras.',
          en: 'I cross-check receipts, invoices, marketplace payouts, and open items inside the DealerNet ERP to eliminate balance discrepancies.'
        },
        deliverables: {
          pt: [
            'Redução de 70% das pendências históricas em 3 concessionárias: de R$ 682 mil para R$ 200 mil.',
            'Mais de R$ 480 mil regularizados e baixa conciliada do Mercado Livre.'
          ],
          en: [
            '70% backlog reduction across 3 dealerships: from R$ 682K down to R$ 200K.',
            'Over R$ 480K reconciled plus Mercado Livre payout auditing.'
          ]
        },
        evidences: [
          { type: 'exp', target: 'exp-disbrava', label: { pt: 'Ver Resultado Disbrava', en: 'View Disbrava Impact' } }
        ]
      },
      {
        id: 'custos',
        groupId: 'finance-erp',
        name: { pt: 'Gestão de Custos', en: 'Cost Management' },
        short: 'Cost',
        context: { pt: 'Diagnóstico de desperdício', en: 'Waste diagnostics' },
        summary: {
          pt: 'Transformo despesas físicas e centros de custo em indicadores acionáveis para priorizar digitalização e redução de gastos recorrentes.',
          en: 'I turn physical expenses and cost centers into actionable indicators to prioritize digitization and recurring spend reduction.'
        },
        deliverables: {
          pt: [
            '191.695 páginas analisadas apontando 66% do consumo no Financeiro Ford.',
            'Potencial de corte de até 50% do custo estimado de R$ 11.463.'
          ],
          en: [
            '191,695 pages analyzed showing 66% concentration in Ford Finance.',
            'Potential cut of up to 50% from R$ 11,463 estimated spend.'
          ]
        },
        evidences: [
          { type: 'case', target: 'consumo-papel-disbrava', label: { pt: 'Case Consumo de Papel', en: 'Paper Audit Case' } }
        ]
      },
      {
        id: 'sla',
        groupId: 'finance-erp',
        name: { pt: 'Indicadores SLA', en: 'SLA Indicators' },
        short: 'SLA',
        context: { pt: 'Gargalos de atendimento', en: 'Service bottlenecks' },
        summary: {
          pt: 'Transformo dados brutos de fila e atendimento em métricas gerenciais de prazo para cobrança de fornecedores e melhoria de processo.',
          en: 'I turn raw queue and ticket logs into management SLA metrics to follow up on vendors and improve workflows.'
        },
        deliverables: {
          pt: [
            'Monitoramento contínuo de chamados e gargalos no GLPI no Detran-TO.',
            'Suporte presencial e remoto a mais de 80 usuários na Disbrava Ford.'
          ],
          en: [
            'Ongoing ticket and bottleneck monitoring in GLPI at Detran-TO.',
            'On-site and remote support for 80+ users at Disbrava Ford.'
          ]
        },
        evidences: [
          { type: 'exp', target: 'exp-detran', label: { pt: 'SLA no Detran-TO', en: 'Detran-TO SLA' } },
          { type: 'exp', target: 'exp-disbrava', label: { pt: 'Suporte na Disbrava', en: 'Disbrava Support' } }
        ]
      }
    ]
  },

  career: {
    experience: [
      {
        id: 'exp-detran',
        current: true,
        company: 'Detran-TO',
        role: {
          pt: 'Analista de TI | Dados, Indicadores e Automação de Processos',
          en: 'IT Analyst | Data, Indicators & Process Automation'
        },
        period: { pt: 'Mai 2026 – Presente', en: 'May 2026 – Present' },
        location: { pt: 'Araguaína, TO', en: 'Araguaína, TO, Brazil' },
        progression: null,
        impactDelta: {
          before: { pt: 'Pedidos informais', en: 'Ad-hoc requests' },
          after: { pt: '~50 chamados/mês padronizados', en: '~50 tickets/mo standardized' }
        },
        summary: {
          pt: 'Atuo na sustentação de sistemas críticos, na análise de dados operacionais e na automação do atendimento técnico às unidades.',
          en: 'I support critical systems, analyze operational data, and automate technical service intake across regional units.'
        },
        bullets: {
          pt: [
            'Desenvolvi do zero um chatbot no n8n integrando WhatsApp via Evolution API ao GLPI, com PostgreSQL controlando sessões e consulta de tickets, padronizando cerca de 50 atendimentos mensais.',
            'Estruturo consultas SQL no PostgreSQL com JOINs, CTEs, Views e agregações para extrair históricos, auditar consistência cadastral, calcular SLA e mapear gargalos recorrentes.',
            'Transformo dados de atendimento em indicadores gerenciais e mantenho sistemas, biometria de CNH, rede local e acessos vinculados ao CPF em conformidade com a LGPD.',
            'Uso Claude e Gemini com prompts estruturados para acelerar fluxos n8n, revisar SQL e documentar processos sem expor dados sensíveis.'
          ],
          en: [
            'I built an n8n chatbot from scratch integrating WhatsApp via Evolution API into GLPI, using PostgreSQL to manage sessions and ticket lookups for ~50 standardized requests monthly.',
            'I write PostgreSQL queries with JOINs, CTEs, Views, and aggregations to pull history, audit records, calculate SLAs, and map recurring bottlenecks.',
            'I convert service data into management indicators while maintaining critical systems, CNH biometrics, LAN infrastructure, and CPF-linked access under LGPD rules.',
            'I use Claude and Gemini with structured prompts to speed up n8n flows, review SQL, and document processes without exposing sensitive data.'
          ]
        },
        tools: ['PostgreSQL', 'SQL', 'n8n', 'Evolution API', 'GLPI', 'APIs REST', 'SLA', 'LGPD'],
        relatedCaseSlug: ''
      },
      {
        id: 'exp-disbrava',
        current: false,
        company: 'Disbrava Ford',
        role: {
          pt: 'Assistente Administrativo Financeiro | BI, Dados e Automação',
          en: 'Finance & Admin Analyst | BI, Data & Automation'
        },
        period: { pt: 'Out 2023 – Out 2025', en: 'Oct 2023 – Oct 2025' },
        location: { pt: 'Araguaína, TO', en: 'Araguaína, TO, Brazil' },
        progression: {
          pt: 'Evolução interna: comecei no Suporte de TI no 1º ano (Out 2023 – Out 2024) atendendo 80+ usuários e automatizando planilhas, até assumir dedicação exclusiva a Finanças, BI e Automação reportando à diretoria.',
          en: 'Internal growth: started in IT Support during year 1 (Oct 2023 – Oct 2024) assisting 80+ users and automating spreadsheets, moving to full-time Finance, BI, and Automation reporting to leadership.'
        },
        impactDelta: {
          before: { pt: 'R$ 682 mil pendentes', en: 'R$ 682K open backlog' },
          after: { pt: 'R$ 480 mil regularizados (-70%)', en: 'R$ 480K reconciled (-70%)' }
        },
        summary: {
          pt: 'Cuidei de relatórios gerenciais, auditoria no ERP DealerNet, conciliação financeira e automações contábeis para um grupo com 48 empresas.',
          en: 'I handled management reporting, DealerNet ERP auditing, financial reconciliation, and accounting automation across a 48-company group.'
        },
        bullets: {
          pt: [
            'Reduzi em 70% as pendências históricas de três concessionárias, de R$ 682 mil para R$ 200 mil, regularizando mais de R$ 480 mil no ERP.',
            'Automatizei com Power Automate Desktop a extração de relatórios contábeis das 48 empresas para fechamentos mensais e metas semanais, poupando 8 horas semanais da diretoria financeira.',
            'Construí dashboards no Power BI com DAX e Power Query para margem real, fluxo de caixa, contas a receber, inadimplência e diagnóstico de 191.695 páginas impressas.',
            'Integrei scripts Python no PythonAnywhere ao Google Apps Script para atualizar planilhas e executei conciliação bancária, baixas no ERP e auditoria de repasses do Mercado Livre.'
          ],
          en: [
            'I cut legacy backlog by 70% across three dealerships, from R$ 682K down to R$ 200K, reconciling over R$ 480K inside the ERP.',
            'I automated accounting report extraction for 48 companies with Power Automate Desktop for monthly closings and weekly targets, saving 8 hours per week for finance leadership.',
            'I built Power BI dashboards with DAX and Power Query tracking real margin, cash flow, receivables, delinquency, and a 191,695-page paper consumption audit.',
            'I linked PythonAnywhere scripts with Google Apps Script to refresh sheets and handled daily bank reconciliation, ERP postings, and Mercado Livre payout audits.'
          ]
        },
        tools: {
          pt: ['Power BI', 'DAX', 'Power Query', 'Power Automate', 'Python', 'ERP DealerNet', 'Conciliação'],
          en: ['Power BI', 'DAX', 'Power Query', 'Power Automate', 'Python', 'ERP DealerNet', 'Reconciliation']
        },
        relatedCaseSlug: 'consumo-papel-disbrava'
      },
      {
        id: 'exp-dith2',
        current: false,
        company: 'Dith2 Agência Digital',
        role: {
          pt: 'Desenvolvedor Front-end',
          en: 'Front-end Developer'
        },
        period: { pt: 'Fev 2023 – Jun 2023', en: 'Feb 2023 – Jun 2023' },
        location: { pt: 'Araguaína, TO', en: 'Araguaína, TO, Brazil' },
        progression: null,
        impactDelta: null,
        summary: {
          pt: 'Atuei no desenvolvimento e manutenção de sites institucionais responsivos para clientes da agência.',
          en: 'I developed and maintained responsive institutional websites for agency clients.'
        },
        bullets: {
          pt: [
            'Estruturei e publiquei páginas responsivas em WordPress com customizações em HTML e CSS.',
            'Ajustei cada entrega à identidade visual e aos requisitos de performance e responsividade de cada cliente.'
          ],
          en: [
            'I structured and shipped responsive WordPress pages with custom HTML and CSS.',
            'I tailored each delivery to client brand guidelines, performance, and mobile responsiveness.'
          ]
        },
        tools: {
          pt: ['HTML', 'CSS', 'WordPress', 'Responsividade'],
          en: ['HTML', 'CSS', 'WordPress', 'Responsive Design']
        },
        relatedCaseSlug: ''
      }
    ],
    education: [
      {
        institution: 'IFTO — Instituto Federal do Tocantins',
        degree: {
          pt: 'Graduação Superior em Análise e Desenvolvimento de Sistemas',
          en: 'Higher Education Degree in Systems Analysis and Development'
        },
        period: { pt: 'Jan 2023 – Dez 2025 • Concluído', en: 'Jan 2023 – Dec 2025 • Completed' }
      },
      {
        institution: 'IFTO — Instituto Federal do Tocantins',
        degree: {
          pt: 'Técnico Integrado em Informática',
          en: 'Integrated Technical Degree in Informatics'
        },
        period: { pt: 'Jan 2020 – Dez 2022 • Concluído', en: 'Jan 2020 – Dec 2022 • Completed' }
      }
    ],
    certifications: [
      {
        name: { pt: 'SQL (Basic)', en: 'SQL (Basic)' },
        issuer: { pt: 'HackerRank', en: 'HackerRank' }
      },
      {
        name: { pt: 'TypeScript', en: 'TypeScript' },
        issuer: { pt: 'Certificação Técnica', en: 'Technical Certification' }
      },
      {
        name: { pt: 'JavaScript Avançado', en: 'Advanced JavaScript' },
        issuer: { pt: 'Certificação Técnica', en: 'Technical Certification' }
      }
    ]
  },

  contactOptions: {
    purposes: [
      {
        id: 'hiring',
        label: { pt: 'Vaga / Entrevista', en: 'Job / Interview' },
        subject: { pt: 'Oportunidade em Dados e BI', en: 'Data & BI Opportunity' },
        intro: {
          pt: 'Gostaria de conversar sobre uma oportunidade na área de dados e BI.',
          en: 'I would like to discuss a Data & BI opportunity.'
        }
      },
      {
        id: 'bi',
        label: { pt: 'Projeto de Power BI', en: 'Power BI Project' },
        subject: { pt: 'Projeto de Power BI e Indicadores', en: 'Power BI & KPI Project' },
        intro: {
          pt: 'Gostaria de conversar sobre estruturação de indicadores e dashboards no Power BI.',
          en: 'I would like to discuss KPI modeling and Power BI dashboards.'
        }
      },
      {
        id: 'automation',
        label: { pt: 'Automação / n8n / RPA', en: 'Automation / n8n / RPA' },
        subject: { pt: 'Automação de Processos', en: 'Process Automation' },
        intro: {
          pt: 'Gostaria de conversar sobre automação de rotinas com n8n, Power Automate ou Python.',
          en: 'I would like to discuss workflow automation using n8n, Power Automate, or Python.'
        }
      },
      {
        id: 'sql',
        label: { pt: 'Consultoria SQL & Dados', en: 'SQL & Data Consulting' },
        subject: { pt: 'Consultoria em SQL e Dados', en: 'SQL & Data Consulting' },
        intro: {
          pt: 'Gostaria de conversar sobre auditoria, consultas SQL ou modelagem de dados.',
          en: 'I would like to discuss data auditing, SQL queries, or data modeling.'
        }
      }
    ],
    areas: [
      { id: 'data-bi', label: { pt: 'Dados & BI', en: 'Data & BI' } },
      { id: 'finance', label: { pt: 'Financeiro & Controladoria', en: 'Finance & Controlling' } },
      { id: 'operations', label: { pt: 'Operações & SLA', en: 'Operations & SLA' } },
      { id: 'other', label: { pt: 'Outro contexto', en: 'Other context' } }
    ]
  },

  analytics: {
    // Cole aqui a URL do App da Web do Google Apps Script (termina com /exec).
    // Enquanto estiver vazio, nenhum dado é enviado pela rede.
    endpointUrl: 'https://script.google.com/macros/s/AKfycbxJypTRjhow9H6FATEumzA9fMV2_z_x9tBv6RQIMTw6OkO4cx2faga9eDcrbmVgLibSoQ/exec',
    allowedHosts: ['habini86.github.io'],
    enableOnLocalhost: false
  },

  i18n: {
    pt: {
      documentTitle: 'Portfólio BI | Habini86',
      brandTitle: 'Habini86',
      brandSubtitle: 'Portfólio BI',
      navAria: 'Links principais',
      navSectionsAria: 'Navegação das seções',
      navProjects: 'Projetos',
      navSkills: 'Competências',
      navTrajectory: 'Trajetória',
      navContact: 'Contato',
      navMenuOpenAria: 'Abrir menu de navegação',
      navMenuCloseAria: 'Fechar menu de navegação',
      navMenuLabel: 'Menu',
      catalogAria: 'Catálogo de projetos',
      navGithub: 'GitHub',
      navLinkedin: 'LinkedIn',
      langToggleLabel: 'EN',
      langToggleAria: 'Alternar idioma para Inglês',
      themeToLightAria: 'Alternar para tema claro editorial',
      themeToDarkAria: 'Alternar para tema escuro carvão',
      themeToggleLight: 'Claro',
      themeToggleDark: 'Escuro',
      skipToContent: 'Pular para o conteúdo principal',
      heroEyebrow: 'Vinicius Zerbini • Business Intelligence e Dados',
      heroTitle: 'Transformo dados complexos em decisões claras de negócio.',
      heroSubtitle:
        'Estruturo bases de dados, modelo indicadores em Power BI e construo painéis para decisões operacionais e executivas. Em cada projeto, apresento os números encontrados e a documentação técnica do modelo.',
      selectorLabel: 'Selecionar Case',
      catalogLabel: 'Projetos do Portfólio',
      catalogCountSingular: '1 case disponível',
      catalogCountPlural: 'cases disponíveis',
      projectActiveBadge: 'Selecionado',
      goToProjectBtn: 'Abrir case',
      backToCatalogBtn: 'Todos os projetos',
      backToProjectsBtn: 'Voltar aos projetos',
      backToTopBtn: 'Voltar ao início',
      auditPbipBtn: 'Código .pbip no GitHub',
      auditScriptBtn: 'Script Python',
      auditDataBtn: 'Bases de Dados',
      auditReadmeBtn: 'README do Projeto',
      auditDocBtn: 'Documentação do Modelo',
      jumpToStageBtn: 'Ver Telas do Painel',
      previewTabsAria: 'Prévia das páginas do painel',
      businessTitle: 'Sobre o Negócio e os Dados',
      businessLabel: 'O Negócio',
      dataScopeLabel: 'A Base de Dados',
      starContextTitle: 'O Contexto',
      starSolutionTitle: 'O Trabalho Feito',
      starFindingsTitle: 'O Que Descobri',
      questionsSectionTitle: 'Perguntas Que o Painel Responde',
      questionReasoningLabel: 'Como analisei',
      techDeepDiveEyebrow: 'Bastidores Técnicos',
      techDeepDiveTitle: 'Quer ver como cheguei a esses resultados?',
      techDeepDiveDesc:
        'Documentei em uma página técnica o raciocínio analítico de cada aba, a estrutura de dimensões e fatos, os relacionamentos do modelo e todas as fórmulas DAX.',
      techDeepDiveCta: 'Ver Detalhamento Técnico e DAX',
      tipLabel: 'Como explorar',
      stageBadge: 'Palco Interativo 16:9',
      facadeEyebrow: 'Preview Executivo • Power BI',
      facadeTitle: 'Relatório Power BI sob demanda',
      facadeSubtitle:
        'Carregue o relatório ao vivo sob demanda, sem pesar na abertura da página.',
      facadeLoadBtn: 'Carregar Dashboard Interativo',
      unloadBtn: 'Encerrar Embed',
      openFullscreenBtn: 'Abrir em Tela Cheia',
      openFullscreenMobileBtn: 'Abrir Relatório em Tela Cheia',
      mobileStageHint: 'Melhor visualização interativa no celular:',
      iframeTitlePrefix: 'Relatório Power BI interativo:',
      footerContactTitle: 'Vamos conversar sobre dados e BI',
      copyEmailBtn: 'Copiar E-mail',
      emailCopiedBtn: 'E-mail copiado',
      contactLinkedinBtn: 'Falar no LinkedIn',
      footerBuiltWith: 'Site estático no GitHub Pages com HTML5, Tailwind, Alpine.js e Power BI em formato .pbip',
      cookieBannerTitle: 'Aviso de cookies',
      cookieBannerText: 'Este site coleta alguns dados de navegação. Você aceita o uso de cookies?',
      cookieAcceptBtn: 'Aceitar',
      cookieDeclineBtn: 'Recusar',
      footerCookiePrefsBtn: 'Preferências de cookies',
      announceCaseOpened: 'Case aberto:',
      announceHomeReturned: 'Voltou para a página inicial do portfólio.',
      announceThemeDark: 'Tema escuro ativado.',
      announceThemeLight: 'Tema claro ativado.',
      announceLangChanged: 'Idioma alterado para Português.',
      announceEmailCopied: 'E-mail copiado para a área de transferência.',
      announcePreviewChanged: 'Prévia exibida:',
      announceTrackChanged: 'Filtro aplicado:',
      announceSkillChanged: 'Competência selecionada:',
      announceCodeCopied: 'Código copiado para a área de transferência.',
      announceMessageCopied: 'Mensagem pronta copiada para a área de transferência.',
      heroCtaProjects: 'Ver Projetos',
      heroCtaCv: 'Baixar CV (PDF)',
      heroCtaContact: 'Falar Comigo',
      cvMenuTitle: 'Escolha o currículo:',
      cvCheckingLabel: 'Verificando arquivo...',
      cvFallbackPrefix: 'O arquivo solicitado ainda não está publicado. Baixei a versão disponível:',
      cvUnavailableTitle: 'PDFs do currículo em atualização no repositório.',
      cvUnavailableBody: 'Para não abrir uma página vazia, você pode me chamar no LinkedIn ou enviar uma mensagem pronta abaixo.',
      cvUnavailableContactBtn: 'Ir para Contato Guiado',
      cvUnavailableLinkedinBtn: 'Abrir LinkedIn',
      cvDownloadedPrefix: 'Download iniciado:',
      filterTracksAria: 'Filtrar projetos por trilha',
      skillsLabel: 'Competências e Evidências',
      skillsSubtitle: 'Cada competência abaixo leva direto a um case auditável ou a uma entrega real na minha trajetória.',
      skillsKeyboardHint: 'Dica: use as setas do teclado para navegar entre as teclas.',
      skillsDeliverablesLabel: 'Entregas reais',
      skillsEvidenceLabel: 'Ver evidência',
      skillsGridAria: 'Lista interativa de competências',
      trajectoryLabel: 'Trajetória Profissional',
      trajectorySubtitle: 'Da sustentação de TI ao financeiro, BI, SQL e automação em produção.',
      trajectoryCurrentBadge: 'Atual',
      trajectoryDetailsToggle: 'Ver atividades e entregas',
      trajectoryCaseLinkBtn: 'Ver case relacionado',
      educationTitle: 'Formação Acadêmica',
      certificationsTitle: 'Certificações',
      contactSectionTitle: 'Contato Guiado',
      contactSectionSubtitle: 'Monte uma mensagem rápida ou copie o texto pronto caso não use cliente de e-mail no navegador.',
      contactPurposeLabel: '1. Motivo do contato',
      contactAreaLabel: '2. Área ou contexto',
      contactNameLabel: '3. Seu nome ou empresa (opcional)',
      contactNamePlaceholder: 'Ex.: Ana — Empresa X',
      contactPreviewLabel: 'Prévia da mensagem',
      contactToLabel: 'Para',
      contactSubjectLabel: 'Assunto',
      contactMailtoBtn: 'Abrir no E-mail',
      contactCopyMsgBtn: 'Copiar mensagem pronta',
      contactMsgCopiedBtn: 'Mensagem copiada',
      contactDirectHint: 'Acesso direto:',
      codeCopyBtn: 'Copiar código',
      codeCopiedBtn: 'Código copiado',
      codeTabsAria: 'Arquivos de código do case',
      stageArchitectureBadge: 'Arquitetura e Fluxo',
      stageCodeBadge: 'Código Auditável',
      stageGalleryBadge: 'Evidências e Telas',
      auditWorkflowBtn: 'Fluxo n8n (JSON)',
      auditSqlBtn: 'Consultas SQL',
      auditGenericLinkBtn: 'Ver artefato',
      impactDeltaBeforeLabel: 'Antes',
      impactDeltaAfterLabel: 'Depois'
    },
    en: {
      documentTitle: 'BI Portfolio | Habini86',
      brandTitle: 'Habini86',
      brandSubtitle: 'BI Portfolio',
      navAria: 'Main links',
      navSectionsAria: 'Section navigation',
      navProjects: 'Projects',
      navSkills: 'Skills',
      navTrajectory: 'Experience',
      navContact: 'Contact',
      navMenuOpenAria: 'Open navigation menu',
      navMenuCloseAria: 'Close navigation menu',
      navMenuLabel: 'Menu',
      catalogAria: 'Project catalog',
      navGithub: 'GitHub',
      navLinkedin: 'LinkedIn',
      langToggleLabel: 'PT',
      langToggleAria: 'Switch language to Portuguese',
      themeToLightAria: 'Switch to light editorial theme',
      themeToDarkAria: 'Switch to dark charcoal theme',
      themeToggleLight: 'Light',
      themeToggleDark: 'Dark',
      skipToContent: 'Skip to main content',
      heroEyebrow: 'Vinicius Zerbini • Business Intelligence & Data',
      heroTitle: 'Turning complex data into clear business decisions.',
      heroSubtitle:
        'I structure datasets, model Power BI metrics, and build dashboards for operational and executive decisions. Each case pairs the business findings with full technical model documentation.',
      selectorLabel: 'Select Case',
      catalogLabel: 'Portfolio Projects',
      catalogCountSingular: '1 case available',
      catalogCountPlural: 'cases available',
      projectActiveBadge: 'Active',
      goToProjectBtn: 'Open case',
      backToCatalogBtn: 'All projects',
      backToProjectsBtn: 'Back to projects',
      backToTopBtn: 'Back to top',
      auditPbipBtn: '.pbip Code on GitHub',
      auditScriptBtn: 'Python Script',
      auditDataBtn: 'Raw Datasets',
      auditReadmeBtn: 'Project README',
      auditDocBtn: 'Model Documentation',
      jumpToStageBtn: 'Jump to Dashboard',
      previewTabsAria: 'Dashboard page previews',
      businessTitle: 'About the Business & Data',
      businessLabel: 'The Business',
      dataScopeLabel: 'The Dataset',
      starContextTitle: 'The Context',
      starSolutionTitle: 'What I Delivered',
      starFindingsTitle: 'What I Found',
      questionsSectionTitle: 'Questions Answered by the Dashboard',
      questionReasoningLabel: 'How I analyzed it',
      techDeepDiveEyebrow: 'Technical Deep Dive',
      techDeepDiveTitle: 'Want to see how I reached these results?',
      techDeepDiveDesc:
        'Read the technical page for my analytical reasoning per view, table structure, relationships, and every DAX formula in the model.',
      techDeepDiveCta: 'View Technical Details & DAX',
      tipLabel: 'How to explore',
      stageBadge: '16:9 Interactive Stage',
      facadeEyebrow: 'Executive Preview • Power BI',
      facadeTitle: 'On-Demand Power BI Report',
      facadeSubtitle:
        'Load the live report on demand without slowing down page load.',
      facadeLoadBtn: 'Load Interactive Dashboard',
      unloadBtn: 'Close Embed',
      openFullscreenBtn: 'Open Fullscreen',
      openFullscreenMobileBtn: 'Open Report in Fullscreen',
      mobileStageHint: 'Best interactive experience on mobile:',
      iframeTitlePrefix: 'Interactive Power BI report:',
      footerContactTitle: "Let's talk about data and BI",
      copyEmailBtn: 'Copy Email',
      emailCopiedBtn: 'Email copied',
      contactLinkedinBtn: 'Message on LinkedIn',
      footerBuiltWith: 'Static site on GitHub Pages built with HTML5, Tailwind, Alpine.js & Power BI .pbip',
      cookieBannerTitle: 'Cookie notice',
      cookieBannerText: 'This site collects some browsing data. Do you accept cookies?',
      cookieAcceptBtn: 'Accept',
      cookieDeclineBtn: 'Decline',
      footerCookiePrefsBtn: 'Cookie preferences',
      announceCaseOpened: 'Opened case:',
      announceHomeReturned: 'Returned to portfolio home.',
      announceThemeDark: 'Dark theme enabled.',
      announceThemeLight: 'Light theme enabled.',
      announceLangChanged: 'Language switched to English.',
      announceEmailCopied: 'Email copied to clipboard.',
      announcePreviewChanged: 'Showing preview:',
      announceTrackChanged: 'Filter applied:',
      announceSkillChanged: 'Selected skill:',
      announceCodeCopied: 'Code copied to clipboard.',
      announceMessageCopied: 'Formatted message copied to clipboard.',
      heroCtaProjects: 'View Projects',
      heroCtaCv: 'Download CV (PDF)',
      heroCtaContact: 'Get in Touch',
      cvMenuTitle: 'Choose resume:',
      cvCheckingLabel: 'Checking file...',
      cvFallbackPrefix: 'The requested file is not published yet. Downloaded the available version instead:',
      cvUnavailableTitle: 'Resume PDFs are currently being updated in the repository.',
      cvUnavailableBody: 'To avoid a broken page, you can reach out directly on LinkedIn or send a ready-to-copy message below.',
      cvUnavailableContactBtn: 'Go to Guided Contact',
      cvUnavailableLinkedinBtn: 'Open LinkedIn',
      cvDownloadedPrefix: 'Download started:',
      filterTracksAria: 'Filter projects by track',
      skillsLabel: 'Skills & Real Evidence',
      skillsSubtitle: 'Every skill below links directly to an auditable case study or a concrete delivery in my career.',
      skillsKeyboardHint: 'Tip: use arrow keys to move across skill keys.',
      skillsDeliverablesLabel: 'Real deliveries',
      skillsEvidenceLabel: 'View evidence',
      skillsGridAria: 'Interactive skills list',
      trajectoryLabel: 'Experience & Career',
      trajectorySubtitle: 'From IT support into finance, BI, SQL, and production automation.',
      trajectoryCurrentBadge: 'Current',
      trajectoryDetailsToggle: 'View responsibilities and impact',
      trajectoryCaseLinkBtn: 'Open related case',
      educationTitle: 'Education',
      certificationsTitle: 'Certifications',
      contactSectionTitle: 'Guided Contact',
      contactSectionSubtitle: 'Draft a quick message or copy the ready-to-send text if you do not use a desktop mail app.',
      contactPurposeLabel: '1. Reason for reaching out',
      contactAreaLabel: '2. Area or context',
      contactNameLabel: '3. Your name or company (optional)',
      contactNamePlaceholder: 'E.g., Alex — Company X',
      contactPreviewLabel: 'Message preview',
      contactToLabel: 'To',
      contactSubjectLabel: 'Subject',
      contactMailtoBtn: 'Open Email Client',
      contactCopyMsgBtn: 'Copy ready message',
      contactMsgCopiedBtn: 'Message copied',
      contactDirectHint: 'Direct links:',
      codeCopyBtn: 'Copy code',
      codeCopiedBtn: 'Code copied',
      codeTabsAria: 'Case code files',
      stageArchitectureBadge: 'Architecture & Flow',
      stageCodeBadge: 'Auditable Code',
      stageGalleryBadge: 'Evidence & Screens',
      auditWorkflowBtn: 'n8n Workflow (JSON)',
      auditSqlBtn: 'SQL Queries',
      auditGenericLinkBtn: 'Open artifact',
      impactDeltaBeforeLabel: 'Before',
      impactDeltaAfterLabel: 'After'
    }
  },

  projects: [
    {
      id: '01-lh-nautical',
      slug: '01-lh-nautical',
      track: 'bi',
      stage: { mode: 'powerbi-embed' },
      category: {
        pt: 'Varejo Náutico e Operações',
        en: 'Marine Retail & Operations'
      },
      tools: ['Power BI', 'Python', 'Star Schema'],
      title: {
        pt: 'LH Nautical: Margem Real, Canais e Ciclo Financeiro',
        en: 'LH Nautical: Real Margin, Channels & Cash Cycle'
      },
      summary: {
        pt: 'Cruzei 24 tabelas do ERP de uma rede náutica entre 2020 e 2026 para medir lucro líquido real, gargalos de NF\u2011e e ciclo de caixa.',
        en: 'I joined 24 ERP tables from a marine retail network covering 2020 to 2026 to track real net profit, invoice gaps, and cash cycle.'
      },
      businessContext: {
        pt: {
          aboutBusiness:
            'A LH Nautical vende equipamentos e peças náuticas para pessoas físicas e empresas em todo o Brasil, atuando em 14 categorias como motores de popa, eletrônica embarcada, velas, âncoras e segurança. A operação une vendas digitais com 3 lojas físicas e 3 armazéns regionais.',
          aboutData:
            'Trabalhei sobre 24 arquivos CSV exportados do ERP cobrindo 7 anos de histórico, de 2020 a 2026. A base soma 49 mil pedidos, 810 mil itens vendidos, 500 produtos em 1.009 variantes de 12 marcas, 2 mil clientes ativos e 25 fornecedores, incluindo pagamentos, notas fiscais, compras e devoluções.'
        },
        en: {
          aboutBusiness:
            'LH Nautical sells marine equipment and parts to consumers and businesses across Brazil across 14 categories including outboard engines, marine electronics, sails, anchors, and safety gear. Operations combine digital sales with 3 physical stores and 3 regional warehouses.',
          aboutData:
            'I worked with 24 ERP CSV exports spanning 7 years from 2020 to 2026. The dataset covers 49K orders, 810K items sold, 500 products across 1,009 variants from 12 brands, 2K active customers, and 25 suppliers, alongside payments, fiscal invoices, purchasing, and returns.'
        }
      },
      storytelling: {
        pt: {
          context:
            'As vendas do e\u2011commerce, que geram 70% da receita, e das lojas físicas ficavam separadas no ERP sem cruzar impostos, devoluções e custo dos produtos. A gestão não enxergava o lucro real nem os pedidos pagos ainda sem nota fiscal.',
          solution:
            'Unifiquei os 24 CSVs do ERP em um Star Schema conectado por produto, unidade, cliente, pedido e calendário. Organizei DRE líquida, ciclo de caixa e auditoria de NF\u2011e em três visões: Estratégico, Operacional e Faturamento.',
          findings:
            'Consolidei R$ 1,13 Bi em receita líquida e R$ 302,42 Mi de lucro real, com margem de 26,82% e forte alta no 4º trimestre, superando a média mensal acumulada dos 7 anos de R$ 94 Mi. Na auditoria fiscal, expus 7.335 pedidos pagos ou confirmados sem NF\u2011e emitida.',
          howToTest:
            'Filtre por Unidade, Ano e Mês no topo das páginas, compare Lojas Físicas e Armazéns na matriz de performance e navegue entre as visões Estratégico, Operacional e Faturamento.'
        },
        en: {
          context:
            'E\u2011commerce sales, which generate 70% of revenue, and physical store transactions sat in separate ERP tables without tying in taxes, completed returns, and product costs. Management lacked visibility into real net profit and paid orders missing fiscal invoices.',
          solution:
            'I unified all 24 ERP CSVs into a Star Schema linked by product, unit, customer, order, and calendar. I organized net P&L, cash cycle, and NF\u2011e auditing into three views: Strategic, Operational, and Billing.',
          findings:
            'I consolidated R$ 1.13B in net revenue and R$ 302.42M in net profit at a 26.82% margin, with Q4 volume rising above the R$ 94M seven-year monthly average. In fiscal auditing, I flagged 7,335 paid or confirmed orders without an issued invoice.',
          howToTest:
            'Slice by Store or Warehouse, Year, and Month at the top of each page, compare business units in the profitability matrix, and switch across Strategic, Operational, and Billing views.'
        }
      },
      questions: {
        pt: [
          {
            page: 'Estratégico',
            question: 'Quanto sobra de lucro real, qual canal puxa a receita e existe sazonalidade?',
            answer:
              'O lucro líquido soma R$ 302,42 Mi, com margem estável de 26,82% nas 6 unidades. O e\u2011commerce gera 70% da receita e a demanda acompanha a sazonalidade náutica: pico no verão entre dezembro e janeiro e menor movimento em julho.',
            reasoning:
              'Cruzei receita bruta, ICMS, IPI, devoluções concluídas e CMV na curva mensal e na matriz entre armazéns e lojas físicas.'
          },
          {
            page: 'Operacional',
            question: 'Onde estão os gargalos de NF\u2011e, quais dias vendem mais e quem são os clientes mais fiéis?',
            answer:
              '17,59% dos pedidos pagos ou confirmados, somando 7.335 pedidos, estão sem NF\u2011e emitida, gargalo recorrente até 2026. No balcão, quarta, sexta e sábado lideram o faturamento diário, e os 10 clientes mais fiéis compram nas 14 categorias com ticket acima de R$ 36,5 mil.',
            reasoning:
              'Comparei pedidos pagos ou confirmados com notas fiscais emitidas e registradas, medi a média diária presencial por dia da semana e ranqueei clientes por variedade de categorias.'
          },
          {
            page: 'Faturamento',
            question: 'O que mais pesa na DRE, quais categorias lideram e o caixa fecha antes dos fornecedores?',
            answer:
              'Impostos consomem 21% da receita bruta, enquanto devoluções concluídas ficam em 0,5%. Hélices lideram a receita líquida com R$ 107 Mi e o ciclo financeiro fecha com 32 dias de folga, recebendo em 0,5 dia e pagando fornecedores em 32,8 dias.',
            reasoning:
              'Abri a DRE por unidade e categoria e calculei a diferença entre o prazo médio de recebimento em 0,5 dia e o pagamento a fornecedores em 32,8 dias.'
          }
        ],
        en: [
          {
            page: 'Strategic',
            question: 'How much real profit remains, which channel leads revenue, and is there seasonality?',
            answer:
              'Net profit totals R$ 302.42M with a steady 26.82% margin across all 6 business units. E\u2011commerce generates 70% of revenue and demand follows marine seasonality: peaking in summer across December and January and dipping in July.',
            reasoning:
              'I combined gross revenue, ICMS, IPI, completed returns, and COGS across the monthly trend and the warehouse-versus-store matrix.'
          },
          {
            page: 'Operational',
            question: 'Where are NF\u2011e bottlenecks, which weekdays sell best, and who are the most loyal buyers?',
            answer:
              '17.59% of paid or confirmed orders, totaling 7,335 orders, lack an issued invoice, a recurring bottleneck through 2026. Store sales peak on Wednesday, Friday, and Saturday, while the top 10 loyal clients buy across all 14 categories with tickets above R$ 36.5K.',
            reasoning:
              'I cross-checked paid or confirmed orders against issued invoice records, measured daily store revenue by weekday, and ranked clients by category breadth.'
          },
          {
            page: 'Billing',
            question: 'What weighs most on P&L, which categories lead, and does cash arrive before supplier bills?',
            answer:
              'Taxes take 21% of gross revenue while completed returns represent 0.5%. Propellers lead net revenue at R$ 107M, and the cash cycle leaves a 32-day working-capital cushion, collecting in 0.5 days versus 32.8 days to pay suppliers.',
            reasoning:
              'I broke down P&L by unit and category and subtracted the 32.8-day supplier payment average from the 0.5-day customer collection average.'
          }
        ]
      },
      kpis: [
        { value: { pt: 'R$ 1,13 Bi', en: 'R$ 1.13B' }, label: { pt: 'Receita Líq.', en: 'Net Revenue' }, accent: 'gold' },
        { value: { pt: 'R$ 302,42 Mi', en: 'R$ 302.42M' }, label: { pt: 'Lucro Líq.', en: 'Net Profit' }, accent: 'emerald' },
        { value: { pt: '26,82%', en: '26.82%' }, label: { pt: 'Margem Real', en: 'Real Margin' }, accent: 'amber' },
        { value: { pt: '49 Mil', en: '49K' }, label: { pt: 'Pedidos', en: 'Orders' }, accent: 'slate' }
      ],
      thumbPath: './assets/img/thumbs/01-lh-nautical.jpg?v=20261221',
      previews: [
        {
          id: 'estrategico',
          label: { pt: 'Estratégico', en: 'Strategic' },
          src: './projects/01-lh-nautical/docs/preview_estrategico.jpg?v=20261221'
        },
        {
          id: 'operacional',
          label: { pt: 'Operacional', en: 'Operational' },
          src: './projects/01-lh-nautical/docs/preview_operacional.jpg?v=20261221'
        },
        {
          id: 'faturamento',
          label: { pt: 'Faturamento', en: 'Billing' },
          src: './projects/01-lh-nautical/docs/preview_faturamento.jpg?v=20261221'
        }
      ],
      iframeUrl:
        'https://app.powerbi.com/view?r=eyJrIjoiMmEzYjNiYzAtNDJmOS00NTE3LWE2MDctY2Q0OGQzYmQ3MDA4IiwidCI6ImJmYWNkMWU0LWM1M2EtNGEzNS04NTlmLTVhZjdmNDkwZjc2OSJ9&pageName=73cdb22a7d08270352b1',
      pbipFolderUrl:
        'https://github.com/Habini86/habini86.github.io/tree/main/projects/01-lh-nautical/powerbi',
      scriptUrl:
        'https://github.com/Habini86/habini86.github.io/blob/main/projects/01-lh-nautical/scripts/etl_lh_nautical.py',
      dataFolderUrl:
        'https://github.com/Habini86/habini86.github.io/tree/main/projects/01-lh-nautical/data/raw',
      projectReadmeUrl:
        'https://github.com/Habini86/habini86.github.io/blob/main/projects/01-lh-nautical/README.md',
      docHtmlPath: './projects/01-lh-nautical/docs/model-doc.html'
    },
    {
      id: 'consumo-papel-disbrava',
      slug: 'consumo-papel-disbrava',
      track: 'bi',
      stage: { mode: 'powerbi-embed' },
      category: {
        pt: 'Eficiência Operacional e Custos',
        en: 'Operational Efficiency & Costs'
      },
      tools: ['Power BI', 'DAX', 'Power Query'],
      title: {
        pt: 'Grupo Disbrava: Diagnóstico de Consumo de Papel e Processos Manuais',
        en: 'Grupo Disbrava: Paper Consumption & Manual Process Diagnostics'
      },
      summary: {
        pt: 'Diagnostiquei 191.695 páginas impressas em 396 dias para localizar gargalos manuais, normalizar leituras irregulares e medir carga per capita.',
        en: 'I diagnosed 191,695 printed pages over 396 days to locate manual bottlenecks, normalize irregular meter cycles, and measure per-capita load.'
      },
      businessContext: {
        pt: {
          aboutBusiness:
            'O Grupo Disbrava atua no setor automotivo em Araguaína e acompanha o uso físico de papel como indicador direto de rotinas manuais e dispersão de informações entre os setores Financeiro Ford, Pós-Venda Ford e Hyundai Venda.',
          aboutData:
            'Estruturei 13 leituras acumuladas das impressoras formando 12 ciclos de medição ao longo de 396 dias corridos, de julho de 2024 a agosto de 2025. A base reúne contadores separados de impressões via PC e cópias físicas para as 3 localidades e os 32 colaboradores do setor líder.'
        },
        en: {
          aboutBusiness:
            'Grupo Disbrava operates automotive dealerships in Araguaína and tracks physical paper consumption as a direct indicator of manual routines and scattered data across Financeiro Ford, Pós-Venda Ford, and Hyundai Venda.',
          aboutData:
            'I structured 13 cumulative printer meter readings covering 12 measurement cycles over 396 calendar days from July 2024 to August 2025. The dataset separates PC print counters from physical photocopy counters across the 3 units and the 32 employees in the leading department.'
        }
      },
      storytelling: {
        pt: {
          context:
            'Os contadores das impressoras eram coletados em janelas irregulares de 25 a 55 dias corridos. Isso distorcia a comparação mensal e ocultava se o gasto vinha de documentos externos ou de telas impressas no dia a dia.',
          solution:
            'Padronizei as leituras para ciclos equivalentes de 30 dias via coluna calculada em DAX, separei impressões de PC de cópias físicas e criei um painel em duas páginas para auditar custo por resma e carga diária por colaborador.',
          findings:
            'Identifiquei que o Financeiro Ford concentra 66% das 191.695 páginas e que 99% saem direto do computador. O gasto estimado fica entre R$ 5.732 em frente e verso e R$ 11.463 só frente, sinal de rotinas manuais elimináveis.',
          howToTest:
            'Filtre por Localidade, Ano e Mês/Ano no topo das páginas, compare os cenários só frente e frente e verso na Visão Geral e audite cada leitura bruta versus normalizada na Análise Per Capita.'
        },
        en: {
          context:
            'Printer meters were read at irregular intervals from 25 to 55 calendar days. That distorted monthly comparisons and hid whether paper spend came from external paperwork or daily PC printing.',
          solution:
            'I standardized all readings onto a 30-day equivalent baseline using a DAX calculated column, separated PC prints from physical copies, and built a two-page report to audit ream costs and per-employee daily load.',
          findings:
            'I found that Financeiro Ford accounts for 66% of all 191,695 pages, and 99% come straight from PCs. Estimated paper spend ranges from R$ 5,732 with duplex printing to R$ 11,463 single-sided. That points to avoidable manual routines.',
          howToTest:
            'Filter by Location, Year, and Month/Year at the top of each page, compare single-sided versus duplex savings in Overview, and audit raw versus normalized readings in Per Capita Analysis.'
        }
      },
      questions: {
        pt: [
          {
            page: 'Visão Geral',
            question: 'Onde o processo manual se concentra, quanto custa e qual é a origem do papel?',
            answer:
              'O Financeiro Ford responde por 66% com 127.250 páginas, seguido por Pós-Venda Ford com 25% e Hyundai Venda com 8%. Como 99% são impressões de PC contra 1% de cópias, a adoção de frente e verso ou digitalização corta até metade das 383 resmas e dos R$ 11.463 estimados.',
            reasoning:
              'Somei os incrementos mensais por localidade ao longo de 396 dias, calculei a diferença acumulada entre contadores de PC e xerox e precifiquei o custo de R$ 29,90 por resma de 500 folhas.'
          },
          {
            page: 'Análise Per Capita',
            question: 'Qual é o ritmo real por colaborador no Financeiro Ford após corrigir intervalos desiguais?',
            answer:
              'Com os ciclos normalizados para 30 dias, o pico real ocorreu em fevereiro de 2025 com 384 folhas por pessoa, 29% acima da média de 297, e o menor uso em julho com 185 folhas. O setor soma média mensal de 9.490 páginas e ritmo diário de 13,5 folhas por pessoa.',
            reasoning:
              'Normalizei cada ciclo proporcionalmente para 30 dias, dividi o volume pelos 32 colaboradores e por 22 dias úteis e cruzei os valores brutos e ajustados na tabela mensal de auditoria.'
          }
        ],
        en: [
          {
            page: 'Overview',
            question: 'Where are manual processes concentrated, what do they cost, and where do sheets originate?',
            answer:
              'Financeiro Ford accounts for 66% with 127,250 pages, followed by Pós-Venda Ford at 25% and Hyundai Venda at 8%. Because 99% come from PC prints versus 1% physical copies, duplex defaults or digital workflows can cut up to half of the 383 reams and R$ 11,463 estimated cost.',
            reasoning:
              'I summed monthly meter increments per location across 396 days, compared cumulative deltas between PC and copy counters, and modeled costs at R$ 29.90 per 500-sheet ream.'
          },
          {
            page: 'Per Capita Analysis',
            question: 'What is the true workload per employee in Financeiro Ford after fixing uneven intervals?',
            answer:
              'With cycles normalized to 30 days, the real peak occurred in February 2025 at 384 sheets per person, 29% above the 297 average, and the lowest month was July at 185 sheets. The unit averages 9,490 pages per month and 13.5 sheets per person per business day.',
            reasoning:
              'I scaled each reading cycle proportionally to 30 days, divided across 32 employees and 22 business days, and paired raw and normalized metrics inside the monthly audit table.'
          }
        ]
      },
      kpis: [
        { value: { pt: '191.695', en: '191,695' }, label: { pt: 'Páginas Totais', en: 'Total Pages' }, accent: 'gold' },
        { value: { pt: '66%', en: '66%' }, label: { pt: 'Financeiro Ford', en: 'Ford Finance' }, accent: 'amber' },
        { value: { pt: '99%', en: '99%' }, label: { pt: 'Impressão PC', en: 'PC Prints' }, accent: 'emerald' },
        { value: { pt: 'R$ 11.463', en: 'R$ 11,463' }, label: { pt: 'Custo Máximo', en: 'Max Paper Cost' }, accent: 'slate' }
      ],
      thumbPath: './assets/img/thumbs/consumo-papel-disbrava.jpg?v=20261222',
      previews: [
        {
          id: 'visao-geral',
          label: { pt: 'Visão Geral', en: 'Overview' },
          src: './projects/consumo-papel-disbrava/docs/preview_visao_geral.jpg?v=20261222'
        },
        {
          id: 'per-capita',
          label: { pt: 'Análise Per Capita', en: 'Per Capita Analysis' },
          src: './projects/consumo-papel-disbrava/docs/preview_per_capita.jpg?v=20261222'
        }
      ],
      iframeUrl:
        'https://app.powerbi.com/view?r=eyJrIjoiNmQ0MjE2ZmMtZDlkOS00N2I0LWI3ODAtZGIzNzY0ZWFkN2VkIiwidCI6ImJmYWNkMWU0LWM1M2EtNGEzNS04NTlmLTVhZjdmNDkwZjc2OSJ9',
      pbipFolderUrl:
        'https://github.com/Habini86/habini86.github.io/tree/main/projects/consumo-papel-disbrava/powerbi',
      scriptUrl: '',
      dataFolderUrl:
        'https://github.com/Habini86/habini86.github.io/tree/main/projects/consumo-papel-disbrava/data/raw',
      projectReadmeUrl:
        'https://github.com/Habini86/habini86.github.io/blob/main/projects/consumo-papel-disbrava/README.md',
      docHtmlPath: './projects/consumo-papel-disbrava/docs/model-doc.html'
    }
  ]
};
