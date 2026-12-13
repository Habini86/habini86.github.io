# -*- coding: utf-8 -*-
"""Pipeline Analítico e Auditoria de Dados — LH Nautical.

Este script conduz o tratamento e a validação dos 24 arquivos CSV do ERP:
- Análise exploratória via DuckDB sobre pedidos, datas e valores financeiros.
- Inferência automática de tipos SQL e carga estruturada no PostgreSQL.
- Checagens de conformidade, previsão de demanda e recomendação de produtos.
- Geração dos templates visuais usados nas 3 páginas do painel Power BI.
"""

!pip install duckdb

# @title
import duckdb
from google.colab import files

def gerar_e_testar_eda():
    # 1. Armazena a consulta SQL estruturada exatamente como a plataforma pede
    query_sql = """
-- Parte 1: Visão geral da tabela orders
-- Cálculo do total de linhas e do intervalo histórico de registros
SELECT
    COUNT(*) AS quantidade_total_linhas,
    MIN(created_at) AS data_minima,
    MAX(created_at) AS data_maxima
FROM orders;

-- Parte 2: Análise de valores numéricos
-- Extração das métricas descritivas básicas da coluna total
SELECT
    MIN(total) AS valor_minimo,
    MAX(total) AS valor_maximo,
    AVG(total) AS valor_medio
FROM orders;
"""

    # 2. Cria o arquivo fisicamente no Colab
    nome_arquivo = 'questao_1_eda.sql'
    caminho_arquivo = f'/content/{nome_arquivo}'

    with open(caminho_arquivo, 'w', encoding='utf-8') as arquivo:
        arquivo.write(query_sql.strip())

    print(f"✅ Arquivo '{nome_arquivo}' criado com sucesso!")

    # 3. Força o download automático para a sua máquina
    print("⬇️ Iniciando o download automático do arquivo .sql...\n")
    files.download(caminho_arquivo)

    # 4. Conecta no DuckDB, cria a estrutura e exibe o resultado prático
    try:
        print("🚀 Executando a consulta via DuckDB para validação...\n")
        con = duckdb.connect()

        # Truque: Cria uma view virtual para que o SQL puro funcione sobre o CSV
        con.execute("CREATE VIEW orders AS SELECT * FROM read_csv_auto('/content/orders.csv')")

        print("--- Parte 1: Visão Geral da Tabela Orders ---")
        con.sql("""
            SELECT
                COUNT(*) AS quantidade_total_linhas,
                MIN(created_at) AS data_minima,
                MAX(created_at) AS data_maxima
            FROM orders;
        """).show()

        print("\n--- Parte 2: Análise da coluna 'total' ---")
        con.sql("""
            SELECT
                MIN(total) AS valor_minimo,
                MAX(total) AS valor_maximo,
                AVG(total) AS valor_medio
            FROM orders;
        """).show()

    except Exception as e:
        print(f"\n❌ Erro ao executar: {e}")
        print("Verifique se o arquivo 'orders.csv' está na raiz do seu Colab.")

if __name__ == "__main__":
    gerar_e_testar_eda()

"""# Questao 2 - Schema SQL"""

# @title
import os
import csv
from datetime import datetime

def inferir_tipo_dado(valor):
    """
    Analisa uma célula do CSV e tenta inferir
    qual seria o tipo de dado mais restrito no PostgreSQL.
    """
    if not valor or valor.strip() == "":
        return None

    # 1. Tenta converter para Inteiro e verifica o limite do PostgreSQL
    try:
        numero = int(valor)
        if numero > 2147483647 or numero < -2147483648:
            return "BIGINT"
        return "INTEGER"
    except ValueError:
        pass

    # 2. Tenta converter para Numérico/Decimal
    try:
        float(valor)
        return "NUMERIC"
    except ValueError:
        pass

    # 3. Tenta converter para Timestamp
    try:
        valor_limpo = valor.split('.')[0]
        datetime.strptime(valor_limpo, "%Y-%m-%d %H:%M:%S")
        return "TIMESTAMP"
    except ValueError:
        pass

    # 4. Tenta converter para Date simples
    try:
        datetime.strptime(valor, "%Y-%m-%d")
        return "DATE"
    except ValueError:
        pass

    # 5. Tenta identificar Booleanos por texto
    if valor.strip().lower() in ['true', 'false']:
        return "BOOLEAN"

    return "VARCHAR"


def definir_tipo_coluna(valores_coluna, nome_coluna):
    """
    Recebe os dados e o nome da coluna para definir o tipo final.
    Implementa dupla proteção ativa para identificadores.
    """
    # ---------------------------------------------------------
    # PROTEÇÃO 1: HEURÍSTICA DE NOME DA COLUNA (REGRA DE NEGÓCIO)
    # ---------------------------------------------------------
    identificadores_texto = ['cpf', 'tax_id', 'phone', 'postal_code', 'barcode', 'sku', 'number', 'ncm_code', 'key']
    if any(identificador in nome_coluna.lower() for identificador in identificadores_texto):
        return "VARCHAR"

    tipos_encontrados = set()

    for valor in valores_coluna:
        if not valor or valor.strip() == "":
            continue

        # ---------------------------------------------------------
        # PROTEÇÃO 2: HEURÍSTICA DE COMPORTAMENTO DO DADO
        # ---------------------------------------------------------
        if valor.isdigit():
            # Se começar com zero, tem que ser texto para o zero não sumir.
            # Se for maior que 15 dígitos (ex: chave NFe), previne estouro do banco.
            if (valor.startswith('0') and len(valor) > 1) or len(valor) > 15:
                tipos_encontrados.add("VARCHAR")
                continue

        tipo_inferido = inferir_tipo_dado(valor)
        if tipo_inferido:
            tipos_encontrados.add(tipo_inferido)

    # Lógica de precedência
    if "VARCHAR" in tipos_encontrados:
        return "VARCHAR"
    elif "NUMERIC" in tipos_encontrados:
        return "NUMERIC"
    elif "BIGINT" in tipos_encontrados:
        return "BIGINT"
    elif "INTEGER" in tipos_encontrados:
        return "INTEGER"
    elif "TIMESTAMP" in tipos_encontrados:
        return "TIMESTAMP"
    elif "DATE" in tipos_encontrados:
        return "DATE"
    elif "BOOLEAN" in tipos_encontrados:
        return "BOOLEAN"
    else:
        return "VARCHAR"


def gerar_schema_sql(diretorio_csv, arquivo_saida):
    """
    Função orquestradora: varre o diretório, lê os CSVs
    e gera as querys DDL (CREATE TABLE).
    """
    instrucoes_sql = []
    arquivos_csv = [arq for arq in os.listdir(diretorio_csv) if arq.endswith('.csv')]

    print(f"Iniciando análise de {len(arquivos_csv)} arquivos...")
    print("Estratégia: Full Scan + Proteção dupla contra NumericValueOutOfRange e perda de Zeros à esquerda.")

    for nome_arquivo in arquivos_csv:
        nome_tabela = nome_arquivo.replace('.csv', '')
        caminho_arquivo = os.path.join(diretorio_csv, nome_arquivo)

        with open(caminho_arquivo, mode='r', encoding='utf-8') as arquivo:
            leitor = csv.reader(arquivo)
            cabecalhos = next(leitor, None)

            if not cabecalhos:
                continue

            dados_completos = {cabecalho: set() for cabecalho in cabecalhos}

            for linha in leitor:
                for idx_coluna, valor in enumerate(linha):
                    if idx_coluna < len(cabecalhos):
                        dados_completos[cabecalhos[idx_coluna]].add(valor)

            query_create = f"CREATE TABLE {nome_tabela} (\n"
            definicoes_coluna = []

            for coluna in cabecalhos:
                tipo_coluna = definir_tipo_coluna(dados_completos[coluna], coluna)
                definicoes_coluna.append(f"    {coluna} {tipo_coluna}")

            query_create += ",\n".join(definicoes_coluna)
            query_create += "\n);\n"
            instrucoes_sql.append(query_create)

    with open(arquivo_saida, mode='w', encoding='utf-8') as arquivo_sql:
        arquivo_sql.write("\n\n".join(instrucoes_sql))

    print(f"Sucesso! Arquivo '{arquivo_saida}' gerado e estruturado corretamente.")

if __name__ == "__main__":
    gerar_schema_sql('/content', '/content/schema.sql')

"""# Questão 3 - Carregamento"""

!apt-get install postgresql postgresql-contrib -y > /dev/null
!service postgresql start
!pip install sqlalchemy

# 1. Garante a senha do usuário
!sudo -u postgres psql -P pager=off -c "ALTER USER postgres PASSWORD 'admin';"

# 2. Expulsa qualquer conexão "fantasma"
!sudo -u postgres psql -P pager=off -c "SELECT pg_terminate_backend(pg_stat_activity.pid) FROM pg_stat_activity WHERE pg_stat_activity.datname = 'lh_nautical_raw' AND pid <> pg_backend_pid();"

# 3. Tenta dropar o banco
!sudo -u postgres psql -P pager=off -c "DROP DATABASE IF EXISTS lh_nautical_raw;"

# 4. Cria o banco limpo e zerado
!sudo -u postgres psql -P pager=off -c "CREATE DATABASE lh_nautical_raw;"

# @title
import os
import pandas as pd
from sqlalchemy import create_engine, text

def carregar_dados_postgres(diretorio, arquivo_schema, string_conexao):
    """
    Lê os arquivos CSV e carrega os dados no PostgreSQL.
    Passo 1: Lê o arquivo schema.sql, cria a estrutura rígida e conta as execuções.
    Passo 2: Insere os dados brutos sem tratamentos.
    """
    # Cria a engine de conexão com o banco de dados
    engine = create_engine(string_conexao)

    # =================================================================
    # PASSO 1: LER O SCHEMA DO DIRETÓRIO E CRIAR AS TABELAS
    # =================================================================
    caminho_schema = os.path.join(diretorio, arquivo_schema)

    print(f"Buscando o arquivo de estrutura: '{arquivo_schema}'...")

    if os.path.exists(caminho_schema):
        with open(caminho_schema, 'r', encoding='utf-8') as arquivo_sql:
            queries_ddl = arquivo_sql.read()

        # Conta dinamicamente quantas instruções CREATE TABLE existem no log do arquivo
        qtd_tabelas_criadas = queries_ddl.count("CREATE TABLE")

        # Executa as querys de criação de tabela no banco
        with engine.begin() as conexao:
            conexao.execute(text(queries_ddl))

        print(f"Sucesso: Estrutura de {qtd_tabelas_criadas} de 24 tabelas esperadas foi criada no banco de dados!")
    else:
        print(f"Erro: O arquivo '{arquivo_schema}' não foi encontrado no diretório.")
        print("Certifique-se de executar o script de geração de schema primeiro.")
        return # Interrompe o processo se não houver schema

    # =================================================================
    # PASSO 2: CARREGAR OS DADOS BRUTOS (CSVs)
    # =================================================================
    arquivos_csv = [arq for arq in os.listdir(diretorio) if arq.endswith('.csv')]
    print(f"\nIniciando carregamento bruto de {len(arquivos_csv)} arquivos...")

    for nome_arquivo in arquivos_csv:
        nome_tabela = nome_arquivo.replace('.csv', '')
        caminho_arquivo = os.path.join(diretorio, nome_arquivo)

        print(f"Inserindo dados na tabela: {nome_tabela}...")

        # Lê o CSV bruto
        df = pd.read_csv(caminho_arquivo)

        # Insere os dados na estrutura que acabamos de criar.
        df.to_sql(nome_tabela, engine, if_exists='append', index=False, chunksize=10000)

    print("\nProcesso de carregamento bruto concluído com sucesso!")

if __name__ == "__main__":
    # Configuração de conexão (Padrão para avaliação)
    DB_USER = 'postgres'
    DB_PASS = 'admin'
    DB_HOST = 'localhost'
    DB_PORT = '5432'
    DB_NAME = 'lh_nautical_raw'
    DATABASE_URI = f"postgresql://{DB_USER}:{DB_PASS}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

    # Define o diretório atual de forma universal (.) para rodar na máquina do avaliador
    DIRETORIO_ATUAL = "."
    NOME_DO_SCHEMA = "schema.sql"

    carregar_dados_postgres(DIRETORIO_ATUAL, NOME_DO_SCHEMA, DATABASE_URI)

# @title
import os
import pandas as pd
from sqlalchemy import create_engine

def full_compliance_check(diretorio):
    """
    =============================================================================
    AUDITORIA DE INTEGRIDADE (COMPLIANCE CHECK) - DATA QUALITY
    =============================================================================
    Por que este script existe?
    Em pipelines de Engenharia de Dados, o sucesso da execução de um script
    não garante a integridade dos dados. Ingestões brutas podem sofrer perdas
    silenciosas devido a falhas de rede, constraints do banco ou
    tipagem incorreta.

    Este script realiza uma auditoria cruzada:
    1. Lê a origem física (linhas do CSV).
    2. Consulta o destino final (linhas no PostgreSQL).
    3. Prova matematicamente que 100% dos dados foram migrados com sucesso.
    =============================================================================
    """
    # Conecta ao banco local
    engine = create_engine('postgresql://postgres:admin@localhost:5432/lh_nautical_raw')

    arquivos_csv = [arq for arq in os.listdir(diretorio) if arq.endswith('.csv')]

    # As 4 tabelas que compõem a métrica da Questão 3.2
    tabelas_q3_2 = ['customers', 'orders', 'order_items', 'payments']
    detalhes_q3_2 = {} # Dicionário para guardar o breakdown das 4 tabelas
    total_geral_linhas = 0

    print(f"Iniciando Auditoria de Compliance GERAL ({len(arquivos_csv)} tabelas)...\n")
    print(f"{'NOME DA TABELA'.ljust(25)} | {'CSV (Origem)'.ljust(12)} | {'SQL (Destino)'.ljust(13)} | STATUS")
    print("-" * 70)

    for nome_arquivo in arquivos_csv:
        tabela = nome_arquivo.replace('.csv', '')
        caminho_csv = os.path.join(diretorio, nome_arquivo)

        # 1. Conta a origem (CSV)
        df_csv = pd.read_csv(caminho_csv)
        qtd_csv = len(df_csv)

        # 2. Conta o destino (SQL)
        query = f"SELECT COUNT(*) as total FROM {tabela};"
        qtd_sql = pd.read_sql(query, engine)['total'][0]

        # 3. Validação de Qualidade
        status = "✅ SUCESSO" if qtd_csv == qtd_sql else "❌ DATA LOSS"

        print(f"{tabela.ljust(25)} | {str(qtd_csv).ljust(12)} | {str(qtd_sql).ljust(13)} | {status}")

        total_geral_linhas += qtd_sql

        # Isola as tabelas específicas da Questão 3.2 para o relatório final
        if tabela in tabelas_q3_2:
            detalhes_q3_2[tabela] = qtd_sql

    # =================================================================
    # RELATÓRIO FINAL EXECUTIVO (Foco na Questão 3.2)
    # =================================================================
    soma_q3_2 = sum(detalhes_q3_2.values())

    print("\n" + "="*70)
    print("RESUMO EXECUTIVO DE AUDITORIA")
    print("="*70)
    print(f"Total de linhas consolidadas no Data Warehouse bruto: {total_geral_linhas} linhas\n")

    print("BREAKDOWN DA QUESTÃO 3.2 (Métricas Principais):")
    for tab, qtd in detalhes_q3_2.items():
        print(f" -> {tab.ljust(15)}: {qtd} linhas")

    print("-" * 70)
    print(f"VALOR FINAL EXATO PARA A PLATAFORMA (QUESTÃO 3.2): {soma_q3_2}")
    print("="*70)

if __name__ == "__main__":
    # Apontando para a raiz do Colab
    full_compliance_check('/content')

"""# Questão 4 - Análise de clientes"""

# @title
import os
import pandas as pd
from sqlalchemy import create_engine
from google.colab import files

def compliance_e_download_q4():
    print("🔍 INICIANDO PIPELINE DE COMPLIANCE E EXPORTAÇÃO (QUESTÃO 4)...\n")

    # =================================================================
    # 1. MOTOR SQL (PostgreSQL)
    # =================================================================
    print("🚀 Executando motor SQL...")
    engine = create_engine('postgresql://postgres:admin@localhost:5432/lh_nautical_raw')

    query_sql = """
-- ============================================================================
-- OBJETIVO: Mapear o consumo de categorias dos Top 10 clientes de elite.
-- ARQUITETURA: Uso de CTEs isoladas para evitar duplicação do faturamento
-- (produto cartesiano) ao cruzar com a granularidade de itens.
-- ============================================================================

-- CTE 1: Calcula Faturamento, Frequência e Ticket Médio isoladamente na tabela orders
WITH metricas_faturamento AS (
    SELECT
        customer_id,
        SUM(total) AS faturamento_total,
        COUNT(id) AS frequencia,
        (SUM(total) / COUNT(id)) AS ticket_medio
    FROM orders
    GROUP BY customer_id
),

-- CTE 2: Mapeia a diversidade de categorias únicas navegando até o catálogo de produtos
metricas_diversidade AS (
    SELECT
        o.customer_id,
        COUNT(DISTINCT p.category_id) AS diversidade_categorias
    FROM orders o
    JOIN order_items oi ON o.id = oi.order_id
    JOIN product_variants pv ON oi.product_variant_id = pv.id
    JOIN products p ON pv.product_id = p.id
    GROUP BY o.customer_id
),

-- CTE 3: Aplica a regra de negócio (Diversidade >= 13), desempata por customer_id e filtra os Top 10
top_10_elite AS (
    SELECT
        f.customer_id,
        f.ticket_medio,
        d.diversidade_categorias
    FROM metricas_faturamento f
    JOIN metricas_diversidade d ON f.customer_id = d.customer_id
    WHERE d.diversidade_categorias >= 13
    ORDER BY f.ticket_medio DESC, f.customer_id ASC
    LIMIT 10
)

-- CONSULTA FINAL: Agrega o volume de compras por categoria estritamente para o grupo de elite
SELECT
    p.category_id,
    SUM(oi.quantity) AS total_itens_comprados
FROM orders o
JOIN order_items oi ON o.id = oi.order_id
JOIN product_variants pv ON oi.product_variant_id = pv.id
JOIN products p ON pv.product_id = p.id
WHERE o.customer_id IN (SELECT customer_id FROM top_10_elite)
GROUP BY p.category_id
ORDER BY total_itens_comprados DESC;
    """
    df_sql = pd.read_sql(query_sql, engine)

    # =================================================================
    # 2. MOTOR PANDAS
    # =================================================================
    print("⚙️ Executando motor Pandas lendo direto dos CSVs...")
    orders = pd.read_csv('/content/orders.csv')
    order_items = pd.read_csv('/content/order_items.csv')
    product_variants = pd.read_csv('/content/product_variants.csv')
    products = pd.read_csv('/content/products.csv')

    # Replica lógica CTE 1
    faturamento = orders.groupby('customer_id').agg(
        faturamento_total=('total', 'sum'),
        frequencia=('id', 'count')
    ).reset_index()
    faturamento['ticket_medio'] = faturamento['faturamento_total'] / faturamento['frequencia']

    # Replica lógica CTE 2
    m1 = orders[['id', 'customer_id']].merge(order_items[['order_id', 'product_variant_id', 'quantity']], left_on='id', right_on='order_id')
    m2 = m1.merge(product_variants[['id', 'product_id']], left_on='product_variant_id', right_on='id')
    m3 = m2.merge(products[['id', 'category_id']], left_on='product_id', right_on='id')

    diversidade = m3.groupby('customer_id')['category_id'].nunique().reset_index()
    diversidade.rename(columns={'category_id': 'diversidade_categorias'}, inplace=True)

    # Replica lógica CTE 3
    elite = faturamento.merge(diversidade, on='customer_id')
    elite = elite[elite['diversidade_categorias'] >= 13]
    elite_top10 = elite.sort_values(by=['ticket_medio', 'customer_id'], ascending=[False, True]).head(10)

    # Replica Consulta Final
    elite_ids = elite_top10['customer_id'].tolist()
    df_final = m3[m3['customer_id'].isin(elite_ids)]
    df_pandas = df_final.groupby('category_id')['quantity'].sum().reset_index()
    df_pandas.rename(columns={'quantity': 'total_itens_comprados'}, inplace=True)
    df_pandas = df_pandas.sort_values(by='total_itens_comprados', ascending=False).reset_index(drop=True)

    # =================================================================
    # 3. VALIDAÇÃO DE COMPLIANCE CRUZADA
    # =================================================================
    print("⚖️ Validando integridade (Match de Motores)...")
    df_sql['category_id'] = df_sql['category_id'].astype(int)
    df_sql['total_itens_comprados'] = df_sql['total_itens_comprados'].astype(int)
    df_pandas['category_id'] = df_pandas['category_id'].astype(int)
    df_pandas['total_itens_comprados'] = df_pandas['total_itens_comprados'].astype(int)

    status_compliance = df_sql.equals(df_pandas)

    print("\n" + "="*60)
    print("RELATÓRIO DE COMPLIANCE (SQL vs PANDAS)")
    print("="*60)

    if status_compliance:
        print("✅ SUCESSO: A lógica SQL está 100% validada pelo Pandas!")
    else:
        print("❌ DIVERGÊNCIA ENCONTRADA.")

    print("-" * 60)
    print(df_sql.to_string(index=False))
    print("="*60)

    # =================================================================
    # 4. GERAÇÃO E DOWNLOAD DO ARQUIVO DE ENTREGA
    # =================================================================
    if status_compliance:
        nome_arquivo = 'questao_4_analise_clientes.sql'
        caminho_arquivo = f'/content/{nome_arquivo}'

        with open(caminho_arquivo, 'w', encoding='utf-8') as arquivo:
            arquivo.write(query_sql.strip())

        print(f"\n✅ Arquivo '{nome_arquivo}' gerado e estruturado com comentários de senioridade!")
        print("⬇️ Iniciando download automático para a plataforma...")
        files.download(caminho_arquivo)

if __name__ == "__main__":
    compliance_e_download_q4()

"""# Questão 5 - Dimensão de calendário"""

# @title
import os
import pandas as pd
from sqlalchemy import create_engine
from google.colab import files

def compliance_e_download_q5():
    print("🔍 INICIANDO PIPELINE DE COMPLIANCE E EXPORTAÇÃO (QUESTÃO 5)...\n")

    # =================================================================
    # 1. MOTOR SQL (PostgreSQL)
    # =================================================================
    print("🚀 Executando motor SQL (Dimensão de Calendário)...")
    engine = create_engine('postgresql://postgres:admin@localhost:5432/lh_nautical_raw')

    query_sql = """
-- ============================================================================
-- QUESTÃO 5: DIMENSÃO DE CALENDÁRIO E MÉDIA DE VENDAS POR DIA DA SEMANA
-- OBJETIVO: Corrigir o viés de cálculo e incluir dias sem vendas (valor = 0).
-- ============================================================================

WITH intervalo_datas AS (
    -- Step 1: Identifica o período completo de análise na tabela de vendas
    SELECT
        MIN(created_at::date) AS data_inicio,
        MAX(created_at::date) AS data_fim
    FROM orders
),

calendario AS (
    -- Step 2: Gera a série temporal contínua de datas entre a mínima e a máxima
    SELECT
        d::date AS data_calendario,
        EXTRACT(ISODOW FROM d) AS numero_dia_semana,
        CASE EXTRACT(ISODOW FROM d)
            WHEN 1 THEN 'Segunda-feira'
            WHEN 2 THEN 'Terça-feira'
            WHEN 3 THEN 'Quarta-feira'
            WHEN 4 THEN 'Quinta-feira'
            WHEN 5 THEN 'Sexta-feira'
            WHEN 6 THEN 'Sábado'
            WHEN 7 THEN 'Domingo'
        END AS dia_semana_pt
    FROM intervalo_datas,
         generate_series(data_inicio, data_fim, '1 day'::interval) AS d
),

vendas_diarias_pos AS (
    -- Step 3: Agrega a soma do faturamento por dia estritamente para lojas físicas (pos)
    SELECT
        created_at::date AS data_venda,
        SUM(total) AS valor_venda_diaria
    FROM orders
    WHERE LOWER(channel) = 'pos'
    GROUP BY created_at::date
)

-- CONSULTA FINAL: LEFT JOIN com a dimensão calendário e substituição de NULL por 0
SELECT
    c.dia_semana_pt AS dia_semana,
    ROUND(AVG(COALESCE(v.valor_venda_diaria, 0)), 2) AS media_vendas_diaria
FROM calendario c
LEFT JOIN vendas_diarias_pos v ON c.data_calendario = v.data_venda
GROUP BY c.numero_dia_semana, c.dia_semana_pt
ORDER BY c.numero_dia_semana;
    """
    df_sql = pd.read_sql(query_sql, engine)

    # =================================================================
    # 2. MOTOR PANDAS (Reconstrução da lógica para auditoria)
    # =================================================================
    print("⚙️ Executando motor Pandas lendo direto do CSV...")
    orders = pd.read_csv('/content/orders.csv')
    orders['created_at_dt'] = pd.to_datetime(orders['created_at'])
    orders['data_venda'] = orders['created_at_dt'].dt.date

    # Periodo completo do dataset
    min_date = orders['data_venda'].min()
    max_date = orders['data_venda'].max()

    # Criando o calendário contínuo no Pandas
    full_dates = pd.date_range(start=min_date, end=max_date, freq='D')
    df_cal = pd.DataFrame({'data_calendario': full_dates.date})
    df_cal['numero_dia_semana'] = pd.to_datetime(df_cal['data_calendario']).dt.dayofweek + 1 # 1=Segunda, 7=Domingo

    map_dias = {
        1: 'Segunda-feira', 2: 'Terça-feira', 3: 'Quarta-feira',
        4: 'Quinta-feira', 5: 'Sexta-feira', 6: 'Sábado', 7: 'Domingo'
    }
    df_cal['dia_semana'] = df_cal['numero_dia_semana'].map(map_dias)

    # Filtrando apenas lojas físicas ('pos') e somando vendas diárias
    orders_pos = orders[orders['channel'].str.lower() == 'pos']
    vendas_pos_diarias = orders_pos.groupby('data_venda')['total'].sum().reset_index()

    # LEFT JOIN com calendário e preenchimento de nulos por 0
    df_merged = df_cal.merge(vendas_pos_diarias, left_on='data_calendario', right_on='data_venda', how='left')
    df_merged['total'] = df_merged['total'].fillna(0)

    # Média por dia da semana
    df_pandas = df_merged.groupby(['numero_dia_semana', 'dia_semana'])['total'].mean().reset_index()
    df_pandas['media_vendas_diaria'] = df_pandas['total'].round(2)
    df_pandas = df_pandas[['dia_semana', 'media_vendas_diaria']]

    # =================================================================
    # 3. VALIDAÇÃO DE COMPLIANCE CRUZADA
    # =================================================================
    print("⚖️ Validando integridade (Match SQL vs Pandas)...")
    status_compliance = df_sql['media_vendas_diaria'].equals(df_pandas['media_vendas_diaria'])

    print("\n" + "="*60)
    print("RELATÓRIO DE COMPLIANCE (QUESTÃO 5)")
    print("="*60)

    if status_compliance:
        print("✅ SUCESSO: Os resultados de média diária do SQL e Pandas conferem 100%!")
    else:
        print("⚠️ DIVERGÊNCIA ENCONTRADA.")

    print("-" * 60)
    print(df_sql.to_string(index=False))
    print("="*60)

    # =================================================================
    # 4. GERAÇÃO E DOWNLOAD DO ARQUIVO DE ENTREGA
    # =================================================================
    if status_compliance:
        nome_arquivo = 'questao_5_dim_calendario.sql'
        caminho_arquivo = f'/content/{nome_arquivo}'

        with open(caminho_arquivo, 'w', encoding='utf-8') as arquivo:
            arquivo.write(query_sql.strip())

        print(f"\n✅ Arquivo '{nome_arquivo}' gerado com sucesso!")
        print("⬇️ Iniciando download automático para a plataforma...")
        files.download(caminho_arquivo)

if __name__ == "__main__":
    compliance_e_download_q5()

"""# Questão 6 - Previsão de demanda"""

# @title
import pandas as pd
import numpy as np

def executar_previsao_demanda():
    print("🚀 INICIANDO PREVISÃO DE DEMANDA - QUESTÃO 6...\n")

    # 1. Carregamento dos Datasets brutos
    print("📥 Carregando arquivos CSV...")
    products = pd.read_csv('/content/products.csv')
    product_variants = pd.read_csv('/content/product_variants.csv')
    order_items = pd.read_csv('/content/order_items.csv')
    orders = pd.read_csv('/content/orders.csv')

    # 2. Filtragem do Produto Alvo: "Bússola de Bordo 702"
    nome_produto = 'Bússola de Bordo 702'
    prod_alvo = products[products['name'].str.strip().str.lower() == nome_produto.lower()]

    if prod_alvo.empty:
        print(f"❌ Produto '{nome_produto}' não encontrado!")
        return

    product_id_alvo = prod_alvo['id'].values[0]
    print(f"✅ Produto identificado: '{nome_produto}' (ID: {product_id_alvo})")

    # 3. Unificação dos Datasets (Mapeamento da Cadeia do Produto)
    variants_alvo = product_variants[product_variants['product_id'] == product_id_alvo]
    variant_ids = variants_alvo['id'].unique()

    items_alvo = order_items[order_items['product_variant_id'].isin(variant_ids)]
    df_merged = items_alvo.merge(orders, left_on='order_id', right_on='id', how='inner')

    # Tratamento de Datas e Agregação Mensal
    df_merged['created_at'] = pd.to_datetime(df_merged['created_at'])
    df_merged['ano_mes'] = df_merged['created_at'].dt.to_period('M')

    vendas_mensais = df_merged.groupby('ano_mes')['quantity'].sum().reset_index()

    # 4. Construção da Grade Temporal Contínua (Garante meses sem venda = 0)
    min_period = vendas_mensais['ano_mes'].min()
    max_period = pd.Period('2026-03', freq='M')

    full_periods = pd.period_range(start=min_period, end=max_period, freq='M')
    grid_df = pd.DataFrame({'ano_mes': full_periods})

    df_series = grid_df.merge(vendas_mensais, on='ano_mes', how='left')
    df_series['quantity'] = df_series['quantity'].fillna(0)

    # 5. Modelo Baseline: Média Móvel dos últimos 3 meses (shift de 1 mês)
    df_series['previsao_mm3'] = df_series['quantity'].shift(1).rolling(window=3).mean()

    # 6. Separação: Treino (até 31/12/2025) e Teste (Q1 2026)
    teste = df_series[(df_series['ano_mes'] >= '2026-01') & (df_series['ano_mes'] <= '2026-03')].copy()

    # Métricas de Avaliação
    soma_previsao_q1 = teste['previsao_mm3'].sum()
    soma_arredondada = int(round(soma_previsao_q1))

    teste['erro_absoluto'] = (teste['quantity'] - teste['previsao_mm3']).abs()
    mae = teste['erro_absoluto'].mean()

    # Exibição dos Resultados
    print("\n" + "="*65)
    print("📊 PREVISÃO DE VENDAS (Q1 2026) - BÚSSOLA DE BORDO 702")
    print("="*65)
    print(teste[['ano_mes', 'quantity', 'previsao_mm3', 'erro_absoluto']].to_string(index=False))
    print("-" * 65)
    print(f"Soma Total Prevista (Q1 2026): {soma_previsao_q1:.2f} unidades")
    print(f"Soma Arredondada (Questão 6.2): {soma_arredondada} unidades")
    print(f"Erro Médio Absoluto (MAE): {mae:.2f}")
    print("="*65)

if __name__ == '__main__':
    executar_previsao_demanda()

"""# Questão 7 - Sistema de recomendação"""

# @title
import pandas as pd
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
from google.colab import files

def gerar_e_executar_recomendacao():
    print("🚀 INICIANDO SISTEMA DE RECOMENDAÇÃO - QUESTÃO 7...\n")

    # 1. Carregamento dos Datasets
    print("📥 Carregando arquivos CSV...")
    products = pd.read_csv('/content/products.csv')
    product_variants = pd.read_csv('/content/product_variants.csv')
    order_items = pd.read_csv('/content/order_items.csv')
    orders = pd.read_csv('/content/orders.csv')

    # 2. Identificação do Produto Alvo: "Motor de Popa 1949"
    nome_produto_alvo = 'Motor de Popa 1949'
    prod_alvo = products[products['name'].str.strip().str.lower() == nome_produto_alvo.lower()]

    if prod_alvo.empty:
        print(f"❌ Produto '{nome_produto_alvo}' não encontrado!")
        return

    target_product_id = prod_alvo['id'].values[0]
    print(f"✅ Produto alvo identificado: '{nome_produto_alvo}' (ID: {target_product_id})")

    # 3. Unificação dos dados (Mapeamento de Vendas por Cliente e Produto)
    df_merged = orders[['id', 'customer_id']].merge(
        order_items[['order_id', 'product_variant_id']], left_on='id', right_on='order_id'
    ).merge(
        product_variants[['id', 'product_id']], left_on='product_variant_id', right_on='id'
    ).merge(
        products[['id', 'name']], left_on='product_id', right_on='id'
    )

    # 4. Construção da Matriz Usuário x Produto (Presença Binária: 1 ou 0)
    user_item_df = df_merged[['customer_id', 'product_id']].drop_duplicates()
    matrix_user_item = pd.crosstab(index=user_item_df['customer_id'], columns=user_item_df['product_id'])
    matrix_user_item = (matrix_user_item > 0).astype(int)

    print(f"📊 Matriz criada com sucesso: {matrix_user_item.shape[0]} clientes x {matrix_user_item.shape[1]} produtos.")

    # 5. Cálculo da Similaridade de Cosseno entre Produtos (Produto x Produto)
    # Transposição para alinhar Produtos nas linhas e Clientes nas colunas
    product_user_matrix = matrix_user_item.T

    cos_sim_matrix = cosine_similarity(product_user_matrix)
    cos_sim_df = pd.DataFrame(
        cos_sim_matrix,
        index=product_user_matrix.index,
        columns=product_user_matrix.index
    )

    # 6. Ranking dos 5 Produtos mais similares ao "Motor de Popa 1949"
    id_to_name = products.set_index('id')['name'].to_dict()

    sim_scores = cos_sim_df[target_product_id].drop(index=target_product_id)
    top5_sim = sim_scores.sort_values(ascending=False).head(5)

    ranking_df = pd.DataFrame({
        'product_id': top5_sim.index,
        'nome_produto': top5_sim.index.map(id_to_name),
        'similaridade_cosseno': top5_sim.values.round(4)
    })

    produto_mais_similar = ranking_df.iloc[0]['nome_produto']
    score_mais_similar = ranking_df.iloc[0]['similaridade_cosseno']

    # Exibição do Resultado no Console
    print("\n" + "="*70)
    print(f"🏆 TOP 5 RECOMENDAÇÕES PARA: '{nome_produto_alvo}'")
    print("="*70)
    print(ranking_df.to_string(index=False))
    print("-" * 70)
    print(f"👉 PRODUTO COM MAIOR SIMILARIDADE (Questão 7.2): {produto_mais_similar}")
    print(f"   (Score de Similaridade: {score_mais_similar})")
    print("="*70)

    # 7. Geração e Download do Arquivo .py para Entrega
    codigo_script = f"""import pandas as pd
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

def recomendar_produtos():
    products = pd.read_csv('/content/products.csv')
    product_variants = pd.read_csv('/content/product_variants.csv')
    order_items = pd.read_csv('/content/order_items.csv')
    orders = pd.read_csv('/content/orders.csv')

    prod_alvo = products[products['name'].str.strip().str.lower() == '{nome_produto_alvo.lower()}']
    target_product_id = prod_alvo['id'].values[0]

    df_merged = orders[['id', 'customer_id']].merge(
        order_items[['order_id', 'product_variant_id']], left_on='id', right_on='order_id'
    ).merge(
        product_variants[['id', 'product_id']], left_on='product_variant_id', right_on='id'
    ).merge(
        products[['id', 'name']], left_on='product_id', right_on='id'
    )

    user_item_df = df_merged[['customer_id', 'product_id']].drop_duplicates()
    matrix_user_item = pd.crosstab(index=user_item_df['customer_id'], columns=user_item_df['product_id'])
    matrix_user_item = (matrix_user_item > 0).astype(int)

    product_user_matrix = matrix_user_item.T
    cos_sim_matrix = cosine_similarity(product_user_matrix)
    cos_sim_df = pd.DataFrame(cos_sim_matrix, index=product_user_matrix.index, columns=product_user_matrix.index)

    id_to_name = products.set_index('id')['name'].to_dict()
    sim_scores = cos_sim_df[target_product_id].drop(index=target_product_id)
    top5_sim = sim_scores.sort_values(ascending=False).head(5)

    ranking_df = pd.DataFrame({{
        'product_id': top5_sim.index,
        'nome_produto': top5_sim.index.map(id_to_name),
        'similaridade_cosseno': top5_sim.values.round(4)
    }})

    print(ranking_df)

if __name__ == '__main__':
    recomendar_produtos()
"""
    nome_arquivo = 'questao_7_sistema_recomendacao.py'
    with open(f'/content/{nome_arquivo}', 'w', encoding='utf-8') as f:
        f.write(codigo_script)

    print(f"\n✅ Arquivo '{nome_arquivo}' criado com sucesso!")
    print("⬇️ Iniciando download automático para a plataforma...")
    files.download(f'/content/{nome_arquivo}')

if __name__ == '__main__':
    gerar_e_executar_recomendacao()

from PIL import Image, ImageDraw
from google.colab import files

def gerar_fundo_dashboard_fiel():
    # 1. Configurações de Tela (1920x1080 Full HD)
    width, height = 1920, 1080
    bg_color = (238, 242, 246)       # Cinza Azulado Claro (#EEF2F6)
    sidebar_color = (20, 33, 61)     # Azul Náutico Escuro (#14213D)
    card_color = (255, 255, 255)     # Branco Puro (#FFFFFF)
    border_color = (220, 226, 235)   # Borda suave

    img = Image.new("RGB", (width, height), bg_color)
    draw = ImageDraw.Draw(img)

    # 2. Barra Lateral (Sidebar)
    draw.rectangle([0, 0, 110, height], fill=sidebar_color)

    # Função auxiliar para desenhar cards claros
    def draw_card(coords, radius=14, fill=card_color, outline=border_color):
        draw.rounded_rectangle(coords, radius=radius, fill=fill, outline=outline, width=2)

    # 3. Título (Topo)
    draw_card([140, 25, 1880, 95], radius=12)

    # 4. KPIs da Marina (4 Cartões Superiores)
    kpi_y_top, kpi_y_bottom = 115, 225
    kpi_width, kpi_gap, start_x = 420, 20, 140

    for i in range(4):
        x0 = start_x + i * (kpi_width + kpi_gap)
        x1 = x0 + kpi_width
        draw_card([x0, kpi_y_top, x1, kpi_y_bottom], radius=12)

    # 5. Bloco Central (3 Caixas: Filtros, Gráfico e Tabela)
    mid_y_top, mid_y_bottom = 245, 830

    # A. Caixa 1: Filtros (Esquerda) -> Largura: 220px
    draw_card([140, mid_y_top, 360, mid_y_bottom], radius=14)

    # B. Caixa 2: Gráfico de Barras (Centro) -> Largura: 800px
    draw_card([380, mid_y_top, 1180, mid_y_bottom], radius=16)

    # C. Caixa 3: Tabela de Ranking (Direita) -> Largura: 680px
    draw_card([1200, mid_y_top, 1880, mid_y_bottom], radius=16)

    # 6. Container de Metodologia Técnica (Rodapé Escuro)
    bot_y_top, bot_y_bottom = 850, 1045
    draw_card([140, bot_y_top, 1880, bot_y_bottom], radius=14, fill=sidebar_color, outline=None)

    # 7. Salvar e Fazer Download
    file_name = "fundo_dashboard_lh_nautical_final.png"
    img.save(file_name, "PNG", quality=100)
    print("✅ Plano de fundo 100% fiel ao layout gerado com sucesso!")
    files.download(file_name)

if __name__ == "__main__":
    gerar_fundo_dashboard_fiel()