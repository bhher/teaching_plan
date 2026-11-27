// ============================================================
// 역할: 한자어 단어 카드 한 장
// props
//   - word               : 단어 데이터
//   - hideMeaning        : true 면 뜻을 가리고 [뜻 확인] 버튼을 보여 줌 (암기 연습용)
//   - memorized, favorite: 암기 완료 / 즐겨찾기 여부
//   - onToggleMemorized, onToggleFavorite, onDetail : 각 버튼을 눌렀을 때 호출
// ※ 뜻이 보이는지(revealed)는 이 카드 안에서만 쓰는 값이라 카드가 직접 가집니다.
// ============================================================
import { useState } from 'react';

function WordCard({
  word,
  hideMeaning,
  memorized,
  favorite,
  onToggleMemorized,
  onToggleFavorite,
  onDetail, // 없으면 [상세 보기] 버튼을 보여 주지 않음
  actionLabel = '암기 완료',
}) {
  const [revealed, setRevealed] = useState(false); // [뜻 확인]을 눌렀는지
  const showMeaning = !hideMeaning || revealed; // 뜻을 보여 줄지

  return (
    <article className={memorized ? 'word-card memorized' : 'word-card'}>
      <div className="word-top">
        <span className="badge level-badge">{word.level}</span>
        <span className="badge cat-badge">{word.category}</span>
        <button
          className={favorite ? 'icon-btn star on' : 'icon-btn star'}
          onClick={onToggleFavorite}
          aria-label={favorite ? '즐겨찾기 해제' : '즐겨찾기 추가'}
          title="즐겨찾기"
        >
          {favorite ? '★' : '☆'}
        </button>
      </div>

      <div className="word-hanja">{word.word}</div>

      {showMeaning ? (
        <div className="word-info">
          <div className="word-reading">{word.reading}</div>
          <p className="word-meaning">{word.meaning}</p>
          {hideMeaning && (
            <button className="link-btn" onClick={() => setRevealed(false)}>
              다시 가리기
            </button>
          )}
        </div>
      ) : (
        <div className="word-info">
          <button className="btn btn-ghost" onClick={() => setRevealed(true)}>
            👀 뜻 확인
          </button>
        </div>
      )}

      <div className="word-actions">
        {onDetail && (
          <button className="btn btn-small btn-ghost" onClick={onDetail}>
            상세 보기
          </button>
        )}
        <button className={memorized ? 'btn btn-small btn-done' : 'btn btn-small btn-primary'} onClick={onToggleMemorized}>
          {memorized ? `✔ ${actionLabel}` : actionLabel}
        </button>
      </div>
    </article>
  );
}

export default WordCard;
