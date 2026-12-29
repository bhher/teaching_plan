"""
[4] Python Pandas 데이터 분석 스크립트
- 고객 등급/지역별 분포 및 이탈률
- 월별 주문 매출 추이 및 제품별 매출 비중
- 생산 라인별 목표 달성률 및 불량률
실행: python 01_pandas_analysis.py
"""
from pathlib import Path
import pandas as pd

BASE_DIR = Path(__file__).parent
DATA_DIR = BASE_DIR / "data"

if not (DATA_DIR / "customers.csv").exists():
    import generate_sample_csv  # noqa: F401

customers = pd.read_csv(DATA_DIR / "customers.csv")
orders = pd.read_csv(DATA_DIR / "orders.csv", parse_dates=["order_date"])
productions = pd.read_csv(DATA_DIR / "productions.csv", parse_dates=["production_date"])

print("=== 1. 고객 등급별 요약 ===")
grade_summary = customers.groupby("grade").agg(
    고객수=("customer_id", "count"),
    평균주문빈도=("order_freq", "mean"),
    평균객단가=("avg_order_value", "mean"),
    이탈률=("churned", "mean"),
).round(2)
grade_summary["이탈률(%)"] = (grade_summary["이탈률"] * 100).round(1)
print(grade_summary.drop(columns=["이탈률"]))

print("\n=== 2. 월별 주문 매출 추이 ===")
orders["ym"] = orders["order_date"].dt.to_period("M").astype(str)
monthly_sales = orders.groupby("ym").agg(
    주문건수=("order_id", "count"),
    총매출=("total_amount", "sum"),
)
print(monthly_sales)

print("\n=== 3. 제품별 매출 및 비중 ===")
prod_sales = orders.groupby("product_name").agg(
    판매수량=("quantity", "sum"),
    총매출=("total_amount", "sum"),
).sort_values("총매출", ascending=False)
prod_sales["매출비중(%)"] = (prod_sales["총매출"] / prod_sales["총매출"].sum() * 100).round(1)
print(prod_sales)

print("\n=== 4. 생산 라인별 달성률 및 불량률 ===")
line_summary = productions.groupby("line_name").agg(
    목표수량=("target_qty", "sum"),
    생산수량=("produced_qty", "sum"),
    불량수량=("defect_qty", "sum"),
)
line_summary["달성률(%)"] = (line_summary["생산수량"] / line_summary["목표수량"] * 100).round(2)
line_summary["불량률(%)"] = (line_summary["불량수량"] / line_summary["생산수량"] * 100).round(2)
print(line_summary)
