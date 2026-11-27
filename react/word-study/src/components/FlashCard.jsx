// ============================================================
// 역할: 플래시 카드 학습 화면
//
// 학습 순서
//   1) 영어 단어가 카드에 나온다
//   2) [정답 확인] → 한글 뜻(과 예문)이 나온다
//   3) [알아요] / [몰라요] 로 결과를 기록한다 (한 카드에 한 번만 기록됨)
//   4) [이전] / [다음] 으로 이동, 마지막 카드에서 [학습 완료] 를 누르면 결과 요약
//
// props
//   - words    : 이번에 학습할 단어 목록 (App 이 학습을 시작할 때 정해 줌)
//   - title    : 화면 제목 (예: '오늘 학습', '오답 노트 학습')
//   - onResult : 알아요/몰라요를 눌렀을 때 호출 (단어 id, 정답 여부) → App 이 기록을 저장
//   - onNavigate: 다른 화면으로 이동 (예: 학습 완료 후 '오답 노트 보기')
// ============================================================
import { useState } from 'react';
import { shuffle } from '../utils/studyUtils';

function FlashCard({ words, title, onResult, onNavigate }) {
  // order    : 카드를 보여 주는 순서(단어 id 배열). [카드 섞기] 를 누르면 순서만 바뀜
  // index    : 지금 몇 번째 카드인지 (0부터 시작)
  // revealed : 한글 뜻을 보여 줄지 여부
  // results  : 이번 학습에서 기록한 결과 { 단어id: true(알아요) | false(몰라요) }
  // finished : 학습 완료 요약 화면을 보여 줄지 여부
  const [order, setOrder] = useState(() => words.map((word) => word.id));
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [results, setResults] = useState({});
  const [finished, setFinished] = useState(false);

  // 학습할 단어가 없을 때 안내
  if (words.length === 0) {
    return (
      <div className="empty-box">
        <p className="mb-3">학습할 단어가 없습니다.</p>
        <button className="btn btn-blue" onClick={() => onNavigate('words')}>
          단어 등록하러 가기
        </button>
      </div>
    );
  }

  const current = words.find((word) => word.id === order[index]);
  const total = order.length;
  const answered = results[current.id]; // true / false / undefined(아직 기록 안 함)
  const hasAnswered = answered !== undefined;

  // 이미 기록한 카드는 뜻이 항상 보이게 함
  const showBack = revealed || hasAnswered;

  const correctCount = Object.values(results).filter((r) => r === true).length;
  const wrongCount = Object.values(results).filter((r) => r === false).length;

  // [알아요] / [몰라요]
  function handleAnswer(isCorrect) {
    if (hasAnswered) return; // 같은 카드를 두 번 기록하지 않음
    setResults({ ...results, [current.id]: isCorrect });
    onResult(current.id, isCorrect); // 학습 횟수·정답/오답·마지막 학습일은 App 이 저장
  }

  // [이전] [다음]: 카드를 옮기면 뜻은 다시 가립니다.
  function movePrev() {
    setIndex(index - 1);
    setRevealed(false);
  }

  function moveNext() {
    if (index === total - 1) {
      setFinished(true); // 마지막 카드 → 학습 완료
      return;
    }
    setIndex(index + 1);
    setRevealed(false);
  }

  // [카드 섞기]: 순서를 무작위로 바꾸고 첫 카드로 돌아감 (기록한 결과는 유지)
  function handleShuffle() {
    setOrder(shuffle(order));
    setIndex(0);
    setRevealed(false);
  }

  // [다시 학습]: 결과 요약 화면에서 처음부터 다시 시작 (기록은 새로 쌓임)
  function handleRestart() {
    setOrder(shuffle(order));
    setIndex(0);
    setRevealed(false);
    setResults({});
    setFinished(false);
  }

  // ---------- 학습 완료 요약 화면 ----------
  if (finished) {
    const skipped = total - correctCount - wrongCount; // 기록하지 않고 넘어간 카드
    return (
      <div className="study-card text-center">
        <h2 className="section-title">🎉 학습 완료!</h2>
        <p className="text-muted">{title} · 총 {total}개 카드</p>

        <div className="d-flex justify-content-center gap-4 my-4">
          <div>
            <div className="result-number text-success">{correctCount}</div>
            <div className="text-muted small">알아요</div>
          </div>
          <div>
            <div className="result-number text-danger">{wrongCount}</div>
            <div className="text-muted small">몰라요</div>
          </div>
          {skipped > 0 && (
            <div>
              <div className="result-number text-secondary">{skipped}</div>
              <div className="text-muted small">건너뜀</div>
            </div>
          )}
        </div>

        <div className="d-flex flex-wrap justify-content-center gap-2">
          <button className="btn btn-blue" onClick={handleRestart}>
            🔁 다시 학습
          </button>
          <button className="btn btn-outline-blue" onClick={() => onNavigate('wrong')}>
            오답 노트 보기
          </button>
          <button className="btn btn-outline-secondary" onClick={() => onNavigate('home')}>
            홈으로
          </button>
        </div>
      </div>
    );
  }

  // ---------- 카드 학습 화면 ----------
  return (
    <div>
      {/* 제목, 진행 상황 (예: 3 / 20), 섞기 */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
        <h2 className="section-title mb-0">{title}</h2>
        <div className="d-flex align-items-center gap-3">
          <span className="progress-text">
            {index + 1} / {total}
          </span>
          <button className="btn btn-outline-blue btn-sm" onClick={handleShuffle} disabled={total < 2}>
            🔀 카드 섞기
          </button>
        </div>
      </div>

      <div className="progress mb-3">
        <div className="progress-bar" style={{ width: `${((index + 1) / total) * 100}%` }} />
      </div>

      <div className="study-card text-center">
        {/* 앞면: 영어 단어 */}
        <div className="flash-english">{current.english}</div>

        {/* 뒷면: 한글 뜻 + 예문 (정답 확인 후에만 표시) */}
        {showBack ? (
          <div className="flash-back">
            <div className="flash-korean">{current.korean}</div>
            {current.example && <div className="word-example mt-2">“{current.example}”</div>}
          </div>
        ) : (
          <div className="flash-back text-muted">뜻을 떠올려 본 뒤 [정답 확인]을 눌러 보세요.</div>
        )}

        {/* 버튼 영역: 정답 확인 전 → [정답 확인], 확인 후 → [알아요] [몰라요] */}
        <div className="flash-actions">
          {!showBack && (
            <button className="btn btn-blue btn-lg px-5" onClick={() => setRevealed(true)}>
              정답 확인
            </button>
          )}

          {showBack && !hasAnswered && (
            <div className="d-flex justify-content-center gap-3">
              <button className="btn btn-success btn-lg px-4" onClick={() => handleAnswer(true)}>
                😊 알아요
              </button>
              <button className="btn btn-danger btn-lg px-4" onClick={() => handleAnswer(false)}>
                🤔 몰라요
              </button>
            </div>
          )}

          {hasAnswered && (
            <span className={answered ? 'badge bg-success fs-6' : 'badge bg-danger fs-6'}>
              {answered ? '✔ 알아요로 기록했어요' : '✖ 몰라요로 기록했어요 (오답 노트에 추가)'}
            </span>
          )}
        </div>
      </div>

      {/* 이전 / 다음 */}
      <div className="d-flex justify-content-between mt-3">
        <button className="btn btn-outline-secondary" onClick={movePrev} disabled={index === 0}>
          ← 이전 단어
        </button>
        <span className="text-muted small align-self-center">
          이번 학습: 알아요 {correctCount} · 몰라요 {wrongCount}
        </span>
        <button className="btn btn-outline-blue" onClick={moveNext}>
          {index === total - 1 ? '학습 완료' : '다음 단어 →'}
        </button>
      </div>
    </div>
  );
}

export default FlashCard;
