// ============================================================
// 역할: 학습 통계 카드 (전체 / 학습 / 정답 / 오답 단어 수 + 오늘의 진행률)
// props
//   - stats : calcStats() 가 계산한 통계 객체
//       { total, studied, correct, wrong, todayStudied, todayRate }
// ============================================================

// 카드 4개를 배열로 정의 → map 으로 출력 (같은 모양을 반복해서 쓰지 않기 위해)
function getCards(stats) {
  return [
    { label: '전체 단어', value: stats.total, className: 'stat-blue' },
    { label: '학습한 단어', value: stats.studied, className: 'stat-sky' },
    { label: '정답 단어', value: stats.correct, className: 'stat-green' },
    { label: '오답 단어', value: stats.wrong, className: 'stat-red' },
  ];
}

function Stats({ stats }) {
  return (
    <section>
      <div className="row row-cols-2 row-cols-lg-4 g-3">
        {getCards(stats).map((card) => (
          <div className="col" key={card.label}>
            <div className={`stat-card ${card.className}`}>
              <div className="stat-value">
                {card.value}
                <small>개</small>
              </div>
              <div className="stat-label">{card.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* 오늘의 학습 진행률: 오늘 학습한 단어 수 / 전체 단어 수 */}
      <div className="progress-card mt-3">
        <div className="d-flex justify-content-between align-items-end mb-2">
          <strong>오늘의 학습 진행률</strong>
          <span className="text-muted small">
            {stats.todayStudied} / {stats.total}개 학습 · <strong>{stats.todayRate}%</strong>
          </span>
        </div>
        <div
          className="progress"
          role="progressbar"
          aria-valuenow={stats.todayRate}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div className="progress-bar" style={{ width: `${stats.todayRate}%` }} />
        </div>
      </div>
    </section>
  );
}

export default Stats;
