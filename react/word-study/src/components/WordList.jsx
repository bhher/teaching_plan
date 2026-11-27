// ============================================================
// 역할: 등록된 단어를 Bootstrap 테이블로 보여 주고, 검색 / 수정 / 삭제 버튼을 제공
// props
//   - words     : 전체 단어 목록
//   - records   : 단어별 학습 기록 (정답률, 마지막 학습일 표시용)
//   - editingId : 지금 수정 중인 단어 id (그 줄을 강조)
//   - onEdit    : [수정] 버튼 → 단어 객체를 넘겨 호출
//   - onDelete  : [삭제] 버튼 → 단어 id 를 넘겨 호출
// ============================================================
import { useState } from 'react';
import { calcRate, getRecord } from '../utils/studyUtils';

function WordList({ words, records, editingId, onEdit, onDelete }) {
  // 검색어는 이 컴포넌트에서만 쓰므로 여기에 둡니다. (다른 화면과 공유하지 않는 값)
  const [keyword, setKeyword] = useState('');

  // 영어 단어 또는 한글 뜻에 검색어가 들어 있는 단어만 남김 (영어는 대소문자 구분 안 함)
  const search = keyword.trim().toLowerCase();
  const filtered = words.filter(
    (word) => word.english.toLowerCase().includes(search) || word.korean.includes(search)
  );

  // 삭제 버튼: 실수로 지우지 않도록 한 번 물어봄
  function handleDelete(word) {
    if (window.confirm(`'${word.english}' 단어를 삭제할까요?\n학습 기록도 함께 삭제됩니다.`)) {
      onDelete(word.id);
    }
  }

  return (
    <section className="mt-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h2 className="section-title mb-0">
          📋 단어 목록 <small>({words.length}개)</small>
        </h2>

        <div className="input-group list-search">
          <input
            type="text"
            className="form-control"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="영어 단어 또는 한글 뜻 검색"
            aria-label="단어 검색"
          />
          {/* 검색어가 있을 때만 지우기 버튼 표시 */}
          {keyword && (
            <button className="btn btn-outline-secondary" onClick={() => setKeyword('')}>
              지우기
            </button>
          )}
        </div>
      </div>

      {/* 데이터가 없을 때 안내 문구 (단어가 아예 없는 경우 / 검색 결과가 없는 경우) */}
      {words.length === 0 && (
        <p className="empty-box">등록된 단어가 없습니다. 위 입력창에서 단어를 등록해 보세요.</p>
      )}
      {words.length > 0 && filtered.length === 0 && (
        <p className="empty-box">‘{keyword}’ 에 해당하는 단어가 없습니다.</p>
      )}

      {filtered.length > 0 && (
        <div className="table-responsive table-card">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th style={{ width: '5%' }}>#</th>
                <th>영어 단어</th>
                <th>한글 뜻</th>
                <th>예문</th>
                <th className="text-center">정답률</th>
                <th className="text-center">마지막 학습</th>
                <th className="text-center" style={{ width: '16%' }}>
                  관리
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((word, index) => {
                const record = getRecord(records, word.id);
                const rate = calcRate(record); // 학습 전이면 null

                return (
                  // 수정 중인 줄은 table-primary 로 강조
                  <tr key={word.id} className={word.id === editingId ? 'table-primary' : ''}>
                    <td>{index + 1}</td>
                    <td className="fw-bold text-blue">{word.english}</td>
                    <td>{word.korean}</td>
                    <td className="text-muted">{word.example || '-'}</td>
                    <td className="text-center">
                      {rate === null ? (
                        '-'
                      ) : (
                        <span>
                          {rate}% <small className="text-muted">({record.correct}/{record.total})</small>
                        </span>
                      )}
                    </td>
                    <td className="text-center text-muted small">{record.lastStudied || '-'}</td>
                    <td className="text-center text-nowrap">
                      <button className="btn btn-outline-blue btn-sm me-1" onClick={() => onEdit(word)}>
                        수정
                      </button>
                      <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(word)}>
                        삭제
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default WordList;
