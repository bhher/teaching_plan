# 4교시. VLM API 실습

## 준비
- `OPENAI_API_KEY`
- `examples/make_sample_image.py`로 만든 `examples/sample.jpg`

키가 없으면 [대체실습.md](대체실습.md)을 진행합니다.

## 실행

```bash
python 07-VLM-멀티모달/examples/04_vlm_api.py
```

코드는 이미지를 base64로 바꿔 질문과 함께 보냅니다. 응답의 `product`, `result`, `defect_count`가 이미지의 `SENSOR-A1`, `FAIL`, `2`와 같은지 확인하세요.

## 바꿔 보기
- "이미지에 없는 값은 추측하지 말 것" 문장을 빼고 다시 호출해 결과가 달라지는지 보세요.
- 이미지를 일부러 축소한 뒤 숫자를 제대로 읽는지 확인하세요.
