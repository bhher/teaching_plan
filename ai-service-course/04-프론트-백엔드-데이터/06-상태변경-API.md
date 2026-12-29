# 6교시. 상태 변경 API

## 요청
`PATCH /api/inquiries/1`

```json
{"status": "처리중"}
```

## 서버가 할 일
1. 번호에 해당하는 문의가 없으면 오류를 돌려준다.
2. 상태가 `접수`, `처리중`, `완료` 중 하나가 아니면 바꾸지 않는다.
3. 바꾼 문의를 파일에 저장하고 돌려준다.

## 확인

```bash
curl -X PATCH http://127.0.0.1:8081/api/inquiries/1 -H "Content-Type: application/json" -d "{\"status\":\"처리중\"}"
```

없는 번호와 `보류`처럼 허용되지 않은 상태를 보내 거절되는지도 확인하세요.
