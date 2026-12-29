# 01. 시스템 아키텍처

## 전체 흐름

```
[React :5173]
      │  HTTP + JWT
      ▼
[API Gateway :8090]
  · 라우팅
  · CORS
  · (옵션) JWT 선검증
      │
      ├─ /api/auth/**          → Auth Service :8081
      ├─ /api/patients/**      → Patient Service :8082
      ├─ /api/doctors/**       → Doctor Service :8083
      ├─ /api/departments/**   → Doctor Service :8083
      ├─ /api/appointments/**  → Appointment Service :8084
      ├─ /api/medical-records/** → Medical Record :8085
      ├─ /api/prescriptions/** → Medical Record :8085
      ├─ /api/test-results/**  → Medical Record :8085
      ├─ /api/notifications/** → Notification :8086
      └─ /api/notices/**       → Notification :8086
```

## 서비스 책임

| 서비스 | 책임 | 소유 데이터 |
| --- | --- | --- |
| Auth | 가입/로그인, JWT, 역할 | Member |
| Patient | 환자 프로필·건강·보호자 | Patient, Guardian, HealthInfo |
| Doctor | 의사·진료과·일정 | Doctor, Department, DoctorSchedule |
| Appointment | 예약 CRUD·상태 | Appointment |
| Medical Record | 진료·진단·처방·검사 | MedicalRecord, Diagnosis, Prescription, TestResult |
| Notification | 알림·공지 | Notification, Notice |

## 서비스 간 통신

- **동기**: RestTemplate / WebClient 로 ID 기반 조회  
  예) Appointment → Doctor 서비스에서 의사명 조회
- **비동기 확장 포인트**: 예약 생성 후 Notification 호출 (현재는 REST 동기 호출로 구현)

## 인증·인가

1. Auth Service가 JWT 발급 (`sub`=memberId, `role`=PATIENT|DOCTOR|ADMIN)
2. 각 서비스는 같은 JWT secret으로 검증
3. Gateway는 공개 경로(`/api/auth/login`, `/register`)만 통과, 나머지는 Bearer 필요
4. 환자 본인 데이터: `memberId` 일치 검사
5. 의사: 담당 예약/기록만 수정 가능
6. 관리자: 통계·회원·과목 관리

## 계층 구조 (모든 서비스 공통)

```
controller → service → repository
     ↑ dto / exception / config / security
     entity
```
