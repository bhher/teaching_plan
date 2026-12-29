import { NavLink, Route, Routes } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import CustomersPage from './pages/CustomersPage';
import OrdersPage from './pages/OrdersPage';
import ProductionsPage from './pages/ProductionsPage';
import ConsultationsPage from './pages/ConsultationsPage';
import ChatbotPage from './pages/ChatbotPage';

const menus = [
  { to: '/', label: '📊 대시보드' },
  { to: '/customers', label: '👥 고객 관리' },
  { to: '/orders', label: '🛒 주문 관리' },
  { to: '/productions', label: '🏭 생산 관리' },
  { to: '/consultations', label: '📝 상담 & AI 요약' },
  { to: '/chatbot', label: '🤖 AI 고객 챗봇' }
];

export default function App() {
  return (
    <div className="d-flex min-vh-100">
      <aside className="bg-dark text-white p-3" style={{ width: '240px', flexShrink: 0 }}>
        <h5 className="fw-bold mb-4">CRM Admin</h5>
        <nav className="nav flex-column gap-1">
          {menus.map((m) => (
            <NavLink
              key={m.to}
              to={m.to}
              end={m.to === '/'}
              className={({ isActive }) =>
                `nav-link rounded px-3 py-2 ${isActive ? 'bg-primary text-white fw-semibold' : 'text-light'}`
              }
            >
              {m.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="flex-grow-1 p-4">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/customers" element={<CustomersPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/productions" element={<ProductionsPage />} />
          <Route path="/consultations" element={<ConsultationsPage />} />
          <Route path="/chatbot" element={<ChatbotPage />} />
        </Routes>
      </main>
    </div>
  );
}
