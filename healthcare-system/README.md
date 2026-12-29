# Patient-Centered Integrated Healthcare Management System

MSA 기반 **환자 중심 종합 의료 관리 시스템**입니다.  
환자 / 의사 / 관리자가 REST API + React로 진료 예약·기록·처방·검사·알림을 사용합니다.

> 실제 의료 진단 시스템이 아니라 **의료정보 관리·진료 지원** 학습용 프로젝트입니다.

## 기술 스택

| 구분 | 기술 |
| --- | --- |
| Backend | Java 17, Spring Boot 3.4, Spring MVC, JPA, Security, JWT, MySQL, Maven |
| Frontend | React, Vite, React Router, Axios, Bootstrap 5, Recharts, React Icons |
| MSA | API Gateway + 6개 도메인 서비스 (독립 DB) |

## 서비스 · 포트

| 서비스 | 포트 | DB |
| --- | --- | --- |
| api-gateway | 8090 | - |
| auth-service | 8081 | healthcare_auth |
| patient-service | 8082 | healthcare_patient |
| doctor-service | 8083 | healthcare_doctor |
| appointment-service | 8084 | healthcare_appointment |
| medical-record-service | 8085 | healthcare_medical |
| notification-service | 8086 | healthcare_notification |
| frontend | 5173 | - |

클라이언트는 **항상 Gateway(8090)** 만 호출합니다.  
(로컬에서 8080이 Oracle TNS 등으로 점유된 경우 8090 사용)

## 폴더 구조

```
healthcare-system/
├─ docs/                 아키텍처·DB·API 문서
├─ sql/                  DB 초기화 스크립트
├─ docker-compose.yml    MySQL 8
├─ api-gateway/
├─ auth-service/
├─ patient-service/
├─ doctor-service/
├─ appointment-service/
├─ medical-record-service/
├─ notification-service/
└─ frontend/             React (Vite)
```

## 실행 순서

### 1) MySQL 기동

```bash
cd healthcare-system
docker compose up -d
```

Docker가 없으면 로컬 MySQL에 `sql/init-databases.sql`을 실행하세요.  
로컬 실습 기본 접속: `root` / `1234` · `localhost:3306`  
(Docker Compose MySQL은 `root` / `root` — `application.properties` 비밀번호를 환경에 맞게 맞추세요.)

### 2) 백엔드 서비스 기동 (각각 새 터미널)

Windows PowerShell 예시:

```powershell
cd healthcare-system\auth-service; .\mvnw.cmd spring-boot:run
cd healthcare-system\patient-service; .\mvnw.cmd spring-boot:run
cd healthcare-system\doctor-service; .\mvnw.cmd spring-boot:run
cd healthcare-system\appointment-service; .\mvnw.cmd spring-boot:run
cd healthcare-system\medical-record-service; .\mvnw.cmd spring-boot:run
cd healthcare-system\notification-service; .\mvnw.cmd spring-boot:run
cd healthcare-system\api-gateway; .\mvnw.cmd spring-boot:run
```

Maven이 전역 설치되어 있지 않아도 `mvnw`로 실행됩니다.  
최초 실행 시 의존성 다운로드에 시간이 걸릴 수 있습니다.

### 3) 프론트엔드

```bash
cd healthcare-system/frontend
npm install
npm run dev
```

브라우저: http://localhost:5173

## 데모 계정 (auth-service 기동 시 시드)

| 역할 | 이메일 | 비밀번호 |
| --- | --- | --- |
| ADMIN | admin@hospital.com | admin123! |
| DOCTOR | doctor@hospital.com | doctor123! |
| PATIENT | patient@hospital.com | patient123! |

## API 경로 (Gateway 기준)

| Prefix | 서비스 |
| --- | --- |
| `/api/auth/**` | auth-service |
| `/api/patients/**` | patient-service |
| `/api/doctors/**`, `/api/departments/**` | doctor-service |
| `/api/appointments/**` | appointment-service |
| `/api/records/**`, `/api/prescriptions/**`, `/api/tests/**` | medical-record-service |
| `/api/notifications/**`, `/api/notices/**` | notification-service |

인증: `Authorization: Bearer <JWT>`

## 문서

- [01-architecture.md](docs/01-architecture.md) — MSA 구조·통신
- [02-database.md](docs/02-database.md) — 엔티티·DB 소유권
- [03-api.md](docs/03-api.md) — 주요 API 목록

## 구현 원칙 요약

1. 프론트는 React만 사용 (Thymeleaf/JSP 없음)
2. 서비스별 DB 분리, 타 서비스 데이터는 REST로만 조회
3. JWT로 인증, PATIENT/DOCTOR/ADMIN 권한 분리
4. 의료정보는 본인 또는 권한이 있는 의료진만 접근
