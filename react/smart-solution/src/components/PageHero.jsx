// ============================================================
// 역할: 하위 페이지(회사소개, 사업분야 ...) 맨 위의 제목 배너
// props
//   - title    : 큰 제목
//   - subtitle : 설명 문구
//   - current  : 현재 위치를 보여 주는 이름 (예: '회사소개')
// ============================================================
import { Link } from 'react-router-dom';

function PageHero({ title, subtitle, current }) {
  return (
    <section className="page-hero">
      <div className="container">
        <nav aria-label="현재 위치" className="crumb">
          <Link to="/">홈</Link>
          <i className="bi bi-chevron-right" />
          <span>{current}</span>
        </nav>
        <h1 className="page-hero-title">{title}</h1>
        <p className="page-hero-sub">{subtitle}</p>
      </div>
    </section>
  );
}

export default PageHero;
