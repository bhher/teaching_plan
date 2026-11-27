// ============================================================
// 역할: 한자 학습 페이지 (/hanja)
//   [학습 탭]
//     - 난이도 필터(사이드바) + 검색 + "암기 못 한 것만 보기"
//     - 카드 보기: 한 장씩 이전/다음, 카드를 눌러 음·뜻 확인, 암기 완료
//     - 목록 보기: 한자를 한눈에 보고, 누르면 카드 보기로 이동
//   [퀴즈 탭]
//     - 한자를 보고 음과 뜻 고르기 (현재 난이도 범위에서 10문제)
// ============================================================
import { useMemo, useState } from 'react';
import { HANJA_LIST, HANJA_LEVELS, getHanjaLabel } from '../data/hanjaData';
import { useStudy } from '../context/StudyContext';
import { buildHanjaQuiz } from '../utils/studyUtils';
import HanjaCard from '../components/HanjaCard';
import Sidebar from '../components/Sidebar';
import ProgressBar from '../components/ProgressBar';
import QuizRunner from '../components/QuizRunner';

function HanjaStudy() {
  const { memorizedHanja, toggleHanja, addActivity } = useStudy();

  const [tab, setTab] = useState('study'); // 'study' | 'quiz'
  const [view, setView] = useState('card'); // 'card' | 'list'
  const [level, setLevel] = useState('전체');
  const [keyword, setKeyword] = useState('');
  const [onlyTodo, setOnlyTodo] = useState(false); // 암기 못 한 것만
  const [index, setIndex] = useState(0); // 카드 보기에서 현재 위치
  const [quizKey, setQuizKey] = useState(0); // 바뀔 때마다 새 퀴즈 생성

  // ---------- 필터링: 난이도 + 검색어 + 암기 여부 ----------
  const filtered = useMemo(() => {
    const word = keyword.trim().toLowerCase();
    return HANJA_LIST.filter((item) => {
      if (level !== '전체' && item.level !== level) return false;
      if (onlyTodo && memorizedHanja.includes(item.id)) return false;
      if (!word) return true;
      // 한자, 음, 뜻, 예시 단어 중 하나라도 검색어를 포함하면 통과
      return (
        item.hanja.includes(word) ||
        item.sound.includes(word) ||
        item.meaning.includes(word) ||
        item.examples.some((example) => example.includes(word))
      );
    });
  }, [level, keyword, onlyTodo, memorizedHanja]);

  // 난이도 필터로 줄어든 목록에서 현재 위치가 벗어나지 않도록 보정
  const safeIndex = Math.min(index, Math.max(filtered.length - 1, 0));
  const current = filtered[safeIndex];

  // 사이드바 항목 (난이도별 개수)
  const levelItems = [
    { value: '전체', label: '전체', count: HANJA_LIST.length },
    ...HANJA_LEVELS.map((name) => ({
      value: name,
      label: name,
      count: HANJA_LIST.filter((item) => item.level === name).length,
    })),
  ];

  // ---------- 퀴즈 문제: 난이도 범위에서 만들기 ----------
  const quizQuestions = useMemo(() => {
    const pool = level === '전체' ? HANJA_LIST : HANJA_LIST.filter((item) => item.level === level);
    return buildHanjaQuiz(pool, HANJA_LIST, 10);
    // quizKey 가 바뀌면 새 문제를 만들기 위해 의존성에 포함
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level, quizKey]);

  // 필터를 바꾸면 처음 카드부터 보여 줌
  function changeLevel(value) {
    setLevel(value);
    setIndex(0);
  }
  function changeKeyword(value) {
    setKeyword(value);
    setIndex(0);
  }
  function changeOnlyTodo(checked) {
    setOnlyTodo(checked);
    setIndex(0);
  }

  const memorizedPercent = (memorizedHanja.length / HANJA_LIST.length) * 100;

  return (
    <div className="page">
      <div className="page-head">
        <h1>한자 학습</h1>
        <p className="muted">
          한자 {HANJA_LIST.length}자 · 암기 완료 {memorizedHanja.length}자
        </p>
      </div>
      <ProgressBar value={memorizedPercent} label="한자 암기 진행률" tone="green" />

      {/* 탭 */}
      <div className="tabs" role="tablist">
        <button className={tab === 'study' ? 'tab active' : 'tab'} onClick={() => setTab('study')}>
          📖 한자 학습
        </button>
        <button className={tab === 'quiz' ? 'tab active' : 'tab'} onClick={() => setTab('quiz')}>
          ✏️ 한자 퀴즈
        </button>
      </div>

      <div className="study-layout">
        <Sidebar title="난이도" items={levelItems} selected={level} onSelect={changeLevel}>
          {tab === 'study' && (
            <label className="check-label side-check">
              <input type="checkbox" checked={onlyTodo} onChange={(e) => changeOnlyTodo(e.target.checked)} />
              암기 못 한 것만 보기
            </label>
          )}
        </Sidebar>

        <section className="study-main">
          {tab === 'quiz' ? (
            <QuizRunner
              key={`${level}-${quizKey}`}
              questions={quizQuestions}
              title={`한자 퀴즈 (${level})`}
              onComplete={(score, total) => addActivity('quiz', `한자 퀴즈(${level}) ${score}/${total} 정답`)}
              onRestart={() => setQuizKey(quizKey + 1)}
            />
          ) : (
            <>
              {/* 검색 + 보기 방식 */}
              <div className="toolbar">
                <input
                  type="search"
                  className="search-input"
                  placeholder="한자, 음, 뜻, 예시 단어로 검색 (예: 배울, 학교)"
                  value={keyword}
                  onChange={(e) => changeKeyword(e.target.value)}
                  aria-label="한자 검색"
                />
                <div className="seg">
                  <button className={view === 'card' ? 'seg-btn active' : 'seg-btn'} onClick={() => setView('card')}>
                    카드 보기
                  </button>
                  <button className={view === 'list' ? 'seg-btn active' : 'seg-btn'} onClick={() => setView('list')}>
                    목록 보기
                  </button>
                </div>
              </div>

              {filtered.length === 0 ? (
                <p className="empty-box">
                  {onlyTodo && !keyword && level === '전체'
                    ? '🎉 모든 한자를 암기했어요!'
                    : '조건에 맞는 한자가 없어요. 검색어나 필터를 바꿔 보세요.'}
                </p>
              ) : view === 'card' ? (
                <div>
                  {/* key 를 한자 id 로 주어, 다른 한자로 넘어가면 카드가 항상 앞면부터 시작 */}
                  <HanjaCard
                    key={current.id}
                    hanja={current}
                    memorized={memorizedHanja.includes(current.id)}
                    onToggleMemorized={() => toggleHanja(current.id, `${current.hanja}(${getHanjaLabel(current)})`)}
                  />
                  <div className="pager">
                    <button
                      className="btn btn-ghost"
                      onClick={() => setIndex(safeIndex - 1)}
                      disabled={safeIndex === 0}
                    >
                      ← 이전
                    </button>
                    <span className="pager-text">
                      {safeIndex + 1} / {filtered.length}
                    </span>
                    <button
                      className="btn btn-ghost"
                      onClick={() => setIndex(safeIndex + 1)}
                      disabled={safeIndex === filtered.length - 1}
                    >
                      다음 →
                    </button>
                  </div>
                </div>
              ) : (
                <div className="hanja-grid">
                  {filtered.map((item, i) => (
                    <button
                      key={item.id}
                      className={memorizedHanja.includes(item.id) ? 'hanja-tile done' : 'hanja-tile'}
                      onClick={() => {
                        setIndex(i);
                        setView('card');
                      }}
                      title={`${getHanjaLabel(item)}`}
                    >
                      <span className="tile-hanja">{item.hanja}</span>
                      <span className="tile-label">{getHanjaLabel(item)}</span>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default HanjaStudy;
