"""모듈 8 · 기준 모델: 키워드 규칙 분류"""

RULES = {
    "배송": ["배송", "택배", "도착", "운송장"],
    "품질": ["파손", "고장", "작동", "불량", "불량품"],
    "결제": ["결제", "청구", "환불", "영수증"],
}

EVAL = [
    ("택배가 아직 도착하지 않았습니다.", "배송"),
    ("운송장 조회가 되지 않습니다.", "배송"),
    ("상자가 파손되어 왔습니다.", "품질"),
    ("제품이 작동하지 않습니다.", "품질"),
    ("결제가 두 번 청구되었습니다.", "결제"),
    ("환불 금액이 입금되지 않았습니다.", "결제"),
    ("물건이 늦게 와서 연락드립니다.", "배송"),
    ("화면이 켜지지 않습니다.", "품질"),
    ("영수증 금액이 다릅니다.", "결제"),
]

def classify(text: str) -> str:
    scores = {label: sum(word in text for word in words) for label, words in RULES.items()}
    best = max(scores, key=scores.get)
    return best if scores[best] > 0 else "미분류"

def main():
    correct = 0
    for text, label in EVAL:
        pred = classify(text)
        correct += int(pred == label)
        mark = "OK" if pred == label else "MISS"
        print(f"{mark} 정답={label} 예측={pred} | {text}")
    print(f"기준 정확도: {correct}/{len(EVAL)} = {correct / len(EVAL):.2f}")

if __name__ == "__main__":
    main()
