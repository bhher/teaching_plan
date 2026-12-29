import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: 'patient@hospital.com', password: 'patient123!' });
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setPending(true);
    setError('');
    try {
      const user = await login(form.email, form.password);
      navigate(user.role === 'ADMIN' ? '/admin' : user.role === 'DOCTOR' ? '/doctor' : '/patient');
    } catch (err) {
      setError(err.response?.data?.message || '로그인에 실패했습니다.');
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={onSubmit}>
        <p className="text-muted mb-1">Patient Care Hub</p>
        <h1 className="mb-3">로그인</h1>
        <p className="text-muted mb-4">환자 · 의사 · 관리자 계정으로 접속하세요.</p>
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="mb-3">
          <label className="form-label">이메일</label>
          <input className="form-control" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div className="mb-4">
          <label className="form-label">비밀번호</label>
          <input type="password" className="form-control" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </div>
        <button className="btn btn-primary w-100 mb-3" disabled={pending}>{pending ? '처리 중...' : '로그인'}</button>
        <div className="small text-muted mb-2">데모: patient@hospital.com / patient123!</div>
        <div className="small text-muted mb-3">doctor@hospital.com / doctor123! · admin@hospital.com / admin123!</div>
        <Link to="/register">회원가입</Link>
      </form>
    </div>
  );
}
