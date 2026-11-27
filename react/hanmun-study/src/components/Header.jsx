// ============================================================
// 역할: 화면 맨 위의 로고와 메뉴 (홈 / 한자 학습 / 단어 학습 / 사자성어 / 시험 대비 / 오답노트)
//  - NavLink : 클릭하면 해당 페이지로 이동하고, 현재 주소와 같은 메뉴에 자동으로 active 표시
//  - 모바일에서는 햄버거 버튼으로 메뉴를 펼치고 접습니다. (open 상태)
//  - 오답노트 메뉴 옆에는 "아직 해결하지 못한 오답" 개수를 배지로 보여 줍니다.
// ============================================================
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useStudy } from '../context/StudyContext';

// 메뉴를 배열로 만들어 두면 map 으로 한 번에 출력할 수 있고, 메뉴를 늘릴 때도 한 줄만 추가하면 됩니다.
const MENUS = [
  { path: '/', label: '홈', end: true },
  { path: '/hanja', label: '한자 학습' },
  { path: '/words', label: '단어 학습' },
  { path: '/idioms', label: '사자성어' },
  { path: '/exam', label: '시험 대비' },
  { path: '/wrong', label: '오답노트' },
];

function Header() {
  const [open, setOpen] = useState(false); // 모바일 메뉴가 펼쳐졌는지
  const { pathname } = useLocation();
  const { wrongNotes } = useStudy();

  // 아직 해결하지 못한 오답 개수
  const unsolvedCount = Object.values(wrongNotes).filter((note) => !note.solved).length;

  // 다른 페이지로 이동하면 모바일 메뉴를 자동으로 접음
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="header-inner">
        {/* 로고 */}
        <Link to="/" className="logo">
          <span className="logo-mark">漢</span>
          <span className="logo-text">
            <strong>Hanmun Study</strong>
            <small>중1 한문 · 2학기 기말 대비</small>
          </span>
        </Link>

        {/* 메뉴 */}
        <nav className={open ? 'main-nav open' : 'main-nav'} aria-label="주 메뉴">
          {MENUS.map((menu) => (
            <NavLink
              key={menu.path}
              to={menu.path}
              end={menu.end} // '/' 는 정확히 같을 때만 active
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {menu.label}
              {menu.path === '/wrong' && unsolvedCount > 0 && <span className="nav-badge">{unsolvedCount}</span>}
            </NavLink>
          ))}
        </nav>

        {/* 모바일 햄버거 버튼 */}
        <button
          className="hamburger"
          onClick={() => setOpen(!open)}
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={open}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
  );
}

export default Header;
