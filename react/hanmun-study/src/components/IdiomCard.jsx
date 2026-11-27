// ============================================================
// 역할: 사자성어 카드 한 장
//   - 위쪽: 사자성어와 독음 / 가운데: 글자별 음·뜻 / 아래: 의미·쉬운 설명·예문
// props
//   - idiom             : 사자성어 데이터 (parts: 글자별 음·뜻)
//   - memorized         : 암기 완료 여부
//   - onToggleMemorized : [암기 완료] 버튼을 눌렀을 때 호출
//   - actionLabel       : (선택) 버튼 글자. 기본값 '암기 완료'
// ============================================================
function IdiomCard({ idiom, memorized, onToggleMemorized, actionLabel = '암기 완료' }) {
  return (
    <article className={memorized ? 'idiom-card memorized' : 'idiom-card'}>
      <div className="idiom-head">
        <div>
          <div className="idiom-hanja">{idiom.idiom}</div>
          <div className="idiom-reading">{idiom.reading}</div>
        </div>
        <span className="badge level-badge">{idiom.level}</span>
      </div>

      {/* 글자별 음과 뜻 */}
      <ul className="idiom-parts">
        {idiom.parts.map((part, index) => (
          <li key={index}>
            <span className="part-char">{part.char}</span>
            <span className="part-info">
              {part.meaning} {part.sound}
            </span>
          </li>
        ))}
      </ul>

      <dl className="idiom-detail">
        <dt>의미</dt>
        <dd>{idiom.meaning}</dd>
        <dt>쉬운 설명</dt>
        <dd>{idiom.easy}</dd>
        <dt>예문</dt>
        <dd>{idiom.example}</dd>
      </dl>

      <button className={memorized ? 'btn btn-done' : 'btn btn-primary'} onClick={onToggleMemorized}>
        {memorized ? `✔ ${actionLabel} (누르면 취소)` : actionLabel}
      </button>
    </article>
  );
}

export default IdiomCard;
