# -*- coding: utf-8 -*-
"""Pipeline Analítico e Auditoria de Dados — Template de Projeto BI.

Este script centraliza o tratamento e a validação das bases brutas em ../data/raw/:
- Inspeção de volume, colunas, valores nulos e intervalo histórico de datas.
- Padronização de tipos e regras de qualidade antes do consumo no Power BI.
- Exportação opcional de tabelas tratadas em ../data/processed/ quando necessário.
"""

from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
RAW_DIR = BASE_DIR / "data" / "raw"
PROCESSED_DIR = BASE_DIR / "data" / "processed"


def validate_raw_files(raw_dir: Path = RAW_DIR) -> list[Path]:
    """Lista arquivos de entrada (.csv e .xlsx) disponíveis em data/raw/."""
    if not raw_dir.exists():
        raise FileNotFoundError(f"Diretório não encontrado: {raw_dir}")
    return sorted(
        p for p in raw_dir.iterdir()
        if p.is_file() and p.suffix.lower() in {".csv", ".xlsx"}
    )


def run_pipeline() -> None:
    """Executa a checagem inicial das bases brutas do projeto."""
    files = validate_raw_files()
    PROCESSED_DIR.mkdir(parents=True, exist_ok=True)
    print(f"{len(files)} arquivo(s) encontrado(s) em {RAW_DIR}")
    for file_path in files:
        print(f" - {file_path.name}")


if __name__ == "__main__":
    run_pipeline()
