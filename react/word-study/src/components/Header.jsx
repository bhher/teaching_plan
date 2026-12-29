// ============================================================
// 역할: 화면 맨 위의 로고와 메뉴 (홈 / 단어 관리 / 단어 학습 / 오답 노트)
// props
//   - currentPage  : 지금 보고 있는 화면 이름 (현재 메뉴를 강조하는 데 사용)
//   - onChangePage : 메뉴를 눌렀을 때 호출할 함수 (App 이 화면을 바꿔 줌)
//   - wrongCount   : 오답 단어 개수 (오답 노트 메뉴 옆 배지로 표시)
// ============================================================

// 메뉴를 배열로 만들어 두면 map 으로 한 번에 출력할 수 있고,
// 메뉴를 늘릴 때도 배열에 한 줄만 추가하면 됩니다.
const MENUS = [
  { page: 'home', label: '홈' },
  { page: 'words', label: '단어 관리' },
  { page: 'study', label: '단어 학습' },
  { page: 'wrong', label: '오답 노트' },
];

function Header({ currentPage, onChangePage, wrongCount }) {
  return (
    <header className="app-header">
      <div className="container d-flex flex-wrap align-items-center justify-content-between gap-2 py-2">
        <button className="logo" onClick={() => onChangePage('home')}>
          📘 WORD <span>STUDY</span>
        </button>

        <nav className="nav-menu">
          {MENUS.map((menu) => (
            <button
              key={menu.page}
              // 현재 화면과 같은 메뉴에만 active 클래스를 붙여 강조
              className={currentPage === menu.page ? 'nav-btn active' : 'nav-btn'}
              onClick={() => onChangePage(menu.page)}
            >
              {menu.label}
              {/* 오답 노트 메뉴에는 오답 개수 배지 표시 */}
              {menu.page === 'wrong' && wrongCount > 0 && (
                <span className="badge rounded-pill bg-danger ms-1">{wrongCount}</span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;
