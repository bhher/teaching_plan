# healthcare-system1 (학생용 · 단일 서버)

**Spring Boot 1개 + React 1개**만 실행하면 됩니다.

> `healthcare-system`(MSA)은 서버를 여러 개 띄워야 해서 설명이 어렵습니다.  
> 이 폴더는 **같은 기능**을 **하나의 Spring**으로 묶은 버전입니다.

---

## MSA vs 이 프로젝트

| | healthcare-system (MSA) | **healthcare-system1 (이 폴더)** |
|---|---|---|
| Spring | Gateway + 서비스 6개 | **1개** |
| DB | 서비스별 DB 6개 | **healthcare 1개** |
| 실행 | 터미널 여러 개 | **백엔드 1 + 프론트 1** |
| 설명 | 분산 구조 학습 | **기능·권한·CRUD 학습에 적합** |

---

## 폴더 구조

```
healthcare-system1/
├─ backend/          ← Spring Boot (포트 8088)
├─ frontend/         ← React + Vite (포트 5173)
├─ sql/init.sql      ← DB 생성 (선택)
└─ README.md
```

백엔드 패키지 (도메인별 정리):

```
com.healthcare
├─ common/           보안(JWT), 예외, 시드
└─ domain/
   ├─ member/        회원가입·로그인·회원관리
   ├─ patient/       환자·건강정보
   ├─ doctor/        의사·진료과
   ├─ appointment/   예약
   ├─ medical/       진료기록·처방·검사
   └─ notification/  알림·공지
```

---

## 실행 방법 (이것만 기억)

### 0) MySQL

- 계정: `root` / `1234`
- DB는 없어도 됩니다 (`createDatabaseIfNotExist=true`)
- 수동 생성 시: `sql/init.sql` 실행

### 1) Spring (터미널 1)

```powershell
cd healthcare-system1\backend
.\mvnw.cmd spring-boot:run
```

→ http://localhost:8088

### 2) React (터미널 2)

```powershell
cd healthcare-system1\frontend
npm install
npm run dev
```

→ http://localhost:5173

---

## 데모 계정

| 역할 | 이메일 | 비밀번호 |
|---|---|---|
| 관리자 | admin@hospital.com | admin123! |
| 의사 | doctor@hospital.com | doctor123! |
| 환자 | patient@hospital.com | patient123! |

---

## 학생에게 설명할 흐름 (간단)

1. React 로그인 → `/api/auth/login` → JWT 발급  
2. 이후 API 호출 시 `Authorization: Bearer ...` 헤더  
3. 역할(PATIENT / DOCTOR / ADMIN)에 따라 메뉴·권한이 달라짐  
4. 예약·진료기록 등은 **같은 DB·같은 서버** 안의 패키지로 처리

MSA로 넘어갈 때는 “이 패키지들이 각각 다른 서버·다른 DB로 분리된다”고 연결하면 됩니다.
