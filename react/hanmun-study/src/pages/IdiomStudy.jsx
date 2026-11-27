// ============================================================
// 역할: 사자성어 학습 페이지 (/idioms)
//   [학습 탭] 검색 + 난이도 필터 + 사자성어 카드 (독음, 글자별 음·뜻, 의미, 쉬운 설명, 예문)
//   [퀴즈 탭] 사자성어를 보고 알맞은 의미 고르기 (10문제)
// ============================================================
import { useMemo, useState } from 'react';
import { IDIOM_LIST } from '../data/idiomData';
import { useStudy } from '../context/StudyContext';
import { buildIdiomQuiz } from '../utils/studyUtils';
import IdiomCard from '../components/IdiomCard';
import QuizRunner from '../components/QuizRunner';
import ProgressBar from '../components/ProgressBar';

const LEVELS = ['전체', '기초', '보통', '심화'];

function IdiomStudy() {
  const { memorizedIdioms, toggleIdiom, addActivity } = useStudy();

  const [tab, setTab] = useState('study');
  const [level, setLevel] = useState('전체');
  const [keyword, setKeyword] = useState('');
  const [quizKey, setQuizKey] = useState(0);

  // 검색어 + 난이도 필터
  const filtered = useMemo(() => {
    const text = keyword.trim().toLowerCase();
    return IDIOM_LIST.filter((item) => {
      if (level !== '전체' && item.level !== level) return false;
      if (!text) return true;
      return (
        item.idiom.includes(text) ||
        item.reading.includes(text) ||
        item.meaning.toLowerCase().includes(text) ||
        item.easy.toLowerCase().includes(text)
      );
    });
  }, [level, keyword]);

  // 퀴즈 문제 (quizKey 가 바뀔 때마다 새로 섞어서 만듦)
  const quizQuestions = useMemo(
    () => buildIdiomQuiz(IDIOM_LIST, 10),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [quizKey]
  );

  return (
    <div className="page">
      <div className="page-head">
        <h1>사자성어</h1>
        <p className="muted">
          사자성어 {IDIOM_LIST.length}개 · 암기 완료 {memorizedIdioms.length}개
        </p>
      </div>
      <ProgressBar value={(memorizedIdioms.length / IDIOM_LIST.length) * 100} label="사자성어 암기 진행률" tone="green" />

      <div className="tabs" role="tablist">
        <button className={tab === 'study' ? 'tab active' : 'tab'} onClick={() => setTab('study')}>
          📖 사자성어 학습
        </button>
        <button className={tab === 'quiz' ? 'tab active' : 'tab'} onClick={() => setTab('quiz')}>
          ✏️ 의미 퀴즈
        </button>
      </div>

      {tab === 'quiz' ? (
        <div className="narrow">
          <QuizRunner
            key={quizKey}
            questions={quizQuestions}
            title="사자성어 퀴즈"
            onComplete={(score, total) => addActivity('quiz', `사자성어 퀴즈 ${score}/${total} 정답`)}
            onRestart={() => setQuizKey(quizKey + 1)}
          />
        </div>
      ) : (
        <>
          <div className="toolbar">
            <input
              type="search"
              className="search-input"
              placeholder="사자성어, 독음, 뜻으로 검색 (예: 일석이조, 노력)"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              aria-label="사자성어 검색"
            />
            <div className="seg">
              {LEVELS.map((name) => (
                <button key={name} className={level === name ? 'seg-btn active' : 'seg-btn'} onClick={() => setLevel(name)}>
                  {name}
                </button>
              ))}
            </div>
          </div>

          <p className="muted small result-count">검색 결과 {filtered.length}개</p>

          {filtered.length === 0 ? (
            <p className="empty-box">조건에 맞는 사자성어가 없어요. 검색어나 필터를 바꿔 보세요.</p>
          ) : (
            <div className="idiom-grid">
              {filtered.map((item) => (
                <IdiomCard
                  key={item.id}
                  idiom={item}
                  memorized={memorizedIdioms.includes(item.id)}
                  onToggleMemorized={() => toggleIdiom(item.id, `${item.idiom}(${item.reading})`)}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default IdiomStudy;
