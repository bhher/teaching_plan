// ============================================================
// 역할: 시험 채점에 관한 함수 모음
//
//  - 객관식 : 고른 보기 번호와 정답 번호를 비교합니다.
//  - 주관식 : 공백, 마침표 같은 "불필요한 입력 차이"를 없앤 뒤 정답과 비교합니다.
//             문장으로 쓰는 답은 정답 목록(answers)과 같거나, 핵심 낱말 묶음(keywords)이 모두 들어 있으면 정답으로 인정합니다.
// ============================================================

// 보기 번호 표시 (0 → ①, 1 → ②, ...)
export const CIRCLED_NUMBERS = ['①', '②', '③', '④', '⑤'];

/**
 * 입력한 글자를 비교하기 좋게 다듬기
 *  - 글자 모양을 통일(normalize), 영어는 소문자로
 *  - 공백(스페이스, 탭, 전각 공백)과 문장 부호(. , ! ? ~ · 따옴표 괄호 등) 제거
 *  예) ' 溫故 知新. ' → '溫故知新'
 */
export function normalizeAnswer(text) {
  return String(text ?? '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\s.,!?~·:;'"“”‘’()[\]{}<>\-_/\\]/g, '');
}

/** 답을 입력(선택)했는지 확인 */
export function isAnswered(question, value) {
  if (question.type === 'choice') return typeof value === 'number';
  return normalizeAnswer(value) !== '';
}

/** 한 문제 채점: 맞으면 true */
export function checkAnswer(question, value) {
  if (!isAnswered(question, value)) return false;

  // 객관식: 번호 비교
  if (question.type === 'choice') return value === question.answer;

  // 주관식 1) 정답 목록 중 하나와 똑같은가?
  const input = normalizeAnswer(value);
  if (question.answers.some((answer) => normalizeAnswer(answer) === input)) return true;

  // 주관식 2) 핵심 낱말 묶음이 모두 들어 있는가? (묶음마다 낱말 하나 이상)
  if (question.keywords && question.keywords.length > 0) {
    return question.keywords.every((group) => group.some((word) => input.includes(normalizeAnswer(word))));
  }
  return false;
}

/** 문제의 대표 정답을 글자로 (결과 화면, 오답노트에서 사용) */
export function getCorrectAnswerText(question) {
  if (question.type === 'choice') return `${CIRCLED_NUMBERS[question.answer]} ${question.options[question.answer]}`;
  return question.answerText;
}

/** 학생이 낸 답을 글자로 (결과 화면, 오답노트에서 사용) */
export function getUserAnswerText(question, value) {
  if (!isAnswered(question, value)) return '(미응답)';
  if (question.type === 'choice') return `${CIRCLED_NUMBERS[value]} ${question.options[value]}`;
  return String(value).trim();
}

/** 문제 종류 이름 (객관식 4지선다형 / 5지선다형 / 주관식) */
export function getQuestionFormat(question) {
  if (question.type === 'short') return '주관식';
  return `객관식 ${question.options.length}지선다형`;
}

/**
 * 시험 전체 채점
 *   questions : 시험 문제 배열
 *   answers   : { 문제id: 고른 번호 또는 입력한 글자 }
 *   meta      : { examTitle, limitMin, usedSec }
 * 돌려주는 값: 점수, 맞힌/틀린/미응답 개수, 정답률, 문제별 채점 결과(details)
 */
export function gradeExam(questions, answers, meta) {
  const details = questions.map((question) => {
    const value = answers[question.id];
    const answered = isAnswered(question, value);
    const isCorrect = answered && checkAnswer(question, value);
    return {
      questionId: question.id,
      userAnswer: answered ? value : null,
      answered,
      isCorrect,
      earned: isCorrect ? question.points : 0,
    };
  });

  const total = questions.length;
  const correctCount = details.filter((d) => d.isCorrect).length;
  const unansweredCount = details.filter((d) => !d.answered).length;

  return {
    id: `r${Date.now()}`,
    examTitle: meta.examTitle,
    takenAt: new Date().toISOString(),
    limitMin: meta.limitMin,
    usedSec: meta.usedSec,
    score: details.reduce((sum, d) => sum + d.earned, 0),
    totalPoints: questions.reduce((sum, q) => sum + q.points, 0),
    totalCount: total,
    correctCount,
    wrongCount: total - correctCount, // 미응답도 틀린 문제로 셉니다.
    unansweredCount,
    rate: total === 0 ? 0 : Math.round((correctCount / total) * 100),
    details,
  };
}
