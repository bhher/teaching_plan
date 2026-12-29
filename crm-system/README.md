# CRM 통합 프로젝트 (`crm-system`)

Java/Spring Boot, React, SQL, Python Pandas, Scikit-learn, AI API까지 6가지 요구사항을 하나의 폴더에 구성한 프로젝트입니다.

## 폴더 구조

```text
crm-system/
├─ backend/          # [1] Java 17 + Spring Boot 3.4.2 CRM CRUD + [6] AI 상담 요약/챗봇 API
├─ frontend/         # [2] React 18 + Vite + Bootstrap + Recharts 관리자 대시보드
├─ sql/              # [3] MySQL 스키마, 샘플 데이터, 고객·주문·생산 분석 쿼리 8종
└─ analytics/        # [4] Python Pandas 데이터 분석 + [5] Scikit-learn 이탈/매출 예측 모델
```

## 실행 방법

### 1. 백엔드 실행 (Spring Boot, 포트 `8081`)
기본값은 **H2 인메모리 DB**이므로 별도 DB 설치 없이 바로 실행됩니다. (샘플 데이터 자동 등록)

```bash
cd crm-system/backend
mvn spring-boot:run
```

- **MySQL 사용 시**: `sql/01_schema.sql`, `sql/02_sample_data.sql` 실행 후
  ```bash
  mvn spring-boot:run -Dspring-boot.run.profiles=mysql
  ```
- **실제 OpenAI API 연동 시**: 환경변수 `OPENAI_API_KEY` 설정 후 실행 (미설정 시 내장 규칙 기반 폴백으로 동작)
  ```powershell
  $env:OPENAI_API_KEY="sk-..."
  mvn spring-boot:run
  ```

### 2. 프론트엔드 실행 (React 관리자 대시보드, 포트 `5175`)
```bash
cd crm-system/frontend
npm install
npm run dev
```
브라우저에서 `http://localhost:5175` 접속

### 3. SQL 데이터 분석
MySQL Workbench 또는 CLI에서 순서대로 실행:
1. `sql/01_schema.sql`
2. `sql/02_sample_data.sql`
3. `sql/03_analytics_queries.sql`

### 4. Python Pandas 분석 & Scikit-learn 예측 모델
```bash
cd crm-system/analytics
pip install -r requirements.txt
python generate_sample_csv.py
python 01_pandas_analysis.py
python 02_sklearn_prediction.py
```

## 주요 API 엔드포인트
- `GET/POST/PUT/DELETE /api/customers` — 고객 CRUD 및 검색(`?keyword=`)
- `GET/POST/PUT/DELETE /api/orders` — 주문 CRUD 및 상태 변경
- `GET/POST/PUT/DELETE /api/productions` — 생산 CRUD
- `GET/POST/DELETE /api/consultations` — 상담 CRUD
- `POST /api/consultations/{id}/summarize` — 상담 AI 자동 요약 + 감정 분석
- `GET /api/dashboard/summary` — 대시보드 KPI 및 차트 집계 데이터
- `POST /api/ai/summarize`, `POST /api/ai/chat` — AI 상담 요약 / 고객 문의 챗봇
