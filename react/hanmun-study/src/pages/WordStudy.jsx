// ============================================================
// 역할: 한자어 단어 학습 페이지 (/words)
//   - 카테고리 필터(사이드바) + 즐겨찾기 모아 보기 + 검색
//   - "뜻 가리기" 스위치: 뜻을 가리고 [뜻 확인]으로 스스로 점검
//   - 카드에서 암기 완료 / 즐겨찾기 / 상세 보기(팝업)
// ============================================================
import { useCallback, useMemo, useState } from 'react';
import { WORD_LIST, WORD_CATEGORIES } from '../data/wordData';
import { useStudy } from '../context/StudyContext';
import WordCard from '../components/WordCard';
import Sidebar from '../components/Sidebar';
import Modal from '../components/Modal';
import ProgressBar from '../components/ProgressBar';

const FAVORITE_KEY = '__favorite__'; // 사이드바의 "즐겨찾기" 항목을 구분하는 값

function WordStudy() {
  const { memorizedWords, favoriteWords, toggleWord, toggleFavoriteWord } = useStudy();

  const [category, setCategory] = useState('전체');
  const [keyword, setKeyword] = useState('');
  const [hideMeaning, setHideMeaning] = useState(false);
  const [hideVersion, setHideVersion] = useState(0); // 가리기를 켜고 끌 때마다 카드를 새로 만들어 "뜻 확인" 상태를 초기화
  const [onlyTodo, setOnlyTodo] = useState(false);
  const [detailId, setDetailId] = useState(null); // 상세 팝업으로 보고 있는 단어 id

  // ---------- 필터링 ----------
  const filtered = useMemo(() => {
    const text = keyword.trim().toLowerCase();
    return WORD_LIST.filter((item) => {
      if (category === FAVORITE_KEY && !favoriteWords.includes(item.id)) return false;
      if (category !== '전체' && category !== FAVORITE_KEY && item.category !== category) return false;
      if (onlyTodo && memorizedWords.includes(item.id)) return false;
      if (!text) return true;
      return (
        item.word.includes(text) ||
        item.reading.includes(text) ||
        item.meaning.toLowerCase().includes(text) ||
        item.example.toLowerCase().includes(text)
      );
    });
  }, [category, keyword, onlyTodo, favoriteWords, memorizedWords]);

  // 사이드바 항목
  const categoryItems = [
    { value: '전체', label: '전체', count: WORD_LIST.length },
    ...WORD_CATEGORIES.map((name) => ({
      value: name,
      label: name,
      count: WORD_LIST.filter((item) => item.category === name).length,
    })),
    { value: FAVORITE_KEY, label: '★ 즐겨찾기', count: favoriteWords.length },
  ];

  function toggleHide() {
    setHideMeaning(!hideMeaning);
    setHideVersion(hideVersion + 1);
  }

  const closeDetail = useCallback(() => setDetailId(null), []);
  const detail = detailId ? WORD_LIST.find((item) => item.id === detailId) : null;

  return (
    <div className="page">
      <div className="page-head">
        <h1>단어 학습</h1>
        <p className="muted">
          전체 단어 {WORD_LIST.length}개 · 암기 완료 {memorizedWords.length}개 · 즐겨찾기 {favoriteWords.length}개
        </p>
      </div>
      <ProgressBar value={(memorizedWords.length / WORD_LIST.length) * 100} label="단어 암기 진행률" tone="green" />

      <div className="study-layout">
        <Sidebar title="카테고리" items={categoryItems} selected={category} onSelect={setCategory}>
          <label className="check-label side-check">
            <input type="checkbox" checked={onlyTodo} onChange={(e) => setOnlyTodo(e.target.checked)} />
            암기 못 한 것만 보기
          </label>
        </Sidebar>

        <section className="study-main">
          <div className="toolbar">
            <input
              type="search"
              className="search-input"
              placeholder="단어, 독음, 뜻으로 검색 (예: 학교, 가족)"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              aria-label="단어 검색"
            />
            <label className={hideMeaning ? 'switch on' : 'switch'}>
              <input type="checkbox" checked={hideMeaning} onChange={toggleHide} />
              <span className="switch-track">
                <span className="switch-knob" />
              </span>
              뜻 가리기
            </label>
          </div>

          <p className="muted small result-count">검색 결과 {filtered.length}개</p>

          {filtered.length === 0 ? (
            <p className="empty-box">
              {category === FAVORITE_KEY
                ? '즐겨찾기한 단어가 없어요. 카드의 ☆ 를 눌러 추가해 보세요.'
                : '조건에 맞는 단어가 없어요. 검색어나 필터를 바꿔 보세요.'}
            </p>
          ) : (
            <div className="word-grid">
              {filtered.map((item) => (
                <WordCard
                  key={`${item.id}-${hideVersion}`}
                  word={item}
                  hideMeaning={hideMeaning}
                  memorized={memorizedWords.includes(item.id)}
                  favorite={favoriteWords.includes(item.id)}
                  onToggleMemorized={() => toggleWord(item.id, `${item.word}(${item.reading})`)}
                  onToggleFavorite={() => toggleFavoriteWord(item.id)}
                  onDetail={() => setDetailId(item.id)}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* 상세 보기 팝업 */}
      {detail && (
        <Modal
          title="단어 상세"
          onClose={closeDetail}
          footer={
            <>
              <button className="btn btn-ghost" onClick={() => toggleFavoriteWord(detail.id)}>
                {favoriteWords.includes(detail.id) ? '★ 즐겨찾기 해제' : '☆ 즐겨찾기'}
              </button>
              <button
                className={memorizedWords.includes(detail.id) ? 'btn btn-done' : 'btn btn-primary'}
                onClick={() => toggleWord(detail.id, `${detail.word}(${detail.reading})`)}
              >
                {memorizedWords.includes(detail.id) ? '✔ 암기 완료' : '암기 완료'}
              </button>
            </>
          }
        >
          <div className="detail-top">
            <div className="detail-word">{detail.word}</div>
            <div className="detail-reading">{detail.reading}</div>
            <div className="chip-row center">
              <span className="chip">{detail.category}</span>
              <span className="chip">{detail.level}</span>
            </div>
          </div>

          {/* 글자별 음과 뜻 */}
          <ul className="idiom-parts">
            {detail.parts.map((part, index) => (
              <li key={index}>
                <span className="part-char">{part.char}</span>
                <span className="part-info">
                  {part.meaning} {part.sound}
                </span>
              </li>
            ))}
          </ul>

          <dl className="idiom-detail">
            <dt>뜻</dt>
            <dd>{detail.meaning}</dd>
            <dt>쉬운 설명</dt>
            <dd>{detail.easy}</dd>
            <dt>예문</dt>
            <dd>{detail.example}</dd>
          </dl>
        </Modal>
      )}
    </div>
  );
}

export default WordStudy;
