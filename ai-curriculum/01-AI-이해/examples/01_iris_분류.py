"""모듈 1 · 3교시: 붓꽃 품종 분류"""
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score

iris = load_iris()
X = iris.data          # 특징: 꽃 네 부분의 길이
y = iris.target        # 정답: 품종 번호

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

model = KNeighborsClassifier(n_neighbors=3)
model.fit(X_train, y_train)

pred = model.predict(X_test)
print(f"시험 데이터 정확도: {accuracy_score(y_test, pred):.2f}")

sample = [[5.1, 3.5, 1.4, 0.2]]
label = model.predict(sample)[0]
print("새 꽃 예측:", iris.target_names[label])
