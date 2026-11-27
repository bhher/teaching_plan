// ============================================================
// 역할: 오늘의 학습 페이지 (/today)
//   오늘의 한자 5개 + 오늘의 단어 5개 + 오늘의 사자성어 1개 + 미니 퀴즈 5문제
//   - 날짜를 기준으로 항목이 정해져서, 같은 날에는 언제 열어도 같은 학습 내용이 나옵니다.
//   - 항목을 끝낼 때마다 진행률이 올라가고, 기록은 localStorage 에 저장됩니다.
//   - 날짜가 바뀌면 진행 상황이 새로 시작됩니다.
// ============================================================
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { HANJA_LIST, getHanjaLabel } from '../data/hanjaData';
import { WORD_LIST } from '../data/wordData';
import { IDIOM_LIST } from '../data/idiomData';
import { QUIZ_BANK } from '../data/quizData';
import { useStudy } from '../context/StudyContext';
import { TODAY_COUNTS, calcTodayProgress, getTodayString, pickByDate } from '../utils/studyUtils';
import HanjaCard from '../components/HanjaCard';
import WordCard from '../components/WordCard';
import IdiomCard from '../components/IdiomCard';
import QuizCard from '../components/QuizCard';
import ProgressBar from '../components/ProgressBar';

function Today() {
  const {
    today,
    favoriteWords,
    toggleFavoriteWord,
    toggleTodayHanja,
    toggleTodayWord,
    toggleTodayIdiom,
    answerTodayQuiz,
  } = useStudy();

  // 오늘 날짜로 항목 고르기 (날짜가 같으면 결과도 같음)
  const dateString = getTodayString();
  const hanjaList = useMemo(() => pickByDate(HANJA_LIST, TODAY_COUNTS.hanja, dateString), [dateString]);
  const wordList = useMemo(() => pickByDate(WORD_LIST, TODAY_COUNTS.words, dateString), [dateString]);
  const idiom = useMemo(() => pickByDate(IDIOM_LIST, TODAY_COUNTS.idiom, dateString)[0], [dateString]);
  const quizList = useMemo(() => pickByDate(QUIZ_BANK, TODAY_COUNTS.quiz, dateString), [dateString]);

  const progress = calcTodayProgress(today);
  const quizCorrect = quizList.filter((q) => today.quiz[q.id] === q.answer).length;
  const quizDone = Object.keys(today.quiz).length;

  return (
    <div className="page">
      <div className="page-head">
        <h1>오늘의 학습</h1>
        <p className="muted">{dateString} · 한자 5개, 단어 5개, 사자성어 1개, 미니 퀴즈 5문제</p>
      </div>

      {/* 전체 진행률 */}
      <section className="panel">
        <ProgressBar
          value={progress.percent}
          label={`오늘의 학습 진행률 (${progress.done} / ${progress.total})`}
          tone={progress.percent === 100 ? 'green' : 'blue'}
        />
        <ul className="today-steps">
          {progress.parts.map((part) => (
            <li key={part.key} className={part.done >= part.total ? 'done' : ''}>
              <span>{part.done >= part.total ? '✔' : '○'}</span> {part.label}{' '}
              <strong>
                {Math.min(part.done, part.total)}/{part.total}
              </strong>
            </li>
          ))}
        </ul>
        {progress.percent === 100 && (
          <p className="success-banner">🎉 오늘의 학습을 모두 마쳤어요! 정말 잘했어요.</p>
        )}
      </section>

      {/* 1. 오늘의 한자 */}
      <section className="today-section">
        <h2>① 오늘의 한자 ({today.hanja.length}/{TODAY_COUNTS.hanja})</h2>
        <p className="muted small">카드를 눌러 음과 뜻을 확인한 뒤 [학습 완료]를 눌러 주세요.</p>
        <div className="today-grid">
          {hanjaList.map((item) => (
            <HanjaCard
              key={item.id}
              hanja={item}
              memorized={today.hanja.includes(item.id)}
              actionLabel="학습 완료"
              onToggleMemorized={() => toggleTodayHanja(item.id, `${item.hanja}(${getHanjaLabel(item)})`)}
            />
          ))}
        </div>
      </section>

      {/* 2. 오늘의 단어 */}
      <section className="today-section">
        <h2>② 오늘의 단어 ({today.words.length}/{TODAY_COUNTS.words})</h2>
        <p className="muted small">뜻을 떠올려 본 뒤 [뜻 확인]으로 맞춰 보고 [학습 완료]를 눌러 주세요.</p>
        <div className="word-grid">
          {wordList.map((item) => (
            <WordCard
              key={item.id}
              word={item}
              hideMeaning
              memorized={today.words.includes(item.id)}
              favorite={favoriteWords.includes(item.id)}
              actionLabel="학습 완료"
              onToggleMemorized={() => toggleTodayWord(item.id, `${item.word}(${item.reading})`)}
              onToggleFavorite={() => toggleFavoriteWord(item.id)}
            />
          ))}
        </div>
      </section>

      {/* 3. 오늘의 사자성어 */}
      <section className="today-section">
        <h2>③ 오늘의 사자성어 ({today.idiom ? 1 : 0}/{TODAY_COUNTS.idiom})</h2>
        {idiom && (
          <div className="narrow">
            <IdiomCard
              idiom={idiom}
              memorized={today.idiom}
              actionLabel="학습 완료"
              onToggleMemorized={() => toggleTodayIdiom(`${idiom.idiom}(${idiom.reading})`)}
            />
          </div>
        )}
      </section>

      {/* 4. 미니 퀴즈 */}
      <section className="today-section">
        <h2>④ 미니 퀴즈 ({quizDone}/{TODAY_COUNTS.quiz})</h2>
        <p className="muted small">
          {quizDone === quizList.length
            ? `퀴즈 완료! ${quizList.length}문제 중 ${quizCorrect}문제를 맞혔어요.`
            : '보기를 눌러 정답을 맞혀 보세요. 한 번 고른 답은 바꿀 수 없어요.'}
        </p>
        <div className="quiz-list">
          {quizList.map((q, i) => (
            <QuizCard
              key={q.id}
              question={q}
              number={i + 1}
              total={quizList.length}
              selected={today.quiz[q.id]}
              onSelect={(choice) => answerTodayQuiz(q.id, choice)}
            />
          ))}
        </div>
      </section>

      <p className="center-text">
        <Link className="btn btn-ghost" to="/">
          ← 홈으로
        </Link>
      </p>
    </div>
  );
}

export default Today;
