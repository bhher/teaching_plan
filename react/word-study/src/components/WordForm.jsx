// ============================================================
// 역할: 단어 등록 / 수정 입력 폼
// props
//   - words       : 전체 단어 목록 (입력하는 동안 중복 여부를 바로 알려 주기 위해 사용)
//   - editingWord : 수정할 단어. null 이면 "등록 모드", 단어 객체가 있으면 "수정 모드"
//   - onSubmit    : 저장 버튼을 눌렀을 때 호출. 입력값을 넘기고, 오류 문구(없으면 '')를 돌려받음
//   - onCancel    : 수정 취소 버튼을 눌렀을 때 호출
// ============================================================
import { useEffect, useRef, useState } from 'react';
import { isDuplicate } from '../utils/studyUtils';

function WordForm({ words, editingWord, onSubmit, onCancel }) {
  // 입력창 3개의 값을 state 로 관리 (제어 컴포넌트)
  const [english, setEnglish] = useState('');
  const [korean, setKorean] = useState('');
  const [example, setExample] = useState('');
  const [error, setError] = useState(''); // 저장 실패 시 안내 문구

  const englishRef = useRef(null); // 등록 후 영어 단어 칸으로 커서를 되돌리기 위한 참조

  const isEdit = editingWord !== null;

  // 수정할 단어가 바뀌면 입력창을 그 값으로 채우고, 수정이 끝나면(null) 비웁니다.
  useEffect(() => {
    setEnglish(editingWord ? editingWord.english : '');
    setKorean(editingWord ? editingWord.korean : '');
    setExample(editingWord ? editingWord.example : '');
    setError('');
  }, [editingWord]);

  // 입력하는 동안 실시간 중복 확인 (수정 중일 때는 자기 자신은 제외)
  const duplicated = isDuplicate(words, english, editingWord ? editingWord.id : null);

  function handleSubmit(e) {
    e.preventDefault(); // form 기본 동작(새로고침) 막기

    // App 이 검사(빈 값, 중복) 후 저장하고, 문제가 있으면 안내 문구를 돌려줍니다.
    const message = onSubmit({ english, korean, example });
    setError(message);

    // 성공했고 "등록 모드" 라면 입력창을 비우고 다음 단어를 바로 입력할 수 있게 함
    // (수정 모드는 App 이 editingWord 를 null 로 바꾸므로 useEffect 가 비워 줍니다.)
    if (!message && !isEdit) {
      setEnglish('');
      setKorean('');
      setExample('');
      englishRef.current.focus();
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2 className="section-title">{isEdit ? '✏️ 단어 수정' : '➕ 단어 등록'}</h2>

      <div className="row g-3">
        <div className="col-12 col-md-4">
          <label className="form-label" htmlFor="word-english">
            영어 단어 <span className="text-danger">*</span>
          </label>
          <input
            id="word-english"
            ref={englishRef}
            type="text"
            className={`form-control ${duplicated ? 'is-invalid' : ''}`}
            value={english}
            onChange={(e) => setEnglish(e.target.value)}
            placeholder="예: apple"
            maxLength={50}
          />
          {/* 중복이면 입력하는 즉시 안내 */}
          {duplicated && <div className="invalid-feedback">이미 등록된 단어입니다.</div>}
        </div>

        <div className="col-12 col-md-4">
          <label className="form-label" htmlFor="word-korean">
            한글 뜻 <span className="text-danger">*</span>
          </label>
          <input
            id="word-korean"
            type="text"
            className="form-control"
            value={korean}
            onChange={(e) => setKorean(e.target.value)}
            placeholder="예: 사과"
            maxLength={50}
          />
        </div>

        <div className="col-12 col-md-4">
          <label className="form-label" htmlFor="word-example">
            예문 <span className="text-muted small">(선택)</span>
          </label>
          <input
            id="word-example"
            type="text"
            className="form-control"
            value={example}
            onChange={(e) => setExample(e.target.value)}
            placeholder="예: I eat an apple."
            maxLength={200}
          />
        </div>
      </div>

      {/* 저장 실패 안내 (빈 값, 중복 등) */}
      {error && <div className="alert alert-danger py-2 mt-3 mb-0">{error}</div>}

      <div className="d-flex gap-2 mt-3">
        <button type="submit" className="btn btn-blue">
          {isEdit ? '수정 완료' : '등록'}
        </button>
        {isEdit && (
          <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>
            취소
          </button>
        )}
      </div>
    </form>
  );
}

export default WordForm;
