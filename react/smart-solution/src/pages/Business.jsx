// ============================================================
// 역할: 사업분야 페이지 (/business)
//  - 사업 분야 4개를 "이미지 + 설명" 으로 번갈아 좌우 배치해서 보여 줍니다.
//  - [자세히 보기] → 해당 분야의 포트폴리오로 이동 (/portfolio?category=웹 개발)
// ============================================================
import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';
import PageHero from '../components/PageHero';
import CoverImage from '../components/CoverImage';
import { BUSINESSES } from '../data/content';

function Business() {
  usePageTitle('사업분야');

  return (
    <div>
      <PageHero
        current="사업분야"
        title="사업분야"
        subtitle="웹, 모바일, 클라우드, AI까지 IT 전 영역의 솔루션을 제공합니다."
      />

      {BUSINESSES.map((biz, index) => (
        <section key={biz.id} className={index % 2 === 0 ? 'section' : 'section bg-soft'} id={biz.id}>
          <div className="container">
            {/* 짝수 번째는 이미지가 왼쪽, 홀수 번째는 오른쪽 (flex-lg-row-reverse) */}
            <div className={`row align-items-center g-5 ${index % 2 === 1 ? 'flex-lg-row-reverse' : ''}`}>
              <div className="col-lg-6">
                <CoverImage icon={biz.icon} tone={biz.tone} alt={biz.title} className="big" />
              </div>
              <div className="col-lg-6">
                <span className="section-label">0{index + 1}</span>
                <h2 className="section-title">{biz.title}</h2>
                <p className="text-secondary">{biz.desc}</p>

                <ul className="check-list">
                  {biz.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="mb-4">
                  <div className="small fw-bold text-secondary mb-2">주요 기술</div>
                  {biz.techs.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <Link to={`/portfolio?category=${encodeURIComponent(biz.category)}`} className="btn btn-brand">
                  자세히 보기 <i className="bi bi-arrow-right ms-1" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

export default Business;
