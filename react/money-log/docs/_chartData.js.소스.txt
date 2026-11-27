import { toYearMonth } from './format';

/**
 * chartData.js — 거래 배열 → Recharts용 데이터로 변환
 *
 * 그래프는 "숫자 배열"이 필요합니다.
 * 거래 객체를 바로 넣을 수 없어서, 여기서 모양을 바꿔 줍니다.
 */

/**
 * selectedMonth 기준으로 최근 months개월의 "YYYY-MM" 목록
 * 예: selectedMonth="2026-11", months=6
 * → ["2026-06","2026-07",...,"2026-11"]
 */
export function getRecentMonths(selectedMonth, months = 6) {
  const [y, m] = selectedMonth.split('-').map(Number);
  // 해당 달 1일
  const base = new Date(y, m - 1, 1);
  const result = [];

  // 오래된 달 → 최근 달 순서
  for (let i = months - 1; i >= 0; i -= 1) {
    const d = new Date(base.getFullYear(), base.getMonth() - i, 1);
    result.push(toYearMonth(d));
  }
  return result;
}

/** "2026-11" → "11월" (그래프 X축용 짧은 라벨) */
export function shortMonthLabel(yearMonth) {
  const month = Number(yearMonth.split('-')[1]);
  return `${month}월`;
}

/**
 * 막대/선 그래프용: 최근 6개월 수입·지출 합계
 * 결과 예:
 * [
 *   { month: "6월", yearMonth: "2026-06", income: 0, expense: 0 },
 *   ...
 *   { month: "11월", yearMonth: "2026-11", income: 3000000, expense: 143000 },
 * ]
 */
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

/**
 * 원형 그래프용: 이번 달 카테고리별 지출
 * 결과 예:
 * [
 *   { name: "식비", value: 12000 },
 *   { name: "교통비", value: 55000 },
 * ]
 */
export function buildCategoryExpense(transactions, selectedMonth) {
  const expenses = transactions.filter(
    (tx) => tx.type === 'expense' && tx.date.startsWith(selectedMonth)
  );

  // 카테고리별 합계 객체 { 식비: 12000, 교통비: 55000 }
  const map = {};
  expenses.forEach((tx) => {
    map[tx.category] = (map[tx.category] || 0) + tx.amount;
  });

  return Object.keys(map).map((name) => ({
    name,
    value: map[name],
  }));
}
