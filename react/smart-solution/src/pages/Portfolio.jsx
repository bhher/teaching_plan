// ============================================================
// 역할: 포트폴리오 페이지 (/portfolio)
//  - 카테고리 버튼으로 프로젝트를 걸러서 보여 줍니다. (전체 / 웹 개발 / 모바일 / 시스템 구축 / AI 서비스)
//  - 카드를 누르면 상세 보기 모달이 열립니다.
//  - 선택한 카테고리를 주소(?category=모바일)에 저장합니다.
//    → 사업분야 페이지의 [자세히 보기]에서 바로 해당 카테고리로 열 수 있고, 새로고침해도 유지됩니다.
// ============================================================
import { useCallback, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';
import PageHero from '../components/PageHero';
import CoverImage from '../components/CoverImage';
import ProjectModal from '../components/ProjectModal';
import { PORTFOLIO_CATEGORIES, PROJECTS } from '../data/content';

function Portfolio() {
  usePageTitle('포트폴리오');

  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedProject, setSelectedProject] = useState(null); // null 이면 모달 닫힘

  // 주소의 ?category= 값. 없거나 잘못된 값이면 '전체'
  const paramCategory = searchParams.get('category');
  const category = PORTFOLIO_CATEGORIES.includes(paramCategory) ? paramCategory : '전체';

  // 카테고리에 맞는 프로젝트만 남김 ('전체' 면 모두)
  const filtered = category === '전체' ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  function handleCategory(name) {
    if (name === '전체') setSearchParams({});
    else setSearchParams({ category: name });
  }

  // 모달 닫기 함수는 useCallback 으로 고정해 모달 안의 useEffect 가 불필요하게 다시 실행되지 않게 함
  const closeModal = useCallback(() => setSelectedProject(null), []);

  return (
    <div>
      <PageHero
        current="포트폴리오"
        title="포트폴리오"
        subtitle="스마트솔루션이 고객과 함께 만들어 낸 프로젝트입니다."
      />

      <section className="section">
        <div className="container">
          {/* 카테고리 필터 버튼 */}
          <div className="filter-bar" role="tablist" aria-label="카테고리">
            {PORTFOLIO_CATEGORIES.map((name) => (
              <button
                key={name}
                role="tab"
                aria-selected={category === name}
                className={category === name ? 'filter-btn active' : 'filter-btn'}
                onClick={() => handleCategory(name)}
              >
                {name}
                <span className="filter-count">
                  {name === '전체' ? PROJECTS.length : PROJECTS.filter((p) => p.category === name).length}
                </span>
              </button>
            ))}
          </div>

          {/* 프로젝트 카드 목록 */}
          {filtered.length === 0 ? (
            <p className="text-center text-muted py-5">해당 카테고리의 프로젝트가 없습니다.</p>
          ) : (
            <div className="row g-4">
              {filtered.map((project) => (
                <div className="col-12 col-md-6 col-lg-4" key={project.id}>
                  <button
                    className="project-card h-100"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`${project.title} 상세 보기`}
                  >
                    <CoverImage icon={project.icon} tone={project.tone} image={project.image} alt={project.title} />
                    <div className="p-4 text-start">
                      <span className="badge badge-soft mb-2">{project.category}</span>
                      <h5>{project.title}</h5>
                      <p>{project.summary}</p>
                      <div>
                        {project.techs.map((tech) => (
                          <span key={tech} className="tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 상세 보기 모달 */}
      {selectedProject && <ProjectModal project={selectedProject} onClose={closeModal} />}
    </div>
  );
}

export default Portfolio;
