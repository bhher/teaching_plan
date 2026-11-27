// ============================================================
// 역할: 회사소개 페이지 (/about)
//  회사 소개 → 비전·미션 → 핵심 가치 → 연혁(타임라인) → 조직 구성
// ============================================================
import usePageTitle from '../hooks/usePageTitle';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import CoverImage from '../components/CoverImage';
import { COMPANY, HISTORY, MISSION, ORGANIZATION, VALUES, VISION } from '../data/company';

function About() {
  usePageTitle('회사소개');

  return (
    <div>
      <PageHero
        current="회사소개"
        title="회사소개"
        subtitle="기술과 사람을 연결하는 IT 전문 기업, 스마트솔루션을 소개합니다."
      />

      {/* ===== 회사 소개 ===== */}
      <section className="section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <CoverImage icon="buildings" tone={0} alt="스마트솔루션 본사" className="big" />
            </div>
            <div className="col-lg-6">
              <SectionTitle label="ABOUT US" title="고객의 성공이 곧 우리의 성공입니다" center={false} />
              <p className="text-secondary">
                {COMPANY.name}은 {COMPANY.founded} 설립 이래 웹·모바일 개발, 시스템 통합(SI), 클라우드 구축, AI 솔루션까지
                폭넓은 IT 서비스를 제공해 온 기술 전문 기업입니다.
              </p>
              <p className="text-secondary">
                10년 넘게 쌓아 온 개발 경험과 85곳이 넘는 고객사와의 협업을 바탕으로, 단순한 개발 업체가 아니라
                고객의 비즈니스를 함께 고민하는 <strong>IT 파트너</strong>가 되고자 합니다.
              </p>
              <dl className="row company-facts mb-0">
                <dt className="col-4">회사명</dt>
                <dd className="col-8">{COMPANY.name}</dd>
                <dt className="col-4">대표이사</dt>
                <dd className="col-8">{COMPANY.ceo}</dd>
                <dt className="col-4">설립일</dt>
                <dd className="col-8">{COMPANY.founded}</dd>
                <dt className="col-4">소재지</dt>
                <dd className="col-8">{COMPANY.address}</dd>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 비전 · 미션 ===== */}
      <section className="section bg-soft">
        <div className="container">
          <SectionTitle label="VISION & MISSION" title="비전과 미션" />
          <div className="row g-4">
            <div className="col-md-6">
              <div className="vision-card h-100">
                <i className="bi bi-eye" />
                <h5>VISION</h5>
                <p className="fs-5 fw-semibold">“{VISION}”</p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="vision-card mission h-100">
                <i className="bi bi-bullseye" />
                <h5>MISSION</h5>
                <p className="fs-5 fw-semibold">“{MISSION}”</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 핵심 가치 ===== */}
      <section className="section">
        <div className="container">
          <SectionTitle label="CORE VALUES" title="핵심 가치" desc="우리가 일하는 방식과 판단의 기준입니다." />
          <div className="row g-4">
            {VALUES.map((value) => (
              <div className="col-12 col-sm-6 col-lg-3" key={value.en}>
                <div className="value-card h-100">
                  <div className="icon-box lg mx-auto">
                    <i className={`bi bi-${value.icon}`} />
                  </div>
                  <h5>{value.en}</h5>
                  <div className="value-ko">{value.ko}</div>
                  <p>{value.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 회사 연혁 : 세로 타임라인 ===== */}
      <section className="section bg-soft">
        <div className="container">
          <SectionTitle label="HISTORY" title="회사 연혁" desc="2015년부터 지금까지, 성장의 발자취입니다." />
          <ol className="timeline">
            {HISTORY.map((row) => (
              <li className="timeline-item" key={row.year}>
                <div className="timeline-year">{row.year}</div>
                <div className="timeline-body">
                  <ul>
                    {row.items.map((text) => (
                      <li key={text}>{text}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== 조직 구성 ===== */}
      <section className="section">
        <div className="container">
          <SectionTitle label="ORGANIZATION" title="조직 구성" desc="전문 분야별 조직이 유기적으로 협력합니다." />
          <div className="org-chart">
            <div className="org-top">{ORGANIZATION.top}</div>
            <div className="org-line" />
            <div className="row g-3 org-depts">
              {ORGANIZATION.departments.map((dept) => (
                <div className="col-12 col-sm-6 col-lg-3" key={dept.name}>
                  <div className="org-dept">{dept.name}</div>
                  <ul className="org-teams">
                    {dept.teams.map((team) => (
                      <li key={team}>{team}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
