// ============================================================
// 역할: localStorage 에 데이터를 저장하고 읽어 오는 함수 모음 (화면과 상관없는 기능)
//
// 저장하는 데이터 두 가지
//   1) words   : 등록한 단어 목록
//      [{ id, english, korean, example }, ...]
//   2) records : 단어별 학습 기록 (key = 단어 id)
//      { 단어id: { total, correct, wrong, lastStudied, lastResult } }
//        - total      : 총 학습 횟수
//        - correct    : 정답(알아요) 횟수
//        - wrong      : 오답(몰라요) 횟수
//        - lastStudied: 마지막 학습 날짜 (예: '2026-11-26')
//        - lastResult : 가장 최근 결과 ('correct' | 'wrong')
//
// ※ localStorage 는 글자(문자열)만 저장할 수 있어서
//    저장할 때 JSON.stringify, 읽을 때 JSON.parse 를 사용합니다.
// ============================================================

const WORDS_KEY = 'word_study_words';
const RECORDS_KEY = 'word_study_records';

// 처음 실행했을 때(저장된 데이터가 없을 때) 등록되는 기본 단어 5개
const DEFAULT_WORDS = [
  { id: 'default-1', english: 'apple', korean: '사과', example: 'I eat an apple.' },
  { id: 'default-2', english: 'book', korean: '책', example: 'This is my book.' },
  { id: 'default-3', english: 'school', korean: '학교', example: 'I go to school.' },
  { id: 'default-4', english: 'computer', korean: '컴퓨터', example: 'I use a computer.' },
  { id: 'default-5', english: 'friend', korean: '친구', example: 'She is my friend.' },
];

/** 단어 목록 읽기. 저장된 값이 없으면(처음 실행) 기본 단어 5개를 돌려줍니다. */
export function loadWords() {
  try {
    const raw = localStorage.getItem(WORDS_KEY);
    if (raw === null) return DEFAULT_WORDS; // 처음 실행

    const saved = JSON.parse(raw);
    // 배열이 아니면(데이터가 깨졌으면) 기본값으로 시작 → 화면이 멈추지 않게 함
    return Array.isArray(saved) ? saved : DEFAULT_WORDS;
  } catch {
    return DEFAULT_WORDS;
  }
}

/** 단어 목록 저장 */
export function saveWords(words) {
  localStorage.setItem(WORDS_KEY, JSON.stringify(words));
}

/** 학습 기록 읽기. 없거나 깨졌으면 빈 객체 */
export function loadRecords() {
  try {
    const saved = JSON.parse(localStorage.getItem(RECORDS_KEY));
    const isObject = saved && typeof saved === 'object' && !Array.isArray(saved);
    return isObject ? saved : {};
  } catch {
    return {};
  }
}

/** 학습 기록 저장 */
export function saveRecords(records) {
  localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
}
