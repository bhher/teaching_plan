// ============================================================
// 역할: 앱의 중심 컴포넌트.
//  - 여러 화면이 함께 쓰는 데이터(state)를 모두 이곳에서 관리합니다.
//      · words   : 등록한 단어 목록        ← localStorage 와 연결
//      · records : 단어별 학습 기록        ← localStorage 와 연결
//      · page    : 지금 보여 줄 화면
//      · session : 지금 진행 중인 플래시 카드 학습 (학습할 단어 id 목록)
//      · editingWord : 수정 중인 단어
//  - 화면(컴포넌트)에는 props 로 "데이터"와 "함수"를 내려 보냅니다.
//
// 화면(page) 종류: 'home' | 'words' | 'study' | 'wrong'
// (라우터 라이브러리 없이 page 값 하나로 화면을 바꿉니다.)
// ============================================================
import { useEffect, useState } from 'react';
import { loadRecords, loadWords, saveRecords, saveWords } from './utils/wordStorage';
import {
  calcStats,
  getRecord,
  getRecoveredWords,
  getToday,
  getTodayStudyIds,
  getWrongWords,
  validateWord,
} from './utils/studyUtils';
import Header from './components/Header';
import Home from './components/Home';
import WordForm from './components/WordForm';
import WordList from './components/WordList';
import FlashCard from './components/FlashCard';
import WrongNote from './components/WrongNote';

function App() {
  // ----- 저장되는 데이터: 처음 한 번만 localStorage 에서 읽어 옴 -----
  const [words, setWords] = useState(() => loadWords());
  const [records, setRecords] = useState(() => loadRecords());

  // ----- 화면 상태 -----
  const [page, setPage] = useState('home');
  const [editingWord, setEditingWord] = useState(null); // null 이면 "등록 모드"

  // 학습 세션: { id, title, wordIds } 또는 null
  // id 는 학습을 새로 시작할 때마다 바뀌는 번호입니다.
  // FlashCard 의 key 로 사용해서, 새 학습을 시작하면 카드 상태가 처음부터 다시 만들어집니다.
  const [session, setSession] = useState(null);

  // words / records 가 바뀔 때마다 localStorage 에 저장 → 새로고침해도 유지됨
  useEffect(() => {
    saveWords(words);
  }, [words]);

  useEffect(() => {
    saveRecords(records);
  }, [records]);

  // ============================================================
  // 단어 등록 / 수정 / 삭제
  // ============================================================

  // 등록: 문제가 있으면 안내 문구를 돌려주고, 성공하면 '' 를 돌려줍니다.
  function addWord(data) {
    const message = validateWord(words, data);
    if (message) return message;

    const newWord = {
      id: `w-${Date.now()}`, // 현재 시각(밀리초)으로 겹치지 않는 번호 만들기
      english: data.english.trim(),
      korean: data.korean.trim(),
      example: data.example.trim(),
    };
    setWords([...words, newWord]); // 기존 배열을 펼치고 뒤에 추가한 "새 배열"
    return '';
  }

  // 수정: 영어 단어/뜻/예문을 바꿉니다. 학습 기록은 그대로 유지됩니다.
  function updateWord(data) {
    const message = validateWord(words, data, editingWord.id);
    if (message) return message;

    setWords(
      words.map((word) =>
        word.id === editingWord.id
          ? { ...word, english: data.english.trim(), korean: data.korean.trim(), example: data.example.trim() }
          : word
      )
    );
    setEditingWord(null); // 수정 모드 종료
    return '';
  }

  // 삭제: 단어와 그 단어의 학습 기록을 함께 지웁니다.
  function deleteWord(id) {
    setWords(words.filter((word) => word.id !== id));

    const rest = { ...records };
    delete rest[id];
    setRecords(rest);

    if (editingWord && editingWord.id === id) setEditingWord(null);
  }

  // 수정 버튼: 폼에 값을 채우고, 폼이 보이도록 맨 위로 스크롤
  function startEdit(word) {
    setEditingWord(word);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ============================================================
  // 학습 시작과 결과 기록
  // ============================================================

  // 플래시 카드 학습 시작: 학습할 단어 id 목록과 제목을 정해 학습 화면으로 이동
  function startStudy(wordIds, title) {
    setSession({ id: Date.now(), title, wordIds });
    setPage('study');
  }

  // 알아요 / 몰라요 결과 저장
  //  - 총 학습 횟수, 정답/오답 횟수를 1씩 올리고, 마지막 학습 날짜와 최근 결과를 기록
  //  - 최근 결과(lastResult)가 오답 노트 포함 여부를 결정합니다.
  //    (몰라요 → 오답 노트에 추가 / 다시 알아요 → 오답 노트에서 제외)
  function recordResult(wordId, isCorrect) {
    setRecords((prev) => {
      const old = getRecord(prev, wordId);
      return {
        ...prev,
        [wordId]: {
          total: old.total + 1,
          correct: old.correct + (isCorrect ? 1 : 0),
          wrong: old.wrong + (isCorrect ? 0 : 1),
          lastStudied: getToday(),
          lastResult: isCorrect ? 'correct' : 'wrong',
        },
      };
    });
  }

  // ============================================================
  // 화면 이동
  // ============================================================

  // 상단 메뉴 클릭
  function handleChangePage(nextPage) {
    if (nextPage === 'study') {
      // [단어 학습] 메뉴: 등록된 모든 단어로 학습 시작
      startStudy(
        words.map((word) => word.id),
        '단어 학습'
      );
      return;
    }
    setPage(nextPage);
  }

  // 메인 화면의 [오늘 학습하기]
  function handleStartToday() {
    startStudy(getTodayStudyIds(words, records), '오늘 학습');
  }

  // ============================================================
  // 화면에 필요한 계산값 (state 가 아니라 words, records 로부터 매번 계산)
  // ============================================================
  const stats = calcStats(words, records);
  const wrongWords = getWrongWords(words, records);
  const recoveredWords = getRecoveredWords(words, records);
  const todayStudyCount = getTodayStudyIds(words, records).length;

  // 학습 세션의 단어 id 목록 → 단어 객체 목록 (그 사이 삭제된 단어는 제외)
  const sessionWords = session
    ? session.wordIds.map((id) => words.find((word) => word.id === id)).filter(Boolean)
    : [];

  return (
    <div className="app">
      <Header currentPage={page} onChangePage={handleChangePage} wrongCount={wrongWords.length} />

      <main className="container py-4">
        {/* page 값에 따라 해당 화면만 출력 (조건부 렌더링) */}
        {page === 'home' && (
          <Home
            words={words}
            stats={stats}
            todayCount={todayStudyCount}
            onStartToday={handleStartToday}
            onGoWords={() => setPage('words')}
          />
        )}

        {page === 'words' && (
          <div>
            <WordForm
              words={words}
              editingWord={editingWord}
              onSubmit={editingWord ? updateWord : addWord}
              onCancel={() => setEditingWord(null)}
            />
            <WordList
              words={words}
              records={records}
              editingId={editingWord ? editingWord.id : null}
              onEdit={startEdit}
              onDelete={deleteWord}
            />
          </div>
        )}

        {page === 'study' && session && (
          <FlashCard
            key={session.id}
            words={sessionWords}
            title={session.title}
            onResult={recordResult}
            onNavigate={handleChangePage}
          />
        )}

        {page === 'wrong' && (
          <WrongNote
            wrongWords={wrongWords}
            recoveredWords={recoveredWords}
            records={records}
            onStudyAll={() =>
              startStudy(
                wrongWords.map((word) => word.id),
                '오답 노트 학습'
              )
            }
            onStudyOne={(id) => startStudy([id], '오답 단어 학습')}
          />
        )}
      </main>

      <footer className="app-footer text-center py-4">WORD STUDY · 데이터는 이 브라우저(localStorage)에 저장됩니다.</footer>
    </div>
  );
}

export default App;
