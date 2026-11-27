// ============================================================
// 역할: 포트폴리오 프로젝트 상세 보기 모달(팝업 창)
// props
//   - project : 보여 줄 프로젝트 객체
//   - onClose : 닫기 함수
// 닫는 방법 3가지: ✕ 버튼 / 바깥(어두운 영역) 클릭 / ESC 키
// ============================================================
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import CoverImage from './CoverImage';

function ProjectModal({ project, onClose }) {
  // ESC 키로 닫기 + 모달이 떠 있는 동안 뒤 화면 스크롤 막기
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown); // 반드시 해제
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    // 바깥 영역을 누르면 닫힘
    <div className="modal-overlay" onClick={onClose}>
      {/* 안쪽을 눌렀을 때는 닫히지 않도록 이벤트 전달을 막음 */}
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="닫기">
          <i className="bi bi-x-lg" />
        </button>

        <CoverImage icon={project.icon} tone={project.tone} image={project.image} alt={project.title} className="modal-cover" />

        <div className="p-4 p-md-5">
          <span className="badge badge-soft mb-2">{project.category}</span>
          <h3 className="fw-bold mb-3">{project.title}</h3>
          <p className="text-secondary">{project.description}</p>

          <dl className="row project-info mb-4">
            <dt className="col-4 col-md-3">고객사</dt>
            <dd className="col-8 col-md-9">{project.client}</dd>
            <dt className="col-4 col-md-3">수행 기간</dt>
            <dd className="col-8 col-md-9">{project.period}</dd>
            <dt className="col-4 col-md-3">사용 기술</dt>
            <dd className="col-8 col-md-9">
              {project.techs.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </dd>
          </dl>

          <h6 className="fw-bold">프로젝트 성과</h6>
          <ul className="check-list mb-4">
            {project.results.map((result) => (
              <li key={result}>{result}</li>
            ))}
          </ul>

          <div className="d-flex flex-wrap gap-2">
            <Link to="/contact" className="btn btn-brand">
              비슷한 프로젝트 문의하기
            </Link>
            <button className="btn btn-outline-secondary" onClick={onClose}>
              닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;
