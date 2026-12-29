"""모듈 7 · 4교시: 연습 이미지에서 항목 추출"""
import base64
import os
from pathlib import Path
from openai import OpenAI

api_key = os.environ.get("OPENAI_API_KEY")
if not api_key:
    raise SystemExit("환경변수 OPENAI_API_KEY가 없습니다. 대체실습.md를 진행하세요.")

image_path = Path(__file__).parent / "sample.jpg"
if not image_path.exists():
    raise SystemExit("먼저 make_sample_image.py를 실행하세요.")

image_b64 = base64.b64encode(image_path.read_bytes()).decode("utf-8")
client = OpenAI(api_key=api_key)

response = client.chat.completions.create(
    model="gpt-4o-mini",
    temperature=0,
    messages=[
        {
            "role": "user",
            "content": [
                {
                    "type": "text",
                    "text": (
                        "이미지에 적힌 값만 사용해 JSON으로 답하세요. "
                        "읽을 수 없으면 null. 추측 금지. "
                        '{"product": null, "result": null, "defect_count": null}'
                    ),
                },
                {
                    "type": "image_url",
                    "image_url": {"url": f"data:image/jpeg;base64,{image_b64}"},
                },
            ],
        }
    ],
)
print(response.choices[0].message.content)
