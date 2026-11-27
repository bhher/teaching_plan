// ============================================================
// 역할: 날짜, 섞기, 퀴즈 만들기, 오늘의 학습 진행률 등 "계산"만 하는 함수 모음
// (화면 코드와 분리해 두면 컴포넌트가 짧고 읽기 쉬워집니다.)
// ============================================================
import { getHanjaLabel } from '../data/hanjaData';

// 오늘의 학습 목표 개수
export const TODAY_COUNTS = { hanja: 5, words: 5, idiom: 1, quiz: 5 };

/** 오늘 날짜를 'YYYY-MM-DD' 글자로 만들기 (사용자 컴퓨터 시간 기준) */
export function getTodayString() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

/** 날짜 글자('YYYY-MM-DD')를 "몇 번째 날"인 숫자로 바꾸기 (매일 1씩 늘어남) */
export function getDayNumber(dateString) {
  const [y, m, d] = dateString.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

/** ISO 시간 글자를 '11/26 10:30' 처럼 짧게 보여 주기 */
export function formatDateTime(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getMonth() + 1}/${date.getDate()} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** 초를 '12:05' 처럼 분:초 글자로 바꾸기 */
export function formatTime(totalSeconds) {
  const safe = Math.max(0, totalSeconds);
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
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
 * 날짜를 기준으로 "오늘 공부할 항목" 고르기
 *  - 같은 날에는 언제 열어도 같은 항목, 다음 날에는 다음 항목들이 나옵니다.
 *  - 목록 끝에 닿으면 처음으로 돌아갑니다.
 */
export function pickByDate(list, count, dateString) {
  if (list.length === 0) return [];
  const start = (getDayNumber(dateString) * count) % list.length;
  const size = Math.min(count, list.length);
  return Array.from({ length: size }, (_, i) => list[(start + i) % list.length]);
}

/** 정답 하나와 오답 후보들을 섞어서 보기 목록과 정답 번호를 만들기 */
function makeChoices(correct, wrongPool, count = 4) {
  const wrongs = shuffle(wrongPool.filter((item) => item !== correct)).slice(0, count - 1);
  const options = shuffle([correct, ...wrongs]);
  return { options, answer: options.indexOf(correct) };
}

/**
 * 한자 퀴즈 만들기: 한자를 보여 주고 음과 뜻 고르기
 *  - targetList : 문제로 낼 한자 목록
 *  - allList    : 보기(오답)를 뽑을 전체 한자 목록
 */
export function buildHanjaQuiz(targetList, allList, count = 10) {
  const allLabels = [...new Set(allList.map(getHanjaLabel))];
  return shuffle(targetList)
    .slice(0, count)
    .map((item) => {
      const label = getHanjaLabel(item);
      const { options, answer } = makeChoices(label, allLabels);
      return {
        id: `hq-${item.id}`,
        question: '다음 한자의 음과 뜻은?',
        passage: item.hanja,
        options,
        answer,
        explanation: `${item.hanja}은(는) "${label}"입니다. 예시 단어: ${item.examples.join(', ')}`,
      };
    });
}

/** 사자성어 퀴즈 만들기: 사자성어를 보여 주고 알맞은 의미 고르기 */
export function buildIdiomQuiz(idiomList, count = 10) {
  const allMeanings = idiomList.map((item) => item.meaning);
  return shuffle(idiomList)
    .slice(0, count)
    .map((item) => {
      const { options, answer } = makeChoices(item.meaning, allMeanings);
      return {
        id: `iq-${item.id}`,
        question: `'${item.idiom}(${item.reading})'의 의미로 알맞은 것은?`,
        passage: item.idiom,
        options,
        answer,
        explanation: `${item.idiom}(${item.reading}): ${item.easy}`,
      };
    });
}

/**
 * 오늘의 학습 진행률 계산
 *   today = { hanja: [id...], words: [id...], idiom: true/false, quiz: { 문제id: 고른번호 } }
 */
export function calcTodayProgress(today) {
  const parts = [
    { key: 'hanja', label: '오늘의 한자', done: today.hanja.length, total: TODAY_COUNTS.hanja },
    { key: 'words', label: '오늘의 단어', done: today.words.length, total: TODAY_COUNTS.words },
    { key: 'idiom', label: '오늘의 사자성어', done: today.idiom ? 1 : 0, total: TODAY_COUNTS.idiom },
    { key: 'quiz', label: '미니 퀴즈', done: Object.keys(today.quiz).length, total: TODAY_COUNTS.quiz },
  ];
  const done = parts.reduce((sum, part) => sum + Math.min(part.done, part.total), 0);
  const total = parts.reduce((sum, part) => sum + part.total, 0);
  return { parts, done, total, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
}
