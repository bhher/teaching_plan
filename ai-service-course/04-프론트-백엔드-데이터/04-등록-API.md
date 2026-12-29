# 4교시. 문의 등록 API

## 요청
`POST /api/inquiries`

```json
{"title": "배송 문의", "content": "택배가 오지 않았습니다."}
```

## 서버가 할 일
1. 제목과 내용의 앞뒤 공백을 제거한다.
2. 비어 있거나 제목 40자, 내용 500자를 넘으면 저장하지 않고 오류를 돌려준다.
3. 번호, 상태 `접수`, 등록 시각을 붙여 목록 앞에 저장한다.
4. 저장된 문의를 JSON으로 돌려준다.

## 직접 확인

서버를 실행한 뒤 다른 터미널에서 확인합니다.

```bash
curl -X POST http://127.0.0.1:8081/api/inquiries -H "Content-Type: application/json" -d "{\"title\":\"배송 문의\",\"content\":\"택배가 오지 않았습니다.\"}"
```

빈 제목으로 다시 보내 저장되지 않는지도 확인합니다.

구현 예시는 `../prototype/backend/server.py`의 등록 처리 부분입니다.
