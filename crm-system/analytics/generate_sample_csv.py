"""
CRM 분석/예측 실습용 CSV 데이터 생성기
실행: python generate_sample_csv.py
"""
from pathlib import Path
import numpy as np
import pandas as pd

DATA_DIR = Path(__file__).parent / "data"
DATA_DIR.mkdir(exist_ok=True)

rng = np.random.default_rng(42)

# 1) 고객 데이터 (120명)
n_customers = 120
grades = rng.choice(["VIP", "GOLD", "SILVER", "BRONZE"], size=n_customers, p=[0.15, 0.25, 0.35, 0.25])
regions = rng.choice(["서울", "경기", "부산", "대전", "인천", "대구"], size=n_customers)
tenure_months = rng.integers(1, 36, size=n_customers)
consult_count = rng.integers(0, 12, size=n_customers)
complaint_count = rng.binomial(n=consult_count, p=0.25)
order_freq = rng.integers(0, 15, size=n_customers)
avg_order_value = rng.integers(50, 800, size=n_customers) * 10_000

# 이탈 여부(churned): 주문 빈도 낮고 불만 많을수록 이탈 확률 증가
logit = -0.35 * order_freq + 0.9 * complaint_count - 0.05 * tenure_months + rng.normal(0, 0.8, size=n_customers)
churn_prob = 1 / (1 + np.exp(-logit))
churned = (churn_prob > 0.5).astype(int)

customers_df = pd.DataFrame({
    "customer_id": range(1, n_customers + 1),
    "grade": grades,
    "region": regions,
    "tenure_months": tenure_months,
    "order_freq": order_freq,
    "avg_order_value": avg_order_value,
    "consult_count": consult_count,
    "complaint_count": complaint_count,
    "churned": churned,
})
customers_df.to_csv(DATA_DIR / "customers.csv", index=False, encoding="utf-8-sig")

# 2) 주문 데이터 (300건)
n_orders = 300
products = [
    ("스마트 센서 A1", 120_000),
    ("산업용 컨트롤러 B2", 350_000),
    ("IoT 게이트웨이 C3", 280_000),
    ("전력 모니터링 모듈 D4", 420_000),
]
prod_idx = rng.integers(0, len(products), size=n_orders)
qty = rng.integers(5, 60, size=n_orders)
dates = pd.date_range("2026-01-01", "2026-12-20", freq="D")

orders_df = pd.DataFrame({
    "order_id": range(1, n_orders + 1),
    "customer_id": rng.integers(1, n_customers + 1, size=n_orders),
    "product_name": [products[i][0] for i in prod_idx],
    "unit_price": [products[i][1] for i in prod_idx],
    "quantity": qty,
    "order_date": rng.choice(dates, size=n_orders),
})
orders_df["total_amount"] = orders_df["unit_price"] * orders_df["quantity"]
orders_df.to_csv(DATA_DIR / "orders.csv", index=False, encoding="utf-8-sig")

# 3) 생산 데이터 (60건)
n_prod = 60
target_qty = rng.integers(200, 600, size=n_prod)
produced_qty = (target_qty * rng.uniform(0.85, 1.02, size=n_prod)).astype(int)
defect_qty = (produced_qty * rng.uniform(0.01, 0.06, size=n_prod)).astype(int)

productions_df = pd.DataFrame({
    "production_id": range(1, n_prod + 1),
    "product_name": [products[i][0] for i in rng.integers(0, len(products), size=n_prod)],
    "line_name": rng.choice(["라인-1", "라인-2", "라인-3"], size=n_prod),
    "target_qty": target_qty,
    "produced_qty": produced_qty,
    "defect_qty": defect_qty,
    "production_date": rng.choice(dates, size=n_prod),
})
productions_df.to_csv(DATA_DIR / "productions.csv", index=False, encoding="utf-8-sig")

print(f"샘플 CSV 생성 완료: {DATA_DIR}")
