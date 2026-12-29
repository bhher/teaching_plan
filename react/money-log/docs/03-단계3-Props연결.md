# 3단계: 컴포넌트 분리 및 Props 연결

## 수업 목표

- **상태의 허브**를 `App` + `useTransactions`에 둔다.
- 자식은 **표시·입력**만 하고, 데이터는 **props**로 받는다.
- 예제 거래 10건으로 목록·월별 합계를 보여 준다.
- 모달 열기/닫기 props를 연결한다. (저장·삭제는 4~5단계)

## 핵심 그림 (칠판용)

```
useTransactions()
  transactions, selectedMonth, summary
  goPrevMonth, goNextMonth
         │
         ▼
       App.jsx  ← filters, isFormOpen, editingTx, deleteId
         │
    ┌────┼────┬──────────┬────────────┐
    ▼    ▼    ▼          ▼            ▼
 Header Dash Search   List(+Item)  Statistics
                  Form / ConfirmModal
```

> **단방향 데이터 흐름**  
> 자식이 `transactions.push(...)` 하지 않는다.  
> 버튼 → `onEdit(id)` 호출 → 부모가 처리.

---

## 1. 유틸 파일 추가

### `src/utils/format.js` (전체)

```js
/**
 * format.js — 화면에 보여 주기 좋게 숫자를 바꾸는 함수들
 * 예: 12000 → "12,000"
 */

export function formatAmount(n) {
  return Number(n).toLocaleString('ko-KR');
}

export function formatWon(n) {
  return `${formatAmount(n)}원`;
}

/** "2026-11" → "2026년 11월" */
export function formatMonthLabel(yearMonth) {
  const [year, month] = yearMonth.split('-');
  return `${year}년 ${Number(month)}월`;
}

/** Date → "2026-11" */
export function toYearMonth(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

export function todayString() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
```

### `src/utils/categories.js` (전체)

```js
export const INCOME_CATEGORIES = ['월급', '용돈', '부수입', '이자', '기타'];

export const EXPENSE_CATEGORIES = [
  '식비', '교통비', '쇼핑', '주거비', '통신비',
  '의료비', '문화생활', '교육비', '기타',
];

export function getCategoriesByType(type) {
  if (type === 'income') return INCOME_CATEGORIES;
  return EXPENSE_CATEGORIES;
}

export const ALL_CATEGORIES = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];
```

### `src/utils/sampleData.js` (전체 — 예제 10건)

```js
export const SAMPLE_TRANSACTIONS = [
  {
    id: 1,
    type: 'income',
    date: '2026-11-01',
    category: '월급',
    title: '11월 급여',
    amount: 2800000,
    memo: '회사 월급',
  },
  {
    id: 2,
    type: 'expense',
    date: '2026-11-03',
    category: '식비',
    title: '점심 식사',
    amount: 12000,
    memo: '회사 근처 식당',
  },
  {
    id: 3,
    type: 'expense',
    date: '2026-11-05',
    category: '교통비',
    title: '지하철 교통비',
    amount: 55000,
    memo: '정기권',
  },
  {
    id: 4,
    type: 'expense',
    date: '2026-11-07',
    category: '쇼핑',
    title: '생활용품',
    amount: 48000,
    memo: '',
  },
  {
    id: 5,
    type: 'income',
    date: '2026-11-10',
    category: '부수입',
    title: '프리랜서 원고료',
    amount: 200000,
    memo: '블로그 원고',
  },
  {
    id: 6,
    type: 'expense',
    date: '2026-11-12',
    category: '문화생활',
    title: '영화 관람',
    amount: 28000,
    memo: '주말 영화',
  },
  {
    id: 7,
    type: 'expense',
    date: '2026-10-15',
    category: '주거비',
    title: '월세',
    amount: 450000,
    memo: '10월분',
  },
  {
    id: 8,
    type: 'income',
    date: '2026-10-01',
    category: '월급',
    title: '10월 급여',
    amount: 2800000,
    memo: '',
  },
  {
    id: 9,
    type: 'expense',
    date: '2026-10-20',
    category: '통신비',
    title: '휴대폰 요금',
    amount: 65000,
    memo: '',
  },
  {
    id: 10,
    type: 'expense',
    date: '2026-09-18',
    category: '교육비',
    title: '온라인 강의',
    amount: 99000,
    memo: 'React 강의',
  },
];
```

**데이터 구조 암기:**

```js
{
  id: 1,
  type: "expense",      // "income" | "expense"
  date: "2026-11-13",
  category: "식비",
  title: "점심 식사",
  amount: 12000,        // 숫자!
  memo: "회사 근처"
}
```

---

## 2. `useTransactions.js` (3단계 핵심)

```js
import { useState } from 'react';
import { SAMPLE_TRANSACTIONS } from '../utils/sampleData';
import { toYearMonth } from '../utils/format';

export function useTransactions() {
  const [transactions, setTransactions] = useState(SAMPLE_TRANSACTIONS);

  const [selectedMonth, setSelectedMonth] = useState(() =>
    toYearMonth(new Date())
  );

  function goPrevMonth() {
    const [y, m] = selectedMonth.split('-').map(Number);
    const date = new Date(y, m - 2, 1);
    setSelectedMonth(toYearMonth(date));
  }

  function goNextMonth() {
    const [y, m] = selectedMonth.split('-').map(Number);
    const date = new Date(y, m, 1);
    setSelectedMonth(toYearMonth(date));
  }

  // filter: 이번 달만
  const monthTransactions = transactions.filter((tx) =>
    tx.date.startsWith(selectedMonth)
  );

  // reduce: 합계
  const totalIncome = monthTransactions
    .filter((tx) => tx.type === 'income')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalExpense = monthTransactions
    .filter((tx) => tx.type === 'expense')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const summary = {
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
    count: monthTransactions.length,
  };

  const sortedTransactions = [...transactions].sort((a, b) => {
    if (a.date === b.date) return b.id - a.id;
    return a.date < b.date ? 1 : -1;
  });

  return {
    transactions: sortedTransactions,
    setTransactions,
    selectedMonth,
    goPrevMonth,
    goNextMonth,
    summary,
  };
}
```

### 수업에서 풀어 줄 예제

**filter**

```js
// dates: 11월만
["2026-11-01", "2026-10-15"].filter((d) => d.startsWith("2026-11"));
// → ["2026-11-01"]
```

**reduce**

```js
[12000, 55000].reduce((sum, n) => sum + n, 0);
// → 67000
```

**잔액**

```
잔액 = 총수입 - 총지출
```

---

## 3. 자식 컴포넌트 props

### Dashboard

| prop | 설명 |
|------|------|
| `selectedMonth` | `"2026-11"` |
| `summary` | `{ totalIncome, totalExpense, balance, count }` |
| `onPrevMonth` / `onNextMonth` | 월 이동 |

```jsx
<Dashboard
  selectedMonth={selectedMonth}
  summary={summary}
  onPrevMonth={goPrevMonth}
  onNextMonth={goNextMonth}
/>
```

내부에서 `formatWon(summary.totalIncome)` 등으로 표시.

### SearchFilter (제어 컴포넌트)

```jsx
<input
  value={filters.keyword}
  onChange={(e) => onChange('keyword', e.target.value)}
/>
```

- **value**는 부모 state  
- **onChange**로 부모만 수정  
- 목록에 `filter()` 적용은 **6단계**

### TransactionList / Item

```jsx
{transactions.map((tx) => (
  <TransactionItem
    key={tx.id}
    transaction={tx}
    onEdit={onEdit}
    onDelete={onDelete}
  />
))}
```

`TransactionItem` 전체:

```jsx
import { formatWon } from '../utils/format';

function TransactionItem({ transaction, onEdit, onDelete }) {
  const { id, date, type, category, title, amount, memo } = transaction;
  const isIncome = type === 'income';

  return (
    <tr>
      <td>{date}</td>
      <td>
        <span className={`badge ${isIncome ? 'badge-income' : 'badge-expense'}`}>
          {isIncome ? '수입' : '지출'}
        </span>
      </td>
      <td>{category}</td>
      <td>{title}</td>
      <td className={`amount ${isIncome ? 'income' : 'expense'}`}>
        {isIncome ? '+' : '-'}
        {formatWon(amount)}
      </td>
      <td className="memo-cell">{memo || '-'}</td>
      <td>
        <div className="actions">
          <button type="button" className="btn-edit" onClick={() => onEdit(id)}>
            수정
          </button>
          <button type="button" className="btn-danger" onClick={() => onDelete(id)}>
            삭제
          </button>
        </div>
      </td>
    </tr>
  );
}

export default TransactionItem;
```

### find로 수정 대상 찾기 (App)

```js
function handleEdit(id) {
  const found = transactions.find((tx) => tx.id === id);
  if (!found) return;
  setEditingTx(found);
  setIsFormOpen(true);
}
```

---

## 4. `App.jsx` (3단계 핵심 구조)

```jsx
import { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import SearchFilter from './components/SearchFilter';
import TransactionList from './components/TransactionList';
import Statistics from './components/Statistics';
import TransactionForm from './components/TransactionForm';
import ConfirmModal from './components/ConfirmModal';
import { useTransactions } from './hooks/useTransactions';
import './App.css';

const INITIAL_FILTERS = {
  startDate: '',
  endDate: '',
  type: 'all',
  category: 'all',
  keyword: '',
};

function App() {
  const {
    transactions,
    selectedMonth,
    goPrevMonth,
    goNextMonth,
    summary,
  } = useTransactions();

  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  function handleFilterChange(field, value) {
    setFilters((prev) => ({ ...prev, [field]: value }));
  }

  function handleAddClick() {
    setEditingTx(null);
    setIsFormOpen(true);
  }

  function handleEdit(id) {
    const found = transactions.find((tx) => tx.id === id);
    if (!found) return;
    setEditingTx(found);
    setIsFormOpen(true);
  }

  // ... return 에서 props 전달
}
```

3단계 폼은 안내 문구만 있어도 됨. 삭제는 ConfirmModal만 열고 실제 제거는 alert.

---

## 5. 확인 체크리스트

- [ ] 목록에 예제 **10건**이 최신순으로 보인다  
- [ ] ‹ › 로 달을 바꾸면 **합계·건수**가 바뀐다 (11월 / 10월 / 9월)  
- [ ] `+ 거래 등록` → 모달이 열린다 (저장은 아직)  
- [ ] 수정 → 모달 제목이 「거래 수정」  
- [ ] 삭제 → 확인 모달 (실제 삭제는 안내만)  

## 퀴즈 예시

1. 왜 `TransactionItem`에서 `setTransactions`를 직접 쓰지 않나요?  
2. `summary.balance`는 어떻게 계산되나요?  
3. `key={tx.id}`를 빼면 어떤 문제가 생길 수 있나요?

## 다음 단계

→ **4단계: 수입·지출 등록**  
폼 입력·검증·`addTransaction`으로 목록이 늘어나게 만듭니다.
