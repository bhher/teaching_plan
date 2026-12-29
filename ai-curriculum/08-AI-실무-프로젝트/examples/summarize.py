"""모듈 8 · 요약 초안. 원문 첫 문장만 사용하고 사람 검토를 전제로 한다."""
from baseline import EVAL, classify

def draft_summary(text: str) -> str:
    first = text.strip().split(".")[0].strip()
    return first if first else text.strip()

def main():
    for text, _ in EVAL[:3]:
        label = classify(text)
        print("문의:", text)
        print("분류:", label)
        print("요약 초안:", draft_summary(text))
        print("상태: 담당자 확인 필요")
        print("---")

if __name__ == "__main__":
    main()
