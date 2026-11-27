/**
 * Header — 상단 로고와 메뉴
 *
 * 역할:
 * - 앱 이름(브랜드) 표시
 * - 화면 구역으로 스크롤할 메뉴 (대시보드 / 내역 / 통계)
 * - "거래 등록" 버튼 자리 (4단계에서 onClick 연결)
 *
 * props (이후 단계):
 * - onAddClick: 등록 모달 열기 함수
 */
function Header({ onAddClick }) {
  return (
    <header className="header">
      <div className="header-inner">
        {/* 로고 */}
        <a href="/" className="logo" onClick={(e) => e.preventDefault()}>
          <div className="logo-mark">ML</div>
          <div className="logo-text">
            Money<span>Log</span>
          </div>
        </a>

        {/* 메뉴 — href="#id"로 해당 섹션으로 이동 */}
        <nav className="nav" aria-label="주요 메뉴">
          <a className="nav-btn is-active" href="#dashboard">
            대시보드
          </a>
          <a className="nav-btn" href="#transactions">
            거래 내역
          </a>
          <a className="nav-btn" href="#statistics">
            통계
          </a>
        </nav>

        {/* 등록 버튼 — 지금은 레이아웃만, 동작은 4단계 */}
        <button
          type="button"
          className="btn-primary"
          onClick={onAddClick}
        >
          + 거래 등록
        </button>
      </div>
    </header>
  );
}

export default Header;
