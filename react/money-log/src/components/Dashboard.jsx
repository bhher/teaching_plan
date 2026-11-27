import SummaryCard from './SummaryCard';
import { formatWon, formatMonthLabel } from '../utils/format';

/**
 * Dashboard — 월 선택 + 요약 카드 4장
 *
 * props (부모가 계산해서 내려줌):
 * - selectedMonth: "2026-11"
 * - summary: { totalIncome, totalExpense, balance, count }
 * - onPrevMonth, onNextMonth: 월 이동 함수
 *
 * 자식은 "숫자를 어떻게 계산할지" 몰라도 됩니다.
 * → 계산은 부모(Hook), 표시만 자식 (역할 분리)
 */
function Dashboard({ selectedMonth, summary, onPrevMonth, onNextMonth }) {
  const cards = [
    {
      label: '이번 달 총수입',
      value: formatWon(summary.totalIncome),
      variant: 'income',
    },
    {
      label: '이번 달 총지출',
      value: formatWon(summary.totalExpense),
      variant: 'expense',
    },
    {
      label: '이번 달 잔액',
      value: formatWon(summary.balance),
      variant: 'balance',
    },
    {
      label: '총 거래 건수',
      value: `${summary.count}건`,
      variant: 'count',
    },
  ];

  return (
    <section id="dashboard" className="section dashboard">
      <div className="section-header">
        <div>
          <h2 className="section-title">월별 대시보드</h2>
          <p className="section-desc">선택한 달의 수입·지출 요약을 확인합니다.</p>
        </div>

        <div className="month-controls">
          <button
            type="button"
            className="month-nav"
            aria-label="이전 달"
            onClick={onPrevMonth}
          >
            ‹
          </button>
          <div className="month-label">{formatMonthLabel(selectedMonth)}</div>
          <button
            type="button"
            className="month-nav"
            aria-label="다음 달"
            onClick={onNextMonth}
          >
            ›
          </button>
        </div>
      </div>

      <div className="summary-grid">
        {cards.map((card) => (
          <SummaryCard
            key={card.label}
            label={card.label}
            value={card.value}
            variant={card.variant}
          />
        ))}
      </div>
    </section>
  );
}

export default Dashboard;
