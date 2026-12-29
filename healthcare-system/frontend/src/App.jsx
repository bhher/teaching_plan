import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import ProtectedRoute from './routes/ProtectedRoute';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import MyPage from './pages/common/MyPage';
import NotificationsPage from './pages/common/NotificationsPage';
import PatientDashboard from './pages/patient/PatientDashboard';
import DoctorsPage from './pages/patient/DoctorsPage';
import DoctorDetailPage from './pages/patient/DoctorDetailPage';
import AppointmentsPage from './pages/patient/AppointmentsPage';
import RecordsPage from './pages/patient/RecordsPage';
import PrescriptionsPage from './pages/patient/PrescriptionsPage';
import TestsPage from './pages/patient/TestsPage';
import HealthPage from './pages/patient/HealthPage';
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import DoctorPatientsPage from './pages/doctor/DoctorPatientsPage';
import DoctorAppointmentsPage from './pages/doctor/DoctorAppointmentsPage';
import DoctorRecordsPage from './pages/doctor/DoctorRecordsPage';
import DoctorPrescriptionsPage from './pages/doctor/DoctorPrescriptionsPage';
import DoctorTestsPage from './pages/doctor/DoctorTestsPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import MembersPage from './pages/admin/MembersPage';
import AdminDoctorsPage from './pages/admin/AdminDoctorsPage';
import DepartmentsPage from './pages/admin/DepartmentsPage';
import AdminAppointmentsPage from './pages/admin/AdminAppointmentsPage';
import StatsPage from './pages/admin/StatsPage';
import NoticesPage from './pages/admin/NoticesPage';
import { useAuth } from './contexts/AuthContext';

function HomeRedirect() {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-5 text-center">로딩 중...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'ADMIN') return <Navigate to="/admin" replace />;
  if (user.role === 'DOCTOR') return <Navigate to="/doctor" replace />;
  return <Navigate to="/patient" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/" element={<HomeRedirect />} />

      <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route path="/mypage" element={<MyPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />

        <Route path="/patient" element={<ProtectedRoute roles={['PATIENT']}><PatientDashboard /></ProtectedRoute>} />
        <Route path="/patient/doctors" element={<ProtectedRoute roles={['PATIENT']}><DoctorsPage /></ProtectedRoute>} />
        <Route path="/patient/doctors/:id" element={<ProtectedRoute roles={['PATIENT']}><DoctorDetailPage /></ProtectedRoute>} />
        <Route path="/patient/appointments" element={<ProtectedRoute roles={['PATIENT']}><AppointmentsPage /></ProtectedRoute>} />
        <Route path="/patient/records" element={<ProtectedRoute roles={['PATIENT']}><RecordsPage /></ProtectedRoute>} />
        <Route path="/patient/prescriptions" element={<ProtectedRoute roles={['PATIENT']}><PrescriptionsPage /></ProtectedRoute>} />
        <Route path="/patient/tests" element={<ProtectedRoute roles={['PATIENT']}><TestsPage /></ProtectedRoute>} />
        <Route path="/patient/health" element={<ProtectedRoute roles={['PATIENT']}><HealthPage /></ProtectedRoute>} />

        <Route path="/doctor" element={<ProtectedRoute roles={['DOCTOR']}><DoctorDashboard /></ProtectedRoute>} />
        <Route path="/doctor/patients" element={<ProtectedRoute roles={['DOCTOR']}><DoctorPatientsPage /></ProtectedRoute>} />
        <Route path="/doctor/appointments" element={<ProtectedRoute roles={['DOCTOR']}><DoctorAppointmentsPage /></ProtectedRoute>} />
        <Route path="/doctor/records" element={<ProtectedRoute roles={['DOCTOR']}><DoctorRecordsPage /></ProtectedRoute>} />
        <Route path="/doctor/prescriptions" element={<ProtectedRoute roles={['DOCTOR']}><DoctorPrescriptionsPage /></ProtectedRoute>} />
        <Route path="/doctor/tests" element={<ProtectedRoute roles={['DOCTOR']}><DoctorTestsPage /></ProtectedRoute>} />

        <Route path="/admin" element={<ProtectedRoute roles={['ADMIN']}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/members" element={<ProtectedRoute roles={['ADMIN']}><MembersPage /></ProtectedRoute>} />
        <Route path="/admin/doctors" element={<ProtectedRoute roles={['ADMIN']}><AdminDoctorsPage /></ProtectedRoute>} />
        <Route path="/admin/departments" element={<ProtectedRoute roles={['ADMIN']}><DepartmentsPage /></ProtectedRoute>} />
        <Route path="/admin/appointments" element={<ProtectedRoute roles={['ADMIN']}><AdminAppointmentsPage /></ProtectedRoute>} />
        <Route path="/admin/stats" element={<ProtectedRoute roles={['ADMIN']}><StatsPage /></ProtectedRoute>} />
        <Route path="/admin/notices" element={<ProtectedRoute roles={['ADMIN']}><NoticesPage /></ProtectedRoute>} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
