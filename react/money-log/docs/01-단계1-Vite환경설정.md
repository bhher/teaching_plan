# 1단계: Vite 프로젝트 생성 및 환경 설정

## 수업 목표

- Vite로 React 프로젝트를 만들 수 있다.
- Recharts 등 필요한 라이브러리를 설치한다.
- MoneyLog용 **폴더 구조**와 **빈 컴포넌트 골격**을 잡는다.
- 이 단계에서는 **기능·예쁜 UI는 만들지 않는다.** (뼈대만)

## 강의 포인트 (5분)

> “집 짓기처럼, 먼저 터를 닦고 방을 나눕니다.  
> 가구(기능)와 페인트(디자인)는 다음 단계에서 넣습니다.”

---

## 1. 프로젝트 생성 명령어

터미널에서 `react` 폴더로 이동한 뒤:

```bash
cd react
npm create vite@latest money-log -- --template react
cd money-log
npm install
npm install recharts
```

| 명령 | 의미 |
|------|------|
| `create vite` | Vite 기반 프론트 프로젝트 생성 |
| `--template react` | React + JavaScript 템플릿 |
| `npm install` | React, Vite 등 기본 의존성 |
| `npm install recharts` | 통계 그래프용 (8단계에서 사용, 미리 설치) |

### 실행

```bash
npm run dev
```

브라우저에 Vite 기본 화면이 보이면 성공입니다.

### package.json (의존성 확인)

```json
{
  "name": "money-log",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "oxlint",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "recharts": "^3.10.1"
  }
}
```

---

## 2. 목표 폴더 구조

요청서에 맞춘 구조입니다. **1단계 끝**에는 빈 파일(또는 한 줄짜리 컴포넌트)이 있으면 됩니다.

```
src/
├── components/
│   ├── Header.jsx
│   ├── Dashboard.jsx
│   ├── SummaryCard.jsx
│   ├── TransactionForm.jsx
│   ├── TransactionList.jsx
│   ├── TransactionItem.jsx
│   ├── SearchFilter.jsx
│   ├── Statistics.jsx
│   └── ConfirmModal.jsx
├── hooks/
│   └── useTransactions.js
├── utils/
│   ├── storage.js
│   └── format.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

폴더 만들기 예시 (PowerShell):

```powershell
New-Item -ItemType Directory -Force -Path src/components, src/hooks, src/utils
```

---

## 3. 왜 컴포넌트를 미리 나누나?

| 파일 | 나중에 할 일 |
|------|----------------|
| Header | 로고, 메뉴, 등록 버튼 |
| Dashboard | 월 선택 + 요약 |
| SummaryCard | 카드 1장 재사용 |
| TransactionForm | 등록/수정 모달 |
| TransactionList / Item | 테이블 |
| SearchFilter | 검색 UI |
| Statistics | Recharts |
| ConfirmModal | 삭제 확인 |
| useTransactions | 거래 상태·CRUD |
| storage / format | 저장·금액 포맷 |

한 파일에 전부 넣으면 **수업·수정·설명이 어려워집니다.**

---

## 4. 1단계 골격 코드

### `index.html` (제목·언어만 수정)

```html
<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>MoneyLog - 가계부</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

### `src/main.jsx` (Vite 기본 — 거의 그대로)

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

### `src/App.jsx` (1단계: 컴포넌트만 조립)

```jsx
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import SearchFilter from './components/SearchFilter';
import TransactionList from './components/TransactionList';
import Statistics from './components/Statistics';
import './App.css';

/**
 * MoneyLog 최상위 컴포넌트
 * - 지금은 레이아웃 골격만 연결
 */
function App() {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <Dashboard />
        <SearchFilter />
        <TransactionList />
        <Statistics />
      </main>
    </div>
  );
}

export default App;
```

### 컴포넌트 스텁 예시

`Header.jsx`:

```jsx
function Header() {
  return <header className="header">MoneyLog</header>;
}
export default Header;
```

`Dashboard.jsx`:

```jsx
function Dashboard() {
  return <section className="dashboard">Dashboard</section>;
}
export default Dashboard;
```

`SummaryCard.jsx`:

```jsx
function SummaryCard({ label, value }) {
  return (
    <div className="summary-card">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
export default SummaryCard;
```

`SearchFilter.jsx` / `TransactionList.jsx` / `Statistics.jsx`도 같은 방식으로 이름만 표시.

`TransactionForm.jsx` / `TransactionItem.jsx` / `ConfirmModal.jsx`:

```jsx
function TransactionForm() {
  return null;
}
export default TransactionForm;
```

### `hooks/useTransactions.js` (1단계)

```js
export function useTransactions() {
  return {
    transactions: [],
  };
}
```

### `utils/format.js` (1단계)

```js
export function formatAmount(n) {
  return Number(n).toLocaleString('ko-KR');
}
```

### `utils/storage.js` (1단계 — 9단계에서 완성)

```js
const KEY = 'moneylog-transactions';

export function loadTransactions() {
  return [];
}

export function saveTransactions(list) {
  void list;
  void KEY;
}
```

### `App.css` (1단계 최소)

```css
.app {
  min-height: 100vh;
  background: #f5f7fa;
  color: #1f2937;
}

.main {
  max-width: 1100px;
  margin: 0 auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.header,
.dashboard,
.search-filter,
.transaction-list,
.statistics {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  border: 1px solid #e5e7eb;
}
```

---

## 5. 확인 체크리스트

- [ ] `npm run dev`가 오류 없이 실행된다  
- [ ] 화면에 Header / Dashboard 등 **글자 박스**가 세로로 쌓인다  
- [ ] `src/components`에 9개 파일이 있다  
- [ ] `recharts`가 `package.json` dependencies에 있다  

## 자주 하는 실수

| 증상 | 원인 | 해결 |
|------|------|------|
| `Failed to resolve import` | 파일 이름·경로 오타 | `Header.jsx` 경로 확인 |
| 화면이 비어 있음 | `App`에서 import 안 함 | `App.jsx`에 컴포넌트 연결 |
| PowerShell에서 명령 실패 | `&&` 미지원 환경 | 명령을 한 줄씩 실행 |

## 다음 단계

→ **2단계: 전체 화면 레이아웃과 CSS**  
상자 안의 글자를 **금융 대시보드처럼** 보이게 만듭니다.
