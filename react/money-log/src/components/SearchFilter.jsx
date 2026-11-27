import { ALL_CATEGORIES } from '../utils/categories';

/**
 * SearchFilter — 검색 조건 입력 UI (제어 컴포넌트)
 *
 * props:
 * - filters: { startDate, endDate, type, category, keyword }
 * - onChange: (필드이름, 새값) => void
 * - onReset: 초기화 함수
 *
 * "제어 컴포넌트"란?
 * - input의 value를 React state가 가지고 있고
 * - 사용자가 입력하면 onChange로 부모 state를 바꿈
 * - 실제 목록 필터링은 6단계에서 App이 filter()로 처리
 */
function SearchFilter({ filters, onChange, onReset }) {
  return (
    <section className="section search-filter" id="filter">
      <div className="section-header">
        <div>
          <h2 className="section-title">검색 · 필터</h2>
          <p className="section-desc">
            조건을 바꾸면 아래 목록에 반영됩니다. (필터 로직은 6단계에서 완성)
          </p>
        </div>
      </div>

      <div className="filter-grid">
        <div className="filter-field">
          <label htmlFor="startDate">시작 날짜</label>
          <input
            id="startDate"
            type="date"
            value={filters.startDate}
            onChange={(e) => onChange('startDate', e.target.value)}
          />
        </div>

        <div className="filter-field">
          <label htmlFor="endDate">종료 날짜</label>
          <input
            id="endDate"
            type="date"
            value={filters.endDate}
            onChange={(e) => onChange('endDate', e.target.value)}
          />
        </div>

        <div className="filter-field">
          <label htmlFor="type">유형</label>
          <select
            id="type"
            value={filters.type}
            onChange={(e) => onChange('type', e.target.value)}
          >
            <option value="all">전체</option>
            <option value="income">수입</option>
            <option value="expense">지출</option>
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="category">카테고리</label>
          <select
            id="category"
            value={filters.category}
            onChange={(e) => onChange('category', e.target.value)}
          >
            <option value="all">전체</option>
            {ALL_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="keyword">거래 제목</label>
          <input
            id="keyword"
            type="text"
            placeholder="예: 점심"
            value={filters.keyword}
            onChange={(e) => onChange('keyword', e.target.value)}
          />
        </div>
      </div>

      <div className="filter-actions">
        <button type="button" className="btn-ghost" onClick={onReset}>
          초기화
        </button>
      </div>
    </section>
  );
}

export default SearchFilter;
