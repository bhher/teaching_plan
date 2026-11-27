// ============================================================
// 역할: 주요 서비스 페이지 (/service)
//  - 서비스 5개를 "이미지 + 제목 + 설명" 카드로 보여 줍니다.
//  - [문의하기] → 문의 페이지로 이동하면서 문의 유형을 미리 선택 (/contact?type=홈페이지 제작)
// ============================================================
import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import CoverImage from '../components/CoverImage';
import { SERVICES } from '../data/content';

function Service() {
  usePageTitle('주요서비스');

  return (
    <div>
      <PageHero
        current="주요서비스"
        title="주요서비스"
        subtitle="비즈니스 목표에 맞는 서비스를 선택해 보세요."
      />

      <section className="section">
        <div className="container">
          <SectionTitle label="OUR SERVICES" title="스마트솔루션이 제공하는 서비스" />

          <div className="row g-4">
            {SERVICES.map((service) => (
              <div className="col-12 col-md-6 col-lg-4" key={service.title}>
                <div className="biz-card service-card h-100 d-flex flex-column">
                  <CoverImage icon={service.icon} tone={service.tone} alt={service.title} />
                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <h5>{service.title}</h5>
                    <p>{service.desc}</p>
                    <ul className="check-list small">
                      {service.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                    <Link
                      to={`/contact?type=${encodeURIComponent(service.type)}`}
                      className="btn btn-outline-brand mt-auto"
                    >
                      이 서비스 문의하기
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container text-center">
          <h2>어떤 서비스가 필요한지 모르시겠나요?</h2>
          <p>상황을 말씀해 주시면 가장 알맞은 방법을 제안해 드립니다.</p>
          <Link to="/contact" className="btn btn-light btn-lg px-5 fw-semibold">
            무료 상담 신청
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Service;
