// ============================================================
// 역할: 오답노트 페이지 (/wrong)
//   - 시험에서 틀린 문제가 자동으로 모입니다. (localStorage 에 저장되어 새로고침해도 유지)
//   - 문제마다 정답 확인 / 해설 확인 / 다시 풀기 / 해결 체크 / 누적 오답 횟수
//   - 필터: 전체 / 미해결 / 해결
// ============================================================
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EXAM_QUESTION_MAP } from '../data/examData';
import { useStudy } from '../context/StudyContext';
import WrongAnswerCard from '../components/WrongAnswerCard';
import ProgressBar from '../components/ProgressBar';

function WrongAnswer() {
  const { wrongNotes, setWrongSolved } = useStudy();
  const [filter, setFilter] = useState('unsolved'); // 'all' | 'unsolved' | 'solved'

  // { 문제id: note } → [{ question, note }] 로 바꾸고 최근에 틀린 순으로 정렬
  const entries = Object.entries(wrongNotes)
    .map(([questionId, note]) => ({ question: EXAM_QUESTION_MAP[questionId], note }))
    .filter((entry) => entry.question) // 문제 데이터가 사라진 기록은 제외
    .sort((a, b) => new Date(b.note.lastWrongAt) - new Date(a.note.lastWrongAt));

  const total = entries.length;
  const solvedCount = entries.filter((entry) => entry.note.solved).length;
  const unsolvedCount = total - solvedCount;

  const visible = entries.filter((entry) => {
    if (filter === 'unsolved') return !entry.note.solved;
    if (filter === 'solved') return entry.note.solved;
    return true;
  });

  return (
    <div className="page">
      <div className="page-head">
        <h1>오답노트</h1>
        <p className="muted">틀린 문제를 다시 풀고, 해결하면 체크해 보세요.</p>
      </div>

      {total === 0 ? (
        <div className="empty-box">
          <p>아직 오답이 없어요. 모의고사를 풀면 틀린 문제가 여기에 자동으로 저장돼요.</p>
          <Link className="btn btn-primary" to="/exam">
            모의고사 풀러 가기
          </Link>
        </div>
      ) : (
        <>
          <section className="panel">
            <ul className="info-grid">
              <li>
                <span>전체 오답</span>
                <strong>{total}개</strong>
              </li>
              <li>
                <span>미해결</span>
                <strong className="text-ng">{unsolvedCount}개</strong>
              </li>
              <li>
                <span>해결</span>
                <strong className="text-ok">{solvedCount}개</strong>
              </li>
            </ul>
            <ProgressBar value={(solvedCount / total) * 100} label="오답 해결 진행률" tone="green" />
          </section>

          <div className="toolbar">
            <div className="seg">
              <button className={filter === 'unsolved' ? 'seg-btn active' : 'seg-btn'} onClick={() => setFilter('unsolved')}>
                미해결 {unsolvedCount}
              </button>
              <button className={filter === 'solved' ? 'seg-btn active' : 'seg-btn'} onClick={() => setFilter('solved')}>
                해결 {solvedCount}
              </button>
              <button className={filter === 'all' ? 'seg-btn active' : 'seg-btn'} onClick={() => setFilter('all')}>
                전체 {total}
              </button>
            </div>
          </div>

          {visible.length === 0 ? (
            <p className="empty-box">
              {filter === 'unsolved' ? '🎉 미해결 오답이 없어요. 모두 해결했어요!' : '해당하는 오답이 없어요.'}
            </p>
          ) : (
            <div className="wrong-list">
              {visible.map(({ question, note }) => (
                <WrongAnswerCard
                  key={question.id}
                  question={question}
                  note={note}
                  onSolvedChange={(solved) => setWrongSolved(question.id, solved)}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default WrongAnswer;
