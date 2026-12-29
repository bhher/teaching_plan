"""모듈 5 · 5교시: 상담 요약 API 호출"""
import os
from openai import OpenAI

api_key = os.environ.get("OPENAI_API_KEY")
if not api_key:
    raise SystemExit("환경변수 OPENAI_API_KEY가 없습니다. 대체실습.md를 진행하세요.")

client = OpenAI(api_key=api_key)

inquiry = """
어제 주문한 센서 40개 중 2개가 전원이 켜지지 않습니다.
현장 점검이 내일 오전이라 오늘 안에 교환이 가능한지 알고 싶습니다.
"""

response = client.chat.completions.create(
    model="gpt-4o-mini",
    temperature=0.2,
    messages=[
        {
            "role": "system",
            "content": (
                "고객 문의를 세 줄로 요약한다. "
                "1줄 요청, 2줄 확인된 사실, 3줄 담당자 할 일. "
                "원문에 없는 날짜나 수량은 쓰지 않는다."
            ),
        },
        {"role": "user", "content": inquiry},
    ],
)
print(response.choices[0].message.content)
