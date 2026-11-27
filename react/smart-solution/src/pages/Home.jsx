// ============================================================
// 역할: 메인 페이지 (/)
//  1) Hero (메인 비주얼)        2) 회사 핵심 정보 카드
//  3) 회사 실적(숫자)            4) 주요 사업 분야
//  5) 주요 서비스                6) 최신 소식
//  7) 하단 문의 영역(CTA)
// ============================================================
import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';
import SectionTitle from '../components/SectionTitle';
import CoverImage from '../components/CoverImage';
import CountUp from '../components/CountUp';
import { CORE_ITEMS, STATS } from '../data/company';
import { HOME_BUSINESSES, NEWS, SERVICES } from '../data/content';

function Home() {
  usePageTitle('');

  return (
    <div>
      {/* ===== 1) Hero : 첫인상 ===== */}
      <section className="hero">
        <div className="container position-relative">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <span className="hero-badge">
                <i className="bi bi-stars me-1" /> IT &amp; Technology Partner
              </span>
              <h1 className="hero-title">
                기술로 미래를
                <br />
                <span>연결합니다.</span>
              </h1>
              <p className="hero-desc">
                스마트솔루션은 혁신적인 기술과 창의적인 아이디어로 고객의 비즈니스 가치를 높이는 IT 전문 기업입니다.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/about" className="btn btn-light btn-lg px-4 fw-semibold">
                  회사소개 보기
                </Link>
                <Link to="/contact" className="btn btn-outline-light btn-lg px-4">
                  프로젝트 문의하기 <i className="bi bi-arrow-right ms-1" />
                </Link>
              </div>
            </div>

            {/* 오른쪽 장식 카드 (큰 화면에서만 보임) */}
            <div className="col-lg-5 d-none d-lg-block">
              <div className="hero-visual">
                <div className="glass-card g1">
                  <i className="bi bi-cloud-check" />
                  <div>
                    <strong>99.9%</strong>
                    <small>클라우드 가동률</small>
                  </div>
                </div>
                <div className="glass-card g2">
                  <i className="bi bi-robot" />
                  <div>
                    <strong>AI Automation</strong>
                    <small>업무 자동화 솔루션</small>
                  </div>
                </div>
                <div className="glass-card g3">
                  <i className="bi bi-shield-lock" />
                  <div>
                    <strong>Secure</strong>
                    <small>안전한 데이터 관리</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2) 회사 핵심 정보 카드 ===== */}
      <section className="section pt-0 core-section">
        <div className="container">
          <div className="row g-3 g-lg-4">
            {CORE_ITEMS.map((item) => (
              <div className="col-12 col-sm-6 col-lg-3" key={item.title}>
                <div className="core-card h-100">
                  <div className="icon-box">
                    <i className={`bi bi-${item.icon}`} />
                  </div>
                  <h5>{item.title}</h5>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 3) 회사 실적 : 숫자가 올라가는 효과 ===== */}
      <section className="stats-band">
        <div className="container">
          <div className="row g-4 text-center">
            {STATS.map((stat) => (
              <div className="col-6 col-lg-3" key={stat.label}>
                <i className={`bi bi-${stat.icon} stat-icon`} />
                <div className="stat-number">
                  <CountUp end={stat.end} suffix={stat.suffix} />
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 4) 주요 사업 분야 ===== */}
      <section className="section">
        <div className="container">
          <SectionTitle
            label="BUSINESS"
            title="주요 사업 분야"
            desc="기획부터 개발, 운영까지 IT 전 영역에서 고객과 함께합니다."
          />
          <div className="row g-4">
            {HOME_BUSINESSES.map((item) => (
              <div className="col-12 col-md-6 col-lg-3" key={item.title}>
                <Link to="/business" className="card-link">
                  <div className="biz-card h-100">
                    <CoverImage icon={item.icon} tone={item.tone} alt={item.title} />
                    <div className="p-4">
                      <h5>{item.title}</h5>
                      <p>{item.desc}</p>
                      <span className="more-link">
                        자세히 보기 <i className="bi bi-arrow-right" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 5) 주요 서비스 ===== */}
      <section className="section bg-soft">
        <div className="container">
          <SectionTitle
            label="SERVICE"
            title="주요 서비스"
            desc="비즈니스에 꼭 필요한 서비스를 합리적으로 제공합니다."
          />
          <div className="row g-4">
            {SERVICES.map((service) => (
              <div className="col-12 col-lg-6" key={service.title}>
                <div className="service-row h-100">
                  <div className="icon-box lg">
                    <i className={`bi bi-${service.icon}`} />
                  </div>
                  <div className="flex-grow-1">
                    <h5>{service.title}</h5>
                    <p>{service.desc}</p>
                    <Link to="/service" className="btn btn-outline-brand btn-sm">
                      자세히 보기
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 6) 최신 소식 ===== */}
      <section className="section">
        <div className="container">
          <SectionTitle label="NEWS" title="최신 소식" desc="스마트솔루션의 공지사항과 새로운 소식을 전해 드립니다." />
          <ul className="news-list">
            {NEWS.map((news) => (
              <li key={news.id} className="news-item">
                <span className={`badge news-tag tag-${news.tag}`}>{news.tag}</span>
                <span className="news-title">{news.title}</span>
                <time className="news-date">{news.date}</time>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== 7) 하단 문의 영역 ===== */}
      <section className="cta-band">
        <div className="container text-center">
          <h2>함께 성장할 준비가 되셨나요?</h2>
          <p>프로젝트 아이디어만 있어도 괜찮습니다. 전문 컨설턴트가 친절하게 상담해 드립니다.</p>
          <Link to="/contact" className="btn btn-light btn-lg px-5 fw-semibold">
            프로젝트 문의하기
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
