# 실행 가이드

## 사전 준비

- Java 17+
- Docker Desktop (MySQL)
- Node.js 18+
- 각 서비스에 Maven Wrapper(`mvnw.cmd`) 포함

## 1. MySQL 기동

```bash
cd healthcare-system
docker compose up -d
```

초기 DB: `healthcare_auth`, `healthcare_patient`, `healthcare_doctor`, `healthcare_appointment`, `healthcare_medical`, `healthcare_notification`

로컬 실습 계정: `root` / `1234` (포트 `3306`)  
Docker Compose 기본: `root` / `root` (필요 시 `application.properties` 수정)

## 2. 백엔드 기동 순서

PowerShell 예시 (각 터미널에서):

```powershell
cd api-gateway; .\mvnw.cmd spring-boot:run
cd auth-service; .\mvnw.cmd spring-boot:run
cd patient-service; .\mvnw.cmd spring-boot:run
cd doctor-service; .\mvnw.cmd spring-boot:run
cd appointment-service; .\mvnw.cmd spring-boot:run
cd medical-record-service; .\mvnw.cmd spring-boot:run
cd notification-service; .\mvnw.cmd spring-boot:run
```

또는:

```powershell
.\scripts\start-backends.ps1
```

| 서비스 | 포트 |
|---|---|
| api-gateway | 8090 |
| auth-service | 8081 |
| patient-service | 8082 |
| doctor-service | 8083 |
| appointment-service | 8084 |
| medical-record-service | 8085 |
| notification-service | 8086 |

## 3. 프론트엔드

```powershell
cd frontend
npm install
npm run dev
```

접속: http://localhost:5173

API Base URL: `http://localhost:8090` (Gateway)

## 4. 데모 계정

| 역할 | 이메일 | 비밀번호 |
|---|---|---|
| ADMIN | admin@hospital.com | admin123! |
| DOCTOR | doctor@hospital.com | doctor123! |
| PATIENT | patient@hospital.com | patient123! |

시드 기준 memberId: admin=1, doctor=2, patient=3 (최초 DB 기준)

## 5. 확인

1. Gateway `http://localhost:8090/api/auth/login` POST
2. 프론트 로그인 후 역할별 대시보드 진입
3. 환자 예약 → 의사 확정/진료기록 → 환자 조회
