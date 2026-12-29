import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  FiHome, FiUsers, FiUser, FiCalendar, FiFileText, FiBell, FiActivity, FiClipboard, FiLogOut, FiBarChart2
} from 'react-icons/fi';

const menus = {
  PATIENT: [
    { to: '/patient', label: '대시보드', icon: FiHome },
    { to: '/patient/doctors', label: '의료진', icon: FiUsers },
    { to: '/patient/appointments', label: '진료 예약', icon: FiCalendar },
    { to: '/patient/records', label: '진료 이력', icon: FiFileText },
    { to: '/patient/prescriptions', label: '처방전', icon: FiClipboard },
    { to: '/patient/tests', label: '검사 결과', icon: FiActivity },
    { to: '/patient/health', label: '건강 정보', icon: FiUser },
    { to: '/notifications', label: '알림', icon: FiBell },
    { to: '/mypage', label: '마이페이지', icon: FiUser },
  ],
  DOCTOR: [
    { to: '/doctor', label: '대시보드', icon: FiHome },
    { to: '/doctor/patients', label: '담당 환자', icon: FiUsers },
    { to: '/doctor/appointments', label: '예약 현황', icon: FiCalendar },
    { to: '/doctor/records', label: '진료 기록', icon: FiFileText },
    { to: '/doctor/prescriptions', label: '처방전', icon: FiClipboard },
    { to: '/doctor/tests', label: '검사 결과', icon: FiActivity },
    { to: '/notifications', label: '알림', icon: FiBell },
    { to: '/mypage', label: '마이페이지', icon: FiUser },
  ],
  ADMIN: [
    { to: '/admin', label: '대시보드', icon: FiHome },
    { to: '/admin/members', label: '회원 관리', icon: FiUsers },
    { to: '/admin/doctors', label: '의료진 관리', icon: FiUser },
    { to: '/admin/departments', label: '진료과목', icon: FiClipboard },
    { to: '/admin/appointments', label: '예약 관리', icon: FiCalendar },
    { to: '/admin/stats', label: '병원 통계', icon: FiBarChart2 },
    { to: '/admin/notices', label: '공지사항', icon: FiBell },
    { to: '/mypage', label: '마이페이지', icon: FiUser },
  ],
};

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const items = menus[user?.role] || [];

  const onLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">Patient Care Hub</div>
        <div className="brand-sub">통합 의료 관리 플랫폼</div>
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink key={item.to} to={item.to} end={item.to.split('/').length <= 2} className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
              <Icon /> {item.label}
            </NavLink>
          );
        })}
        <button className="nav-link-item btn btn-link text-start w-100 mt-3" onClick={onLogout}>
          <FiLogOut /> 로그아웃
        </button>
      </aside>
      <div className="main-area">
        <header className="topbar">
          <div>
            <strong>{user?.name}</strong>
            <span className="badge-soft ms-2">{user?.role}</span>
          </div>
          <div className="text-muted small">{user?.email}</div>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
