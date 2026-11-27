// ============================================================
// 역할: 한자 학습 카드 (앞면: 큰 한자 → 카드를 누르면 뒷면: 음·뜻·예시 단어)
// props
//   - hanja              : 한자 데이터 한 개
//   - memorized          : 암기 완료 여부
//   - onToggleMemorized  : [암기 완료] 버튼을 눌렀을 때 호출
//   - actionLabel        : (선택) 버튼 글자. 기본값 '암기 완료' (오늘의 학습에서는 '학습 완료')
// ※ 부모에서 key={hanja.id} 를 주어, 다른 한자로 넘어가면 항상 앞면부터 보이게 합니다.
// ============================================================
import { useState } from 'react';

function HanjaCard({ hanja, memorized, onToggleMemorized, actionLabel = '암기 완료' }) {
  const [flipped, setFlipped] = useState(false); // 뒷면을 보고 있는지

  // 키보드(Enter, Space)로도 카드를 뒤집을 수 있게 함
  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setFlipped(!flipped);
    }
  }

  return (
    <div className="hanja-card-wrap">
      <div
        className={flipped ? 'hanja-card back' : 'hanja-card front'}
        role="button"
        tabIndex={0}
        aria-label={flipped ? '카드 앞면으로 돌리기' : '카드를 눌러 음과 뜻 확인하기'}
        onClick={() => setFlipped(!flipped)}
        onKeyDown={handleKeyDown}
      >
        <span className={`badge level-${hanja.level}`}>{hanja.level}</span>
        {memorized && <span className="memorized-flag">✔ 암기 완료</span>}

        {!flipped ? (
          // ----- 앞면 -----
          <>
            <div className="hanja-big">{hanja.hanja}</div>
            <p className="card-hint">카드를 눌러 음과 뜻을 확인하세요</p>
          </>
        ) : (
          // ----- 뒷면 -----
          <>
            <div className="hanja-mid">{hanja.hanja}</div>
            <div className="hanja-answer">
              {hanja.meaning} <strong>{hanja.sound}</strong>
            </div>
            <div className="chip-row">
              <span className="chip">획수 {hanja.strokes}획</span>
              <span className="chip">부수 {hanja.radical}</span>
            </div>
            <div className="hanja-examples">
              {hanja.examples.map((example) => (
                <span key={example} className="example-chip">
                  {example}
                </span>
              ))}
            </div>
            <p className="hanja-desc">{hanja.desc}</p>
          </>
        )}
      </div>

      <button className={memorized ? 'btn btn-done' : 'btn btn-primary'} onClick={onToggleMemorized}>
        {memorized ? `✔ ${actionLabel} (누르면 취소)` : actionLabel}
      </button>
    </div>
  );
}

export default HanjaCard;
