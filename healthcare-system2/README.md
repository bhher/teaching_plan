# healthcare-system2

`healthcare-system1`을 복사한 뒤 **의사 사진 업로드**를 추가한 버전입니다.

- Spring Boot **1개** + React **1개**
- system1과 포트/DB 분리 (동시 실행 가능)

| | system1 | **system2** |
|---|---|---|
| Spring 포트 | 8088 | **8089** |
| DB | healthcare | **healthcare2** |
| 의사 사진 | 없음 | **업로드 가능** |

---

## 실행

```powershell
cd healthcare-system2\backend
.\mvnw.cmd spring-boot:run
```

```powershell
cd healthcare-system2\frontend
npm install
npm run dev
```

- API: http://localhost:8089  
- 화면: http://localhost:5173  

데모 계정은 system1과 동일합니다.

---

## 의사 사진 사용법

1. 관리자 로그인 → **의료진 관리**
2. 의사 등록 후 목록의 **파일 선택**으로 jpg/png 업로드
3. 환자 화면 **의료진** / **상세**에서 사진 표시

저장 위치: `backend/uploads/doctors/`  
URL 예: `http://localhost:8089/uploads/doctors/doctor-1-xxxxxxxx.jpg`

API: `POST /api/doctors/{id}/photo` (form-data `file`)
