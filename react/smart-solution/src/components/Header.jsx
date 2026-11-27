// ============================================================
// 역할: 화면 맨 위의 로고, 메뉴, [문의하기] 버튼
//  - NavLink : 클릭하면 해당 페이지로 이동하고, 현재 주소와 같으면 자동으로 active 표시
//  - 스크롤 시 상단 고정 : CSS 의 position: sticky + 스크롤하면 그림자 추가
//  - 모바일 햄버거 메뉴 : open 상태(state)로 메뉴를 펼치고 접음
// ============================================================
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MENUS } from '../data/company';

function Header() {
  const [open, setOpen] = useState(false);       // 모바일 메뉴가 펼쳐졌는지
  const [scrolled, setScrolled] = useState(false); // 스크롤을 내렸는지 (그림자 표시용)
  const { pathname } = useLocation();

  // 스크롤 위치를 감시: 조금이라도 내리면 scrolled = true
  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 10);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll); // 반드시 해제
  }, []);

  // 다른 페이지로 이동하면 모바일 메뉴를 자동으로 접음
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className={scrolled ? 'site-header scrolled' : 'site-header'}>
      <div className="container d-flex align-items-center justify-content-between py-2">
        {/* 로고 */}
        <Link to="/" className="logo text-decoration-none">
          <span className="logo-mark">
            <i className="bi bi-cpu-fill" />
          </span>
          <span>
            <strong className="logo-name">SMART SOLUTION</strong>
            <small className="logo-sub">IT &amp; Technology</small>
          </span>
        </Link>

        {/* 메뉴 : PC 에서는 가로로, 모바일에서는 open 일 때만 아래로 펼쳐짐 */}
        <nav className={open ? 'main-nav open' : 'main-nav'} aria-label="주 메뉴">
          <ul className="nav-list">
            {MENUS.map((menu) => (
              <li key={menu.path}>
                <NavLink
                  to={menu.path}
                  end={menu.path === '/'} // '/' 는 정확히 같을 때만 active ('/about' 에서는 홈이 active 가 아니게)
                  className={({ isActive }) => (isActive ? 'nav-item-link active' : 'nav-item-link')}
                >
                  {menu.label}
                </NavLink>
              </li>
            ))}
          </ul>
          {/* 모바일 메뉴 안의 문의하기 버튼 */}
          <Link to="/contact" className="btn btn-brand d-lg-none mt-3 w-100">
            문의하기
          </Link>
        </nav>

        <div className="d-flex align-items-center gap-2">
          {/* PC 오른쪽 문의하기 버튼 */}
          <Link to="/contact" className="btn btn-brand d-none d-lg-inline-block">
            <i className="bi bi-chat-dots me-1" /> 문의하기
          </Link>

          {/* 모바일 햄버거 버튼 */}
          <button
            className="hamburger d-lg-none"
            onClick={() => setOpen(!open)}
            aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={open}
          >
            <i className={open ? 'bi bi-x-lg' : 'bi bi-list'} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
