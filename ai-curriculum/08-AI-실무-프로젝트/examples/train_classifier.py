"""모듈 8 · TF-IDF + 로지스틱 회귀 분류. 평가 문장은 baseline.py와 같게 유지한다."""
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline

from baseline import EVAL, classify

TRAIN = [
    ("배송이 지연되고 있습니다.", "배송"),
    ("택배가 오지 않았어요.", "배송"),
    ("배송지를 바꾸고 싶습니다.", "배송"),
    ("운송장 번호로 조회가 안 됩니다.", "배송"),
    ("오늘 도착 예정이었는데 연락이 없습니다.", "배송"),
    ("제품에 금이 가 있습니다.", "품질"),
    ("전원이 들어오지 않습니다.", "품질"),
    ("구성품이 빠져 있습니다.", "품질"),
    ("사용 중에 갑자기 멈춥니다.", "품질"),
    ("불량품이 배송되었습니다.", "품질"),
    ("카드 결제가 중복되었습니다.", "결제"),
    ("환불이 지연되고 있습니다.", "결제"),
    ("영수증을 다시 받고 싶습니다.", "결제"),
    ("청구 금액이 주문과 다릅니다.", "결제"),
    ("결제 취소가 반영되지 않았습니다.", "결제"),
]

def main():
    texts = [t for t, _ in TRAIN]
    labels = [y for _, y in TRAIN]
    model = Pipeline([
        ("tfidf", TfidfVectorizer()),
        ("clf", LogisticRegression(max_iter=1000)),
    ])
    model.fit(texts, labels)

    base_ok = 0
    model_ok = 0
    for text, label in EVAL:
        base_pred = classify(text)
        model_pred = model.predict([text])[0]
        base_ok += int(base_pred == label)
        model_ok += int(model_pred == label)
        print(f"정답={label} 기준={base_pred} 모델={model_pred} | {text}")

    n = len(EVAL)
    print(f"기준 정확도: {base_ok / n:.2f}")
    print(f"모델 정확도: {model_ok / n:.2f}")

if __name__ == "__main__":
    main()
