/**
 * SummaryCard — 요약 숫자 하나를 보여주는 작은 카드
 *
 * props:
 * - label: 카드 제목 (예: "이번 달 총수입")
 * - value: 표시할 값 (예: "1,200,000원")
 * - variant: 색상 종류 — "income" | "expense" | "balance" | "count"
 *
 * 부모(Dashboard)가 map으로 여러 장을 그릴 때 재사용합니다.
 */
function SummaryCard({ label, value, variant = 'count' }) {
  return (
    <article className={`summary-card ${variant}`}>
      <span className="label">{label}</span>
      <strong className="value">{value}</strong>
    </article>
  );
}

export default SummaryCard;
