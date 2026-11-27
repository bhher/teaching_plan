// ============================================================
// 역할: 여러 화면이 함께 쓰는 "학습 기록"을 한곳에서 관리합니다. (전역 상태)
//
//  저장하는 기록 (모두 localStorage 에 저장 → 새로고침해도 유지)
//   - memorizedHanja / memorizedWords / memorizedIdioms : 암기 완료한 항목의 id 목록
//   - favoriteWords : 즐겨찾기한 단어 id 목록
//   - wrongNotes    : 오답노트 { 문제id: { count, solved, lastWrongAt } }
//   - examHistory   : 시험 결과 목록 (최근 20회)
//   - activities    : 최근 학습 기록 (최근 30개)
//   - today         : 오늘의 학습 진행 상황 (날짜가 바뀌면 자동으로 새로 시작)
//
//  사용법: 어느 컴포넌트에서든
//     const { memorizedHanja, toggleHanja } = useStudy();
// ============================================================
import { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { getTodayString } from '../utils/studyUtils';

const StudyContext = createContext(null);

const isArray = (value) => Array.isArray(value);
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

// 오늘의 학습 처음 상태
function createToday() {
  return { date: getTodayString(), hanja: [], words: [], idiom: false, quiz: {} };
}
const isTodayShape = (value) => isObject(value) && isArray(value.hanja) && isArray(value.words) && isObject(value.quiz);

// 목록에 id 가 있으면 빼고, 없으면 더한 "새 배열"
function toggleInList(list, id) {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

export function StudyProvider({ children }) {
  const [memorizedHanja, setMemorizedHanja] = useLocalStorage('hanmun_memorized_hanja', [], isArray);
  const [memorizedWords, setMemorizedWords] = useLocalStorage('hanmun_memorized_words', [], isArray);
  const [memorizedIdioms, setMemorizedIdioms] = useLocalStorage('hanmun_memorized_idioms', [], isArray);
  const [favoriteWords, setFavoriteWords] = useLocalStorage('hanmun_favorite_words', [], isArray);
  const [wrongNotes, setWrongNotes] = useLocalStorage('hanmun_wrong_notes', {}, isObject);
  const [examHistory, setExamHistory] = useLocalStorage('hanmun_exam_history', [], isArray);
  const [activities, setActivities] = useLocalStorage('hanmun_activities', [], isArray);
  const [todayRaw, setTodayRaw] = useLocalStorage('hanmun_today', createToday(), isTodayShape);

  // 저장된 오늘의 학습이 어제 것이면 새로 시작
  const today = todayRaw.date === getTodayString() ? todayRaw : createToday();

  // ---------- 최근 학습 기록 ----------
  function addActivity(type, text) {
    const item = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, type, text, at: new Date().toISOString() };
    setActivities((prev) => [item, ...prev].slice(0, 30));
  }

  // ---------- 암기 완료 / 즐겨찾기 ----------
  // label : 기록에 남길 이름 (예: '學(배울 학)')
  function toggleHanja(id, label) {
    if (!memorizedHanja.includes(id)) addActivity('hanja', `한자 ${label} 암기 완료`);
    setMemorizedHanja(toggleInList(memorizedHanja, id));
  }

  function toggleWord(id, label) {
    if (!memorizedWords.includes(id)) addActivity('word', `단어 ${label} 암기 완료`);
    setMemorizedWords(toggleInList(memorizedWords, id));
  }

  function toggleIdiom(id, label) {
    if (!memorizedIdioms.includes(id)) addActivity('idiom', `사자성어 ${label} 암기 완료`);
    setMemorizedIdioms(toggleInList(memorizedIdioms, id));
  }

  function toggleFavoriteWord(id) {
    setFavoriteWords(toggleInList(favoriteWords, id));
  }

  // ---------- 시험 결과 저장 + 오답노트 자동 저장 ----------
  function submitExamResult(result) {
    setExamHistory((prev) => [result, ...prev].slice(0, 20));

    setWrongNotes((prev) => {
      const next = { ...prev };
      result.details.forEach((detail) => {
        const old = next[detail.questionId];
        if (detail.isCorrect) {
          // 예전에 틀렸던 문제를 이번에 맞혔다면 "해결"로 표시
          if (old) next[detail.questionId] = { ...old, solved: true };
        } else {
          // 틀렸거나 답하지 않은 문제 → 오답 누적 횟수 +1, 다시 "미해결"
          next[detail.questionId] = {
            count: (old ? old.count : 0) + 1,
            solved: false,
            lastWrongAt: result.takenAt,
          };
        }
      });
      return next;
    });

    addActivity('exam', `${result.examTitle} 응시: ${result.score}점 (${result.correctCount}/${result.totalCount}문제 정답)`);
  }

  // ---------- 오답노트 ----------
  function setWrongSolved(questionId, solved) {
    setWrongNotes((prev) => (prev[questionId] ? { ...prev, [questionId]: { ...prev[questionId], solved } } : prev));
  }

  // ---------- 오늘의 학습 ----------
  function toggleTodayHanja(id, label) {
    if (!today.hanja.includes(id)) addActivity('today', `오늘의 한자 ${label} 학습 완료`);
    setTodayRaw({ ...today, hanja: toggleInList(today.hanja, id) });
  }

  function toggleTodayWord(id, label) {
    if (!today.words.includes(id)) addActivity('today', `오늘의 단어 ${label} 학습 완료`);
    setTodayRaw({ ...today, words: toggleInList(today.words, id) });
  }

  function toggleTodayIdiom(label) {
    if (!today.idiom) addActivity('today', `오늘의 사자성어 ${label} 학습 완료`);
    setTodayRaw({ ...today, idiom: !today.idiom });
  }

  // 미니 퀴즈 답 선택: 한 번 고른 답은 바꾸지 않습니다.
  function answerTodayQuiz(questionId, choiceIndex) {
    if (today.quiz[questionId] !== undefined) return;
    setTodayRaw({ ...today, quiz: { ...today.quiz, [questionId]: choiceIndex } });
  }

  const value = {
    memorizedHanja,
    memorizedWords,
    memorizedIdioms,
    favoriteWords,
    wrongNotes,
    examHistory,
    activities,
    today,
    addActivity,
    toggleHanja,
    toggleWord,
    toggleIdiom,
    toggleFavoriteWord,
    submitExamResult,
    setWrongSolved,
    toggleTodayHanja,
    toggleTodayWord,
    toggleTodayIdiom,
    answerTodayQuiz,
  };

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
}

/** 학습 기록과 기록 함수를 꺼내 쓰는 훅 */
export function useStudy() {
  const context = useContext(StudyContext);
  if (!context) throw new Error('useStudy 는 StudyProvider 안에서만 사용할 수 있습니다.');
  return context;
}
