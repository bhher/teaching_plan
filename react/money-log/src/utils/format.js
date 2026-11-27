/**
 * format.js — 화면에 보여 주기 좋게 숫자를 바꾸는 함수들
 *
 * 예: 12000 → "12,000"
 */

/** 숫자를 천 단위 콤마 문자열로 */
export function formatAmount(n) {
  return Number(n).toLocaleString('ko-KR');
}

/** 금액 + "원" (예: "12,000원") */
export function formatWon(n) {
  return `${formatAmount(n)}원`;
}

/**
 * "2026-11" → "2026년 11월"
 * selectedMonth는 항상 YYYY-MM 형식으로 관리합니다.
 */
export function formatMonthLabel(yearMonth) {
  const [year, month] = yearMonth.split('-');
  return `${year}년 ${Number(month)}월`;
}

/** Date 객체 → "2026-11" */
export function toYearMonth(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

/** 오늘 날짜를 YYYY-MM-DD 로 */
export function todayString() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
