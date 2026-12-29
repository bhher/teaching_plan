"""
[5] Scikit-learn 예측 모델 구현
1) 분류 모델: 고객 이탈 예측 (RandomForestClassifier)
2) 회귀 모델: 고객 예상 객단가(매출) 예측 (LinearRegression)
실행: python 02_sklearn_prediction.py
"""
from pathlib import Path
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LinearRegression
from sklearn.metrics import accuracy_score, classification_report, mean_absolute_error, r2_score
from sklearn.model_selection import train_test_split

DATA_DIR = Path(__file__).parent / "data"
if not (DATA_DIR / "customers.csv").exists():
    import generate_sample_csv  # noqa: F401

df = pd.read_csv(DATA_DIR / "customers.csv")

# 범주형(grade, region) 원-핫 인코딩
df_encoded = pd.get_dummies(df, columns=["grade", "region"], drop_first=True)

# ---------------------------------------------------------
# 1. 고객 이탈 예측 (분류: RandomForestClassifier)
# ---------------------------------------------------------
feature_cols = [c for c in df_encoded.columns if c not in ("customer_id", "churned")]
X = df_encoded[feature_cols]
y = df_encoded["churned"]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)

clf = RandomForestClassifier(n_estimators=100, random_state=42)
clf.fit(X_train, y_train)
y_pred = clf.predict(X_test)

print("=== [1] 고객 이탈 예측 모델 (RandomForestClassifier) ===")
print(f"정확도(Accuracy): {accuracy_score(y_test, y_pred):.3f}")
print(classification_report(y_test, y_pred, target_names=["유지(0)", "이탈(1)"]))

importance = pd.Series(clf.feature_importances_, index=feature_cols).sort_values(ascending=False)
print("주요 특성 중요도 Top 5:")
print(importance.head(5).round(3))

# 신규 고객 샘플 예측
sample = X_test.iloc[[0]]
prob = clf.predict_proba(sample)[0][1]
print(f"\n샘플 고객 이탈 확률 예측: {prob * 100:.1f}%")

# ---------------------------------------------------------
# 2. 고객 예상 객단가 예측 (회귀: LinearRegression)
# ---------------------------------------------------------
reg_features = ["tenure_months", "order_freq", "consult_count", "complaint_count"]
Xr = df[reg_features]
yr = df["avg_order_value"]

Xr_train, Xr_test, yr_train, yr_test = train_test_split(Xr, yr, test_size=0.25, random_state=42)
reg = LinearRegression()
reg.fit(Xr_train, yr_train)
yr_pred = reg.predict(Xr_test)

print("\n=== [2] 고객 객단가 예측 모델 (LinearRegression) ===")
print(f"MAE(평균 절대 오차): {mean_absolute_error(yr_test, yr_pred):,.0f}원")
print(f"R2 Score: {r2_score(yr_test, yr_pred):.3f}")
