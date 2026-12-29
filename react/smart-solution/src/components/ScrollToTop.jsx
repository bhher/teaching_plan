// ============================================================
// 역할: 메뉴를 눌러 다른 페이지로 이동하면 화면을 맨 위로 올려 줍니다.
//  - React Router 는 페이지를 바꿔도 스크롤 위치를 그대로 두기 때문에 필요합니다.
//  - 화면에 아무것도 그리지 않고(null) 동작만 합니다.
// ============================================================
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation(); // 현재 주소 (예: '/about')

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [pathname]); // 주소가 바뀔 때마다 실행

  return null;
}

export default ScrollToTop;
