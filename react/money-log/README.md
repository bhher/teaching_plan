# MoneyLog - React 가계부 관리 시스템

Vite + React(JS) + Recharts + localStorage 기반 개인 가계부입니다.

## 수업 자료

단계별 제작 과정·파일 내용·시연 체크리스트:

→ **[docs/README.md](./docs/README.md)**  
→ 통합본: [docs/01-04-통합.md](./docs/01-04-통합.md)  
→ 8단계 차트: [docs/08-단계8-Recharts그래프.md](./docs/08-단계8-Recharts그래프.md)

## 1단계 완료: 프로젝트 생성 · 환경 설정

### 사용한 명령어

```bash
cd react
npm create vite@latest money-log -- --template react
cd money-log
npm install
npm install recharts
```

### 실행

```bash
cd react/money-log
npm run dev
```

### 폴더 구조

```
src/
├── components/
│   ├── Header.jsx           # 상단 로고·메뉴
│   ├── Dashboard.jsx        # 월별 대시보드
│   ├── SummaryCard.jsx      # 요약 카드 1개
│   ├── TransactionForm.jsx  # 등록/수정 모달
│   ├── TransactionList.jsx  # 거래 테이블
│   ├── TransactionItem.jsx  # 거래 한 행
│   ├── SearchFilter.jsx     # 검색·필터
│   ├── Statistics.jsx       # Recharts 그래프
│   └── ConfirmModal.jsx     # 삭제 확인
├── hooks/
│   └── useTransactions.js   # 거래 상태·CRUD·저장
├── utils/
│   ├── storage.js           # localStorage
│   └── format.js            # 금액·날짜 포맷
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

지금은 **골격(빈 컴포넌트 + App 연결)** 만 있습니다.  
기능·디자인은 2단계부터 채웁니다.

## 개발 순서 (요청서 기준)

1. ✅ 프로젝트 생성 및 환경 설정  
2. ✅ 전체 레이아웃·CSS  
3. ✅ 컴포넌트 분리·Props 연결  
4. ✅ 수입·지출 등록  
5. 조회·수정·삭제  
6. 검색·필터  
7. 대시보드 합계  
8. ✅ Recharts  
9. localStorage  
10. 테스트·수정  
