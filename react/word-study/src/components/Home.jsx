// ============================================================
// 역할: 메인 화면(대시보드)
//   - 학습 통계 (Stats 컴포넌트)
//   - [오늘 학습하기] 버튼
//   - 최근 등록한 단어 목록
// props
//   - words        : 전체 단어 목록
//   - stats        : 통계 객체
//   - todayCount   : 오늘 학습할 단어 개수 (버튼에 표시)
//   - onStartToday : [오늘 학습하기] 를 눌렀을 때 호출
//   - onGoWords    : [단어 관리] 로 이동할 때 호출
// ============================================================
import Stats from './Stats';

function Home({ words, stats, todayCount, onStartToday, onGoWords }) {
  // 최근 등록한 단어 5개: 뒤에 추가된 단어일수록 최신이므로 뒤집은 뒤 5개만 자름
  // ([...words] 로 복사해서 사용 → 원본 배열은 바꾸지 않음)
  const recentWords = [...words].reverse().slice(0, 5);

  return (
    <div>
      {/* 상단 소개 + 학습 시작 버튼 */}
      <section className="hero">
        <h1 className="hero-title">오늘도 영어 단어 한 걸음!</h1>
        <p className="hero-desc">카드로 단어를 외우고, 틀린 단어는 오답 노트에서 다시 복습해 보세요.</p>

        <button className="btn btn-blue btn-lg px-4" onClick={onStartToday} disabled={words.length === 0}>
          ▶ 오늘 학습하기 {words.length > 0 && <span className="opacity-75">({todayCount}개)</span>}
        </button>
        {words.length === 0 && (
          <p className="text-muted mt-3 mb-0">
            등록된 단어가 없습니다. 먼저{' '}
            <button className="link-btn" onClick={onGoWords}>
              단어 관리
            </button>
            에서 단어를 등록해 주세요.
          </p>
        )}
      </section>

      {/* 통계 */}
      <div className="mt-4">
        <Stats stats={stats} />
      </div>

      {/* 최근 등록한 단어 */}
      <section className="mt-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="section-title mb-0">최근 등록한 단어</h2>
          <button className="btn btn-outline-blue btn-sm" onClick={onGoWords}>
            단어 관리로 이동
          </button>
        </div>

        {recentWords.length === 0 ? (
          <p className="empty-box">아직 등록한 단어가 없습니다.</p>
        ) : (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3">
            {recentWords.map((word) => (
              <div className="col" key={word.id}>
                <div className="word-card h-100">
                  <div className="word-english">{word.english}</div>
                  <div className="word-korean">{word.korean}</div>
                  {/* 예문은 선택 입력이므로 있을 때만 표시 */}
                  {word.example && <div className="word-example">“{word.example}”</div>}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;
