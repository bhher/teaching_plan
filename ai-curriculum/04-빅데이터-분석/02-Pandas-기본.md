# 2교시. Pandas 기본

## 핵심 개념
- `DataFrame`: 행과 열이 있는 표
- `Series`: 한 열
- 선택은 열 이름, 조건, `loc`로 합니다.

## 실습

```python
import pandas as pd

df = pd.DataFrame({
    "name": ["민수", "서연", "지훈", "유진"],
    "region": ["서울", "경기", "서울", "부산"],
    "amount": [12000, 45000, 8000, 30000],
})

print(df.head())
print(df["amount"].mean())
print(df[df["region"] == "서울"])
print(df.loc[df["amount"] >= 30000, ["name", "amount"]])
print(df.sort_values("amount", ascending=False))
```

## 실습 문제
1. `amount`가 10000 이상인 행만 고르세요.
2. 지역별 인원을 `value_counts()`로 세세요.
