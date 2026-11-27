// ============================================================
// 역할: 학습 통계, 정답률, 오답 목록, 섞기 등 "계산"만 하는 함수 모음
// (화면 코드와 분리해 두면 컴포넌트가 짧고 읽기 쉬워집니다.)
// ============================================================

/** 오늘 날짜를 'YYYY-MM-DD' 글자로 만들기 (사용자 컴퓨터 시간 기준) */
export function getToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

/** 단어 한 개의 학습 기록 꺼내기 (아직 학습한 적 없으면 0 으로 채운 기본 기록) */
export function getRecord(records, wordId) {
  return (
    records[wordId] || { total: 0, correct: 0, wrong: 0, lastStudied: '', lastResult: '' }
  );
}

/**
 * 정답률(%) 계산
 * 정답률 = 정답 횟수 / 총 학습 횟수 × 100
 * 한 번도 학습하지 않았으면 계산할 수 없으므로 null
 */
export function calcRate(record) {
  if (record.total === 0) return null;
  return Math.round((record.correct / record.total) * 100);
}

/**
 * 메인 화면용 통계 계산
 *  - studied    : 학습한 단어 수 (한 번이라도 학습한 단어)
 *  - correct    : 정답 단어 수 (가장 최근 결과가 '알아요' 인 단어)
 *  - wrong      : 오답 단어 수 (가장 최근 결과가 '몰라요' 인 단어)  → 오답 노트 개수와 같음
 *  - todayRate  : 오늘의 학습 진행률 = 오늘 학습한 단어 수 / 전체 단어 수 × 100
 */
export function calcStats(words, records) {
  const today = getToday();
  let studied = 0;
  let correct = 0;
  let wrong = 0;
  let todayStudied = 0;

  words.forEach((word) => {
    const record = getRecord(records, word.id);
    if (record.total === 0) return; // 아직 학습 안 한 단어

    studied += 1;
    if (record.lastResult === 'correct') correct += 1;
    else wrong += 1;
    if (record.lastStudied === today) todayStudied += 1;
  });

  const total = words.length;
  const todayRate = total === 0 ? 0 : Math.round((todayStudied / total) * 100);

  return { total, studied, correct, wrong, todayStudied, todayRate };
}

/** 오답 노트에 들어갈 단어: 가장 최근 결과가 '몰라요' 인 단어 */
export function getWrongWords(words, records) {
  return words.filter((word) => getRecord(records, word.id).lastResult === 'wrong');
}

/** 예전에 틀렸지만 가장 최근에 다시 맞힌 단어 (오답에서 벗어난 단어) */
export function getRecoveredWords(words, records) {
  return words.filter((word) => {
    const record = getRecord(records, word.id);
    return record.wrong > 0 && record.lastResult === 'correct';
  });
}

/**
 * "오늘 학습하기" 에서 학습할 단어 id 목록
 * - 오늘 아직 학습하지 않은 단어를 먼저 보여 줍니다.
 * - 모두 학습했다면 복습을 위해 전체 단어를 보여 줍니다.
 */
export function getTodayStudyIds(words, records) {
  const today = getToday();
  const remaining = words.filter((word) => getRecord(records, word.id).lastStudied !== today);
  const target = remaining.length > 0 ? remaining : words;
  return target.map((word) => word.id);
}

/** 배열을 무작위로 섞은 "새 배열" 만들기 (Fisher-Yates 방식) */
export function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * 단어 등록/수정 입력값 검사
 * - 문제가 있으면 안내 문구(글자)를, 문제가 없으면 빈 글자('')를 돌려줍니다.
 * - ignoreId : 수정할 때는 "자기 자신"과는 중복 비교를 하지 않기 위한 id
 */
export function validateWord(words, data, ignoreId = null) {
  const english = data.english.trim();
  const korean = data.korean.trim();

  if (!english) return '영어 단어를 입력해 주세요.';
  if (!korean) return '한글 뜻을 입력해 주세요.';
  if (isDuplicate(words, english, ignoreId)) return `이미 등록된 단어입니다. (${english})`;
  return '';
}

/** 같은 영어 단어가 이미 있는지 확인 (대소문자 구분 안 함: Apple = apple) */
export function isDuplicate(words, english, ignoreId = null) {
  const target = english.trim().toLowerCase();
  if (!target) return false;
  return words.some((word) => word.id !== ignoreId && word.english.toLowerCase() === target);
}
