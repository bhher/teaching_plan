"""모듈 5 · 7교시: 단어 겹침으로 근거를 고르는 최소 RAG"""
import os
import re

docs = [
    "교환 접수는 수령 후 7일 이내입니다. 사용 흔적이 있으면 교환이 어렵습니다.",
    "배송은 결제 후 영업일 기준 2일에서 3일이 걸립니다.",
    "세금계산서는 결제 완료 후 요청할 수 있으며 영업일 기준 1일이 걸립니다.",
]

def tokens(text: str) -> set[str]:
    return set(re.findall(r"[가-힣A-Za-z0-9]+", text))

def retrieve(question: str) -> str:
    q = tokens(question)
    ranked = sorted(docs, key=lambda d: len(q & tokens(d)), reverse=True)
    return ranked[0]

question = "교환은 며칠 안에 신청해야 하나요?"
evidence = retrieve(question)
print("선택된 근거:", evidence)

api_key = os.environ.get("OPENAI_API_KEY")
if not api_key:
    print("API 키가 없어 근거 선택까지만 실행했습니다.")
else:
    from openai import OpenAI
    client = OpenAI(api_key=api_key)
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        temperature=0,
        messages=[
            {
                "role": "system",
                "content": "아래 근거에 있는 내용만 사용해 답한다. 근거에 없으면 '자료에 없음'이라고 답한다.",
            },
            {"role": "user", "content": f"근거:\n{evidence}\n\n질문: {question}"},
        ],
    )
    print("답:", response.choices[0].message.content)
