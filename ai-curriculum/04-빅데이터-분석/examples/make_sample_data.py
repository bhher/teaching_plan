"""모듈 4 실습용 주문 CSV 생성"""
from pathlib import Path
import numpy as np
import pandas as pd

out_dir = Path(__file__).parent / "data"
out_dir.mkdir(exist_ok=True)

rng = np.random.default_rng(42)
n = 5000
df = pd.DataFrame({
    "order_id": range(1, n + 1),
    "customer_id": rng.integers(1, 401, size=n),
    "region": rng.choice(["서울", "경기", "부산", "대구"], size=n),
    "amount": rng.integers(5, 80, size=n) * 1000,
    "order_date": rng.choice(pd.date_range("2026-01-01", "2026-06-30"), size=n),
})
# 일부 결측치
df.loc[rng.choice(n, size=30, replace=False), "amount"] = np.nan

path = out_dir / "orders.csv"
df.to_csv(path, index=False, encoding="utf-8-sig")
print("생성:", path)
