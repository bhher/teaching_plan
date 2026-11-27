import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import {
  buildMonthlyCompare,
  buildCategoryExpense,
} from '../utils/chartData';
import { formatAmount, formatMonthLabel } from '../utils/format';

/**
 * Statistics — Recharts로 3가지 그래프 표시 (8단계)
 *
 * props:
 * - transactions: 전체 거래
 * - selectedMonth: 대시보드에서 고른 달 ("2026-11")
 *   → 원형 그래프 = 이 달 지출 비율
 *   → 막대/선 = 이 달을 끝으로 한 최근 6개월
 */

// 원형 그래프 색 (카테고리 개수만큼 순서대로 사용)
const PIE_COLORS = [
  '#0d9488',
  '#2563eb',
  '#e11d48',
  '#f59e0b',
  '#8b5cf6',
  '#06b6d4',
  '#84cc16',
  '#ec4899',
  '#64748b',
];

/** Tooltip에 금액을 콤마로 보여 주기 */
function moneyTooltip({ active, payload, label }) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="chart-tooltip">
      {label && <p className="chart-tooltip-label">{label}</p>}
      {payload.map((item) => (
        <p key={item.dataKey || item.name} style={{ color: item.color || item.fill }}>
          {item.name}: {formatAmount(item.value)}원
        </p>
      ))}
    </div>
  );
}

function Statistics({ transactions, selectedMonth }) {
  // 거래·선택 월이 바뀌면 이 값도 다시 계산됨 (렌더마다 계산 — 초보자용으로 단순하게)
  const monthlyData = buildMonthlyCompare(transactions, selectedMonth);
  const categoryData = buildCategoryExpense(transactions, selectedMonth);

  const hasCategoryData = categoryData.length > 0;

  return (
    <section id="statistics" className="section statistics">
      <div className="section-header">
        <div>
          <h2 className="section-title">지출 · 수입 통계</h2>
          <p className="section-desc">
            {formatMonthLabel(selectedMonth)} 기준 · 등록된 {transactions.length}건으로
            그립니다.
          </p>
        </div>
      </div>

      <div className="charts-grid">
        {/* 1) 막대: 최근 6개월 수입·지출 비교 */}
        <div className="chart-card">
          <h3 className="chart-title">월별 수입·지출 비교 (막대)</h3>
          <div className="chart-body">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={monthlyData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis
                  tick={{ fontSize: 11 }}
                  tickFormatter={(v) => `${Math.round(v / 10000)}만`}
                />
                <Tooltip content={moneyTooltip} />
                <Legend />
                <Bar dataKey="income" name="수입" fill="#0d9488" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" name="지출" fill="#e11d48" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2) 원형: 이번 달 카테고리별 지출 */}
        <div className="chart-card">
          <h3 className="chart-title">카테고리별 지출 (원형)</h3>
          <div className="chart-body">
            {!hasCategoryData ? (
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
                      <Cell
                        key={entry.name}
                        fill={PIE_COLORS[index % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={moneyTooltip} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* 3) 선: 최근 6개월 지출 추이 */}
        <div className="chart-card full">
          <h3 className="chart-title">월별 지출 추이 (선)</h3>
          <div className="chart-body">
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={monthlyData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis
                  tick={{ fontSize: 11 }}
                  tickFormatter={(v) => `${Math.round(v / 10000)}만`}
                />
                <Tooltip content={moneyTooltip} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="expense"
                  name="지출"
                  stroke="#e11d48"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Statistics;
