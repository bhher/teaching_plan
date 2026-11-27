// ============================================================
// 역할: 없는 주소로 들어왔을 때 보여 주는 페이지 (404)
// ============================================================
import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';

function NotFound() {
  usePageTitle('페이지를 찾을 수 없습니다');

  return (
    <section className="section text-center">
      <div className="container py-5">
        <div className="display-1 fw-bold text-brand">404</div>
        <h2 className="fw-bold mb-3">페이지를 찾을 수 없습니다</h2>
        <p className="text-secondary mb-4">주소가 잘못되었거나 페이지가 이동되었을 수 있습니다.</p>
        <Link to="/" className="btn btn-brand btn-lg px-4">
          홈으로 돌아가기
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
