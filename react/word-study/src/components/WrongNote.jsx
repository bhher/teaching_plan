// ============================================================
// 역할: 오답 노트 화면
//   - [몰라요] 를 선택한 단어(가장 최근 결과가 '몰라요') 목록
//   - 오답 개수, 전체 다시 학습, 단어 하나만 다시 학습
//   - 다시 [알아요] 로 맞히면 자동으로 오답 노트에서 빠지고 "다시 맞힌 단어" 로 이동
// props
//   - wrongWords     : 오답 단어 목록
//   - recoveredWords : 틀렸다가 다시 맞힌 단어 목록
//   - records        : 단어별 학습 기록
//   - onStudyAll     : [오답 전체 학습] 을 눌렀을 때 호출
//   - onStudyOne     : [이 단어 학습] 을 눌렀을 때 호출 (단어 id 전달)
// ============================================================
import { calcRate, getRecord } from '../utils/studyUtils';

function WrongNote({ wrongWords, recoveredWords, records, onStudyAll, onStudyOne }) {
  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h2 className="section-title mb-0">
          📝 오답 노트 <small>({wrongWords.length}개)</small>
        </h2>
        <button className="btn btn-blue" onClick={onStudyAll} disabled={wrongWords.length === 0}>
          ▶ 오답 전체 다시 학습
        </button>
      </div>

      {/* 데이터가 없을 때 안내 문구 */}
      {wrongWords.length === 0 ? (
        <p className="empty-box">
          오답 단어가 없습니다. 🎉
          <br />
          <span className="small">학습 중 [몰라요]를 선택한 단어가 여기에 자동으로 추가됩니다.</span>
        </p>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
          {wrongWords.map((word) => {
            const record = getRecord(records, word.id);
            return (
              <div className="col" key={word.id}>
                <div className="word-card wrong-card h-100 d-flex flex-column">
                  <div className="word-english">{word.english}</div>
                  <div className="word-korean">{word.korean}</div>
                  {word.example && <div className="word-example">“{word.example}”</div>}

                  <div className="small text-muted mt-2 mb-3">
                    오답 {record.wrong}회 · 정답률 {calcRate(record)}%
                    <br />
                    마지막 학습 {record.lastStudied}
                  </div>

                  <button
                    className="btn btn-outline-blue btn-sm mt-auto align-self-start"
                    onClick={() => onStudyOne(word.id)}
                  >
                    이 단어 학습하기
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 틀렸다가 다시 맞힌 단어: 오답 상태가 해제된 단어 */}
      {recoveredWords.length > 0 && (
        <section className="mt-5">
          <h3 className="section-title fs-5">✅ 다시 맞힌 단어 ({recoveredWords.length}개)</h3>
          <div className="d-flex flex-wrap gap-2">
            {recoveredWords.map((word) => (
              <span key={word.id} className="badge recovered-badge">
                {word.english} · {word.korean}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default WrongNote;
