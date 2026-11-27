// ============================================================
// 역할: 홈 페이지 (/)  - 학습 현황을 한눈에 보는 대시보드
//   - 오늘의 한자 / 오늘의 학습 목표(진행률)
//   - 전체 학습 단어 수, 학습 완료 단어 수 등 통계
//   - 시험 문제 풀이 현황, 최근 학습 기록
//   - 오늘의 추천 문제 (바로 풀어 볼 수 있음)
// ============================================================
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { HANJA_LIST } from '../data/hanjaData';
import { WORD_LIST } from '../data/wordData';
import { IDIOM_LIST } from '../data/idiomData';
import { QUIZ_BANK } from '../data/quizData';
import { EXAM_QUESTION_MAP } from '../data/examData';
import { useStudy } from '../context/StudyContext';
import { calcTodayProgress, formatDateTime, getTodayString, pickByDate } from '../utils/studyUtils';
import ProgressBar from '../components/ProgressBar';
import QuizCard from '../components/QuizCard';

// 기록 종류별 아이콘
const ACTIVITY_ICONS = { hanja: '字', word: '語', idiom: '成', quiz: '✏️', exam: '📝', today: '📅' };

function Home() {
  const { memorizedHanja, memorizedWords, memorizedIdioms, wrongNotes, examHistory, activities, today } = useStudy();
  const [pickedChoice, setPickedChoice] = useState(undefined); // 추천 문제에서 고른 보기

  const dateString = getTodayString();
  const todayHanja = useMemo(() => pickByDate(HANJA_LIST, 1, dateString)[0], [dateString]);
  const recommended = useMemo(() => pickByDate(QUIZ_BANK, 1, dateString)[0], [dateString]);

  const progress = calcTodayProgress(today);

  // ---------- 시험 현황 계산 ----------
  const examCount = examHistory.length;
  const bestScore = examCount ? Math.max(...examHistory.map((r) => r.score)) : null;
  const latest = examHistory[0]; // 가장 최근 결과가 맨 앞에 저장됩니다.
  const unsolvedWrong = Object.entries(wrongNotes).filter(
    ([id, note]) => EXAM_QUESTION_MAP[id] && !note.solved
  ).length;

  return (
    <div className="page">
      {/* 환영 영역 */}
      <section className="hero">
        <div>
          <p className="hero-sub">중학교 1학년 2학기 기말고사 대비</p>
          <h1>오늘도 한 걸음씩, 한문 실력을 키워 봐요</h1>
          <p className="hero-desc">한자 · 단어 · 사자성어를 익히고 모의고사로 실전을 연습하세요.</p>
          <div className="hero-actions">
            <Link className="btn btn-light" to="/today">
              📅 오늘의 학습 시작
            </Link>
            <Link className="btn btn-outline-light" to="/exam">
              📝 모의고사 풀기
            </Link>
          </div>
        </div>
      </section>

      <div className="home-grid">
        {/* 오늘의 한자 */}
        <section className="panel today-hanja">
          <h2 className="panel-title">오늘의 한자</h2>
          {todayHanja && (
            <>
              <div className="today-hanja-char">{todayHanja.hanja}</div>
              <div className="today-hanja-name">
                {todayHanja.meaning} <strong>{todayHanja.sound}</strong>
              </div>
              <div className="chip-row center">
                <span className="chip">{todayHanja.strokes}획</span>
                <span className="chip">부수 {todayHanja.radical}</span>
                <span className="chip">{todayHanja.level}</span>
              </div>
              <p className="muted center-text">
                {todayHanja.examples.join(' · ')}
              </p>
              <p className="center-text small">{todayHanja.desc}</p>
            </>
          )}
        </section>

        {/* 오늘의 학습 목표 */}
        <section className="panel">
          <h2 className="panel-title">오늘의 학습 목표</h2>
          <ProgressBar
            value={progress.percent}
            label={`진행률 (${progress.done} / ${progress.total})`}
            tone={progress.percent === 100 ? 'green' : 'blue'}
          />
          <ul className="goal-list">
            {progress.parts.map((part) => (
              <li key={part.key} className={part.done >= part.total ? 'done' : ''}>
                <span>{part.done >= part.total ? '✔' : '○'}</span>
                {part.label}
                <strong>
                  {Math.min(part.done, part.total)} / {part.total}
                </strong>
              </li>
            ))}
          </ul>
          <Link className="btn btn-primary" to="/today">
            {progress.percent === 100 ? '다시 보기' : '이어서 학습하기'}
          </Link>
        </section>

        {/* 통계 카드 */}
        <section className="stat-grid">
          <Link to="/words" className="stat-card">
            <span className="stat-label">전체 학습 단어 수</span>
            <strong className="stat-num">{WORD_LIST.length}</strong>
          </Link>
          <Link to="/words" className="stat-card accent">
            <span className="stat-label">학습 완료 단어 수</span>
            <strong className="stat-num">{memorizedWords.length}</strong>
          </Link>
          <Link to="/hanja" className="stat-card">
            <span className="stat-label">암기한 한자</span>
            <strong className="stat-num">
              {memorizedHanja.length}
              <small> / {HANJA_LIST.length}</small>
            </strong>
          </Link>
          <Link to="/idioms" className="stat-card">
            <span className="stat-label">암기한 사자성어</span>
            <strong className="stat-num">
              {memorizedIdioms.length}
              <small> / {IDIOM_LIST.length}</small>
            </strong>
          </Link>
        </section>

        {/* 시험 문제 풀이 현황 */}
        <section className="panel">
          <h2 className="panel-title">시험 문제 풀이 현황</h2>
          <ul className="info-grid two">
            <li>
              <span>응시 횟수</span>
              <strong>{examCount}회</strong>
            </li>
            <li>
              <span>최고 점수</span>
              <strong>{bestScore === null ? '-' : `${bestScore}점`}</strong>
            </li>
            <li>
              <span>최근 점수</span>
              <strong>{latest ? `${latest.score}점` : '-'}</strong>
            </li>
            <li>
              <span>미해결 오답</span>
              <strong className={unsolvedWrong > 0 ? 'text-ng' : ''}>{unsolvedWrong}개</strong>
            </li>
          </ul>
          <div className="btn-row">
            <Link className="btn btn-primary btn-small" to="/exam">
              모의고사
            </Link>
            <Link className="btn btn-ghost btn-small" to="/wrong">
              오답노트
            </Link>
            {latest && (
              <Link className="btn btn-ghost btn-small" to={`/exam/result/${latest.id}`}>
                최근 결과
              </Link>
            )}
          </div>
        </section>

        {/* 최근 학습 기록 */}
        <section className="panel">
          <h2 className="panel-title">최근 학습 기록</h2>
          {activities.length === 0 ? (
            <p className="empty-box small-box">아직 학습 기록이 없어요. 오늘의 학습을 시작해 보세요!</p>
          ) : (
            <ul className="activity-list">
              {activities.slice(0, 6).map((item) => (
                <li key={item.id}>
                  <span className="act-icon">{ACTIVITY_ICONS[item.type] || '•'}</span>
                  <span className="act-text">{item.text}</span>
                  <span className="muted small">{formatDateTime(item.at)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* 오늘의 추천 문제 */}
        <section className="panel wide">
          <h2 className="panel-title">오늘의 추천 문제</h2>
          {recommended && (
            <>
              <QuizCard question={recommended} selected={pickedChoice} onSelect={setPickedChoice} />
              <p className="muted small">
                더 많은 문제는 <Link to="/exam">시험 대비</Link>에서 풀어 볼 수 있어요.
              </p>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default Home;
