# 8단계: Recharts 그래프 구현

## 수업 목표

- **가입·API 키 없이** npm 라이브러리 Recharts로 그래프를 그린다.
- 거래 배열을 그래프용 데이터로 **변환**하는 방법을 안다.
- 막대(Bar) · 원형(Pie) · 선(Line) 세 가지를 실제 데이터와 연동한다.
- 대시보드에서 달을 바꾸면 **원형·6개월 구간**이 함께 바뀌는 것을 확인한다.

## 중요한 오해 풀기

| 질문 | 답 |
|------|----|
| Chart.js / Google 계정 키 필요한가? | **아니요** |
| 서버가 필요한가? | **아니요** (브라우저에서 그림) |
| 설치는? | `npm install recharts` (1단계에서 이미 함) |

Recharts = React 컴포넌트로 감싼 차트 라이브러리입니다.

---

## 1. 그릴 그래프 3개

| 종류 | Recharts | 데이터 |
|------|----------|--------|
| 월별 수입·지출 비교 | `BarChart` | 최근 6개월 수입/지출 합 |
| 카테고리별 지출 | `PieChart` | **선택한 달** 지출만, 카테고리별 |
| 월별 지출 추이 | `LineChart` | 최근 6개월 지출만 |

`selectedMonth`가 `"2026-11"`이면:

- 원형 → 2026-11 지출  
- 막대/선 → 2026-06 ~ 2026-11  

---

## 2. 왜 `chartData.js`를 만드나?

거래 객체는 이런 모양입니다.

```js
{ id: 2, type: "expense", date: "2026-11-03", category: "식비", amount: 12000, ... }
```

Recharts 막대 그래프는 이런 배열이 필요합니다.

```js
[
  { month: "10월", income: 2800000, expense: 515000 },
  { month: "11월", income: 3000000, expense: 143000 },
]
```

그래서 **변환 함수**를 `utils/chartData.js`에 모아 둡니다.  
(컴포넌트 파일이 너무 길어지지 않게)

---

## 3. `src/utils/chartData.js` 전체

```js
import { toYearMonth } from './format';

/**
 * chartData.js — 거래 배열 → Recharts용 데이터로 변환
 */

/** selectedMonth 기준 최근 months개월 YYYY-MM 목록 */
export function getRecentMonths(selectedMonth, months = 6) {
  const [y, m] = selectedMonth.split('-').map(Number);
  const base = new Date(y, m - 1, 1);
  const result = [];

  for (let i = months - 1; i >= 0; i -= 1) {
    const d = new Date(base.getFullYear(), base.getMonth() - i, 1);
    result.push(toYearMonth(d));
  }
  return result;
}

export function shortMonthLabel(yearMonth) {
  const month = Number(yearMonth.split('-')[1]);
  return `${month}월`;
}

/** 막대/선: 최근 6개월 수입·지출 */
export function buildMonthlyCompare(transactions, selectedMonth) {
  const months = getRecentMonths(selectedMonth, 6);

  return months.map((yearMonth) => {
    const list = transactions.filter((tx) => tx.date.startsWith(yearMonth));

    const income = list
      .filter((tx) => tx.type === 'income')
      .reduce((sum, tx) => sum + tx.amount, 0);

    const expense = list
      .filter((tx) => tx.type === 'expense')
      .reduce((sum, tx) => sum + tx.amount, 0);

    return {
      month: shortMonthLabel(yearMonth),
      yearMonth,
      income,
      expense,
    };
  });
}

/** 원형: 이번 달 카테고리별 지출 */
export function buildCategoryExpense(transactions, selectedMonth) {
  const expenses = transactions.filter(
    (tx) => tx.type === 'expense' && tx.date.startsWith(selectedMonth)
  );

  const map = {};
  expenses.forEach((tx) => {
    map[tx.category] = (map[tx.category] || 0) + tx.amount;
  });

  return Object.keys(map).map((name) => ({
    name,
    value: map[name],
  }));
}
```

### 수업용 미니 예제

```js
// filter + reduce로 "11월 식비 합"
const sum = transactions
  .filter((tx) => tx.type === 'expense' && tx.date.startsWith('2026-11') && tx.category === '식비')
  .reduce((s, tx) => s + tx.amount, 0);
```

원형 데이터는 카테고리마다 이런 합을 모은 것입니다.

---

## 4. `Statistics.jsx` — Recharts 연결

### import

```jsx
import {
  BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer,
  PieChart, Pie, Cell,
  LineChart, Line,
} from 'recharts';
import {
  buildMonthlyCompare,
  buildCategoryExpense,
} from '../utils/chartData';
```

| 이름 | 역할 |
|------|------|
| `ResponsiveContainer` | 부모 너비에 맞춰 그래프 크기 자동 조절 (필수에 가깝음) |
| `Bar` / `Line` | `dataKey="income"` 처럼 데이터 필드 지정 |
| `Pie` + `Cell` | 조각마다 다른 색 |
| `Tooltip` | 마우스 올리면 금액 표시 |

### props

```jsx
function Statistics({ transactions, selectedMonth }) {
  const monthlyData = buildMonthlyCompare(transactions, selectedMonth);
  const categoryData = buildCategoryExpense(transactions, selectedMonth);
  // ...
}
```

### App에서 넘기기

```jsx
<Statistics
  transactions={transactions}
  selectedMonth={selectedMonth}
/>
```

대시보드와 **같은 달**을 써야 원형 그래프가 맞습니다.

### 막대 그래프 핵심

```jsx
<ResponsiveContainer width="100%" height={240}>
  <BarChart data={monthlyData}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="month" />
    <YAxis tickFormatter={(v) => `${Math.round(v / 10000)}만`} />
    <Tooltip content={moneyTooltip} />
    <Legend />
    <Bar dataKey="income" name="수입" fill="#0d9488" />
    <Bar dataKey="expense" name="지출" fill="#e11d48" />
  </BarChart>
</ResponsiveContainer>
```

- `data={monthlyData}` → 위에서 만든 배열  
- `dataKey="income"` → 각 객체의 `income` 필드  
- Y축을 “만 원” 단위로 줄여 읽기 쉽게  

### 원형 그래프 핵심

```jsx
{categoryData.length === 0 ? (
  <div className="chart-empty">이번 달 지출 데이터가 없습니다.</div>
) : (
  <ResponsiveContainer width="100%" height={240}>
    <PieChart>
      <Pie
        data={categoryData}
        dataKey="value"
        nameKey="name"
        cx="50%"
        cy="50%"
        outerRadius={80}
        label={({ name, percent }) =>
          `${name} ${(percent * 100).toFixed(0)}%`
        }
      >
        {categoryData.map((entry, index) => (
          <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
        ))}
      </Pie>
      <Tooltip content={moneyTooltip} />
      <Legend />
    </PieChart>
  </ResponsiveContainer>
)}
```

**조건부 렌더링:** 지출이 0건이면 빈 안내, 있으면 Pie.

### 선 그래프 핵심

```jsx
<LineChart data={monthlyData}>
  <XAxis dataKey="month" />
  <YAxis tickFormatter={(v) => `${Math.round(v / 10000)}만`} />
  <Line
    type="monotone"
    dataKey="expense"
    name="지출"
    stroke="#e11d48"
    strokeWidth={2}
  />
</LineChart>
```

막대와 **같은 `monthlyData`**를 쓰되, 지출(`expense`)만 선으로 그립니다.

### 완성본 위치

전체 JSX는 프로젝트 파일을 보세요.

- `src/components/Statistics.jsx`  
- 복사본: [`_Statistics.jsx.소스.txt`](./_Statistics.jsx.소스.txt)  
- 변환 유틸 복사본: [`_chartData.js.소스.txt`](./_chartData.js.소스.txt)  

---

## 5. CSS 추가 (`App.css`)

```css
.chart-body {
  width: 100%;
  min-height: 240px;
}

.chart-empty {
  height: 240px;
  display: grid;
  place-items: center;
  color: var(--text-muted);
  font-size: 0.9rem;
  border: 1px dashed #cbd5e1;
  border-radius: 10px;
  background: #f8fafc;
}

.chart-tooltip {
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 8px 12px;
  box-shadow: var(--shadow);
  font-size: 0.8rem;
}
```

`ResponsiveContainer`는 **부모에 높이**가 있어야 합니다.  
`height={240}`을 Container에 주거나, `.chart-body`에 `min-height`를 줍니다.

---

## 6. 데이터 → 화면 흐름

```
transactions (배열)
selectedMonth ("2026-11")
        │
        ▼
 chartData.js
  buildMonthlyCompare → monthlyData
  buildCategoryExpense → categoryData
        │
        ▼
 Statistics.jsx
  BarChart / PieChart / LineChart
        │
        ▼
 사용자가 달 변경 (Dashboard ‹ ›)
        │
        ▼
 selectedMonth 변경 → 그래프 데이터 다시 계산 → 다시 그림
```

거래를 **새로 등록**해도 `transactions`가 바뀌므로 그래프가 자동 갱신됩니다.

---

## 7. 자주 나는 오류

| 증상 | 원인 | 해결 |
|------|------|------|
| 그래프 안 보임, 콘솔에 width/height 0 | `ResponsiveContainer` 부모 높이 없음 | `height={240}` 또는 CSS min-height |
| `recharts` 모듈 없음 | 미설치 | `npm install recharts` |
| 원형이 비어 있음 | 그 달 지출 0건 | 정상 — empty UI / 다른 달로 이동 |
| 막대는 있는데 숫자가 이상함 | `amount`가 문자열 | 등록 시 `Number(form.amount)` 확인 |
| API 키 찾음 | 필요 없음 | Recharts는 로컬 라이브러리 |

---

## 8. 수업 시연 스크립트

1. `npm run dev` → 통계 섹션까지 스크롤  
2. 막대: 9·10·11월에 값이 있는지 (샘플 데이터 기준)  
3. 원형: 11월 식비·교통비 등 조각  
4. Dashboard에서 **10월**로 이동 → 원형·설명이 10월로 바뀌는지  
5. 지출 하나 등록 → 막대/원형/선이 바로 바뀌는지  
6. (보너스) 지출 없는 달로 이동 → “이번 달 지출 데이터가 없습니다.”

---

## 9. 확인 체크리스트

- [ ] 가입·키 없이 그래프가 보인다  
- [ ] 막대에 수입(청록)·지출(빨강)이 같이 나온다  
- [ ] 원형이 선택 월 지출 카테고리를 반영한다  
- [ ] 선 그래프가 최근 6개월 지출 추이를 그린다  
- [ ] 달 변경·거래 등록 후 그래프가 갱신된다  
- [ ] 브라우저 콘솔에 Recharts 관련 오류가 없다  

---

## 10. 이 단계와 앞뒤 단계

| 단계 | 상태 |
|------|------|
| 1~4 | 골격·UI·props·등록 (완료) |
| 5~7 | 삭제·검색·합계 고도화 (아직이면 이후) |
| **8** | **Recharts (이번 문서)** |
| 9 | localStorage — 새로고침 후에도 그래프 데이터 유지 |

---

## 실습 과제

1. 선 그래프에 수입(`income`) 선을 하나 더 추가하시오. (`<Line dataKey="income" ... />`)  
2. 원형 색 `PIE_COLORS`의 첫 색을 바꿔 보시오.  
3. 최근 **3개월**만 막대에 나오도록 `getRecentMonths(..., 3)`으로 바꾸시오.  
