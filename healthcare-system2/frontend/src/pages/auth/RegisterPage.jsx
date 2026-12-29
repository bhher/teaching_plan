import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../../api/authApi';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: '', password: '', name: '', phone: '', role: 'PATIENT',
  });
  const [error, setError] = useState('');
  const [ok, setOk] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(form);
      setOk('회원가입이 완료되었습니다. 로그인해주세요.');
      setTimeout(() => navigate('/login'), 800);
    } catch (err) {
      setError(err.response?.data?.message || '회원가입 실패');
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={onSubmit}>
        <h1 className="mb-3">회원가입</h1>
        {error && <div className="alert alert-danger">{error}</div>}
        {ok && <div className="alert alert-success">{ok}</div>}
        {['email', 'password', 'name', 'phone'].map((key) => (
          <div className="mb-3" key={key}>
            <label className="form-label">{key}</label>
            <input
              type={key === 'password' ? 'password' : 'text'}
              className="form-control"
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              required={key !== 'phone'}
            />
          </div>
        ))}
        <div className="mb-4">
          <label className="form-label">역할</label>
          <select className="form-select" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="PATIENT">환자</option>
            <option value="DOCTOR">의사</option>
          </select>
        </div>
        <button className="btn btn-primary w-100 mb-3">가입하기</button>
        <Link to="/login">로그인으로</Link>
      </form>
    </div>
  );
}
