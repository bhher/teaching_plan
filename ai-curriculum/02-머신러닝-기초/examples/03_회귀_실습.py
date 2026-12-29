"""모듈 2 · 4교시: 선형 회귀"""
from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score

data = load_diabetes()
X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target, test_size=0.2, random_state=42
)

model = LinearRegression()
model.fit(X_train, y_train)
pred = model.predict(X_test)

print(f"MAE: {mean_absolute_error(y_test, pred):.2f}")
print(f"R2: {r2_score(y_test, pred):.3f}")

# BMI 하나만 사용한 비교
bmi_index = list(data.feature_names).index("bmi")
model_bmi = LinearRegression()
model_bmi.fit(X_train[:, [bmi_index]], y_train)
pred_bmi = model_bmi.predict(X_test[:, [bmi_index]])
print(f"BMI만 사용한 MAE: {mean_absolute_error(y_test, pred_bmi):.2f}")
