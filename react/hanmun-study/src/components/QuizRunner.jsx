// ============================================================
// 역할: 여러 문제로 이루어진 퀴즈를 처음부터 끝까지 진행하는 부품
//   문제 풀이 → [다음 문제] → 마지막 문제 뒤 결과(점수) 화면 → [다시 풀기]
// props
//   - questions  : 문제 배열 (QuizCard 가 쓰는 모양)
//   - title      : 퀴즈 제목 (예: '한자 퀴즈')
//   - onComplete : (선택) 퀴즈를 끝냈을 때 호출 (맞힌 개수, 전체 개수)
//   - onRestart  : [다시 풀기] 를 눌렀을 때 호출 (부모가 새 문제를 만들어 줌)
// ※ 부모가 key 를 바꿔 주면 이 부품이 처음 상태로 다시 만들어집니다.
// ============================================================
import { useRef, useState } from 'react';
import QuizCard from './QuizCard';
import ProgressBar from './ProgressBar';

function QuizRunner({ questions, title, onComplete, onRestart }) {
  const [index, setIndex] = useState(0); // 지금 몇 번째 문제인지 (0부터)
  const [selected, setSelected] = useState({}); // { 문제 번호(index): 고른 보기 번호 }
  const [finished, setFinished] = useState(false); // 결과 화면을 보여 줄지
  const reported = useRef(false); // onComplete 를 한 번만 부르기 위한 표시

  if (questions.length === 0) {
    return <p className="empty-box">퀴즈로 만들 항목이 없어요. 필터를 바꿔 보세요.</p>;
  }

  const total = questions.length;
  const question = questions[index];
  const answered = selected[index] !== undefined;
  const score = questions.filter((q, i) => selected[i] === q.answer).length;

  function handleSelect(choice) {
    if (answered) return; // 한 문제에 한 번만 고를 수 있음
    setSelected({ ...selected, [index]: choice });
  }

  function handleNext() {
    if (index === total - 1) {
      setFinished(true);
      if (!reported.current) {
        reported.current = true;
        if (onComplete) onComplete(score, total);
      }
      return;
    }
    setIndex(index + 1);
  }

  // ---------- 결과 화면 ----------
  if (finished) {
    const percent = Math.round((score / total) * 100);
    return (
      <div className="panel quiz-result">
        <h2>🎉 {title} 결과</h2>
        <div className="result-score">
          <strong>{score}</strong> / {total}
        </div>
        <p className="muted">정답률 {percent}%</p>

        <ul className="result-list">
          {questions.map((q, i) => {
            const ok = selected[i] === q.answer;
            return (
              <li key={q.id} className={ok ? 'ok' : 'ng'}>
                <span className="mark">{ok ? '○' : '✕'}</span>
                <span className="result-passage">{q.passage}</span>
                <span className="muted">{q.options[q.answer]}</span>
              </li>
            );
          })}
        </ul>

        <button className="btn btn-primary" onClick={onRestart}>
          🔁 새 문제로 다시 풀기
        </button>
      </div>
    );
  }

  // ---------- 문제 풀이 화면 ----------
  return (
    <div>
      <ProgressBar value={((index + (answered ? 1 : 0)) / total) * 100} label={title} text={`${index + 1} / ${total}`} />
      <QuizCard question={question} selected={selected[index]} onSelect={handleSelect} number={index + 1} total={total} />
      <div className="quiz-actions">
        <span className="muted">맞힌 문제 {score}개</span>
        <button className="btn btn-primary" onClick={handleNext} disabled={!answered}>
          {index === total - 1 ? '결과 보기' : '다음 문제 →'}
        </button>
      </div>
    </div>
  );
}

export default QuizRunner;
