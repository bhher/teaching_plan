# 03. 주요 API

Base URL (Gateway): `http://localhost:8090`

## Auth

| Method | Path | 설명 | 권한 |
| --- | --- | --- | --- |
| POST | /api/auth/register | 회원가입 | Public |
| POST | /api/auth/login | 로그인 → JWT | Public |
| GET | /api/auth/me | 내 정보 | Login |
| GET | /api/auth/members | 회원 목록 | ADMIN |
| PATCH | /api/auth/members/{id}/status | 회원 상태 | ADMIN |

## Patient

| Method | Path | 설명 | 권한 |
| --- | --- | --- | --- |
| GET/PUT | /api/patients/me | 내 환자 프로필 | PATIENT |
| GET | /api/patients/{memberId} | 환자 조회 | DOCTOR, ADMIN |
| GET | /api/patients | 환자 검색 | DOCTOR, ADMIN |

## Doctor / Department

| Method | Path | 설명 | 권한 |
| --- | --- | --- | --- |
| GET | /api/doctors | 의사 검색 | Login |
| GET | /api/doctors/{id} | 의사 상세 | Login |
| GET | /api/doctors/me | 내 의사 프로필 | DOCTOR |
| POST/PUT | /api/doctors | 의사 등록/수정 | ADMIN |
| GET/POST/PUT | /api/departments | 진료과 | Login / ADMIN |

## Appointment

| Method | Path | 설명 | 권한 |
| --- | --- | --- | --- |
| POST | /api/appointments | 예약 신청 | PATIENT |
| GET | /api/appointments/me | 내 예약 | PATIENT |
| GET | /api/appointments/doctor/me | 담당 예약 | DOCTOR |
| PATCH | /api/appointments/{id}/cancel | 취소 | PATIENT, ADMIN |
| PATCH | /api/appointments/{id}/status | 상태 변경 | DOCTOR, ADMIN |
| GET | /api/appointments/stats | 통계 | ADMIN |

## Medical Record

| Method | Path | 설명 | 권한 |
| --- | --- | --- | --- |
| POST | /api/records | 진료 기록 작성 | DOCTOR |
| GET | /api/records/patient/me | 내 진료 이력 | PATIENT |
| GET | /api/records/patient/{memberId} | 환자 이력 | DOCTOR, ADMIN |
| POST | /api/prescriptions | 처방 작성 | DOCTOR |
| GET | /api/prescriptions/patient/me | 내 처방 | PATIENT |
| POST | /api/tests | 검사/결과 등록 | DOCTOR |
| GET | /api/tests/patient/me | 내 검사 | PATIENT |

## Notification

| Method | Path | 설명 | 권한 |
| --- | --- | --- | --- |
| GET | /api/notifications/me | 내 알림 | Login |
| PATCH | /api/notifications/{id}/read | 읽음 | Login |
| GET/POST | /api/notices | 공지 | Login / ADMIN |
