// ============================================================
// 역할: 화면 맨 아래 회사 정보와 바로가기 링크
// ============================================================
import { Link } from 'react-router-dom';
import { COMPANY, MENUS } from '../data/company';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-5">
            <div className="footer-logo">
              <i className="bi bi-cpu-fill me-2" />
              SMART SOLUTION
            </div>
            <p className="footer-desc mt-3">
              기술로 미래를 연결합니다.
              <br />
              혁신적인 기술과 창의적인 아이디어로 고객의 비즈니스 가치를 높이는 IT 전문 기업입니다.
            </p>
          </div>

          <div className="col-6 col-lg-2">
            <h6 className="footer-title">바로가기</h6>
            <ul className="list-unstyled footer-links">
              {MENUS.map((menu) => (
                <li key={menu.path}>
                  <Link to={menu.path}>{menu.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-lg-5">
            <h6 className="footer-title">회사 정보</h6>
            <ul className="list-unstyled footer-info">
              <li>
                <i className="bi bi-geo-alt" /> {COMPANY.address}
              </li>
              <li>
                <i className="bi bi-telephone" /> {COMPANY.phone} (Fax {COMPANY.fax})
              </li>
              <li>
                <i className="bi bi-envelope" /> {COMPANY.email}
              </li>
              <li>
                <i className="bi bi-clock" /> {COMPANY.hours}
              </li>
            </ul>
          </div>
        </div>

        <hr className="footer-line" />
        <div className="d-flex flex-column flex-md-row justify-content-between gap-2 small footer-bottom">
          <span>
            {COMPANY.name} | 대표 {COMPANY.ceo} | 사업자등록번호 {COMPANY.businessNumber}
          </span>
          <span>&copy; 2026 Smart Solution Co., Ltd. All rights reserved. (가상의 회사입니다)</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
