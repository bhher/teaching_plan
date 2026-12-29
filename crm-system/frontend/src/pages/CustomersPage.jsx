import { useEffect, useState } from 'react';
import api from '../api/client';

const emptyForm = {
  name: '', company: '', email: '', phone: '', grade: 'SILVER', region: '서울', status: 'ACTIVE'
};

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const load = async (q = '') => {
    const res = await api.get('/customers', { params: q ? { keyword: q } : {} });
    setCustomers(res.data);
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/customers/${editingId}`, form);
    } else {
      await api.post('/customers', form);
    }
    setForm(emptyForm);
    setEditingId(null);
    load(keyword);
  };

  const handleEdit = (c) => {
    setEditingId(c.id);
    setForm({
      name: c.name, company: c.company || '', email: c.email, phone: c.phone || '',
      grade: c.grade, region: c.region || '', status: c.status
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return;
    await api.delete(`/customers/${id}`);
    load(keyword);
  };

  return (
    <div>
      <h3 className="fw-bold mb-3">고객 관리 (CRUD)</h3>

      <form onSubmit={handleSubmit} className="card shadow-sm border-0 p-3 mb-4">
        <div className="row g-2">
          <div className="col-md-2">
            <input className="form-control" placeholder="이름*" required value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="col-md-2">
            <input className="form-control" placeholder="회사" value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })} />
          </div>
          <div className="col-md-2">
            <input className="form-control" type="email" placeholder="이메일*" required value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="col-md-2">
            <input className="form-control" placeholder="연락처" value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div className="col-md-1">
            <select className="form-select" value={form.grade}
              onChange={(e) => setForm({ ...form, grade: e.target.value })}>
              <option>VIP</option><option>GOLD</option><option>SILVER</option><option>BRONZE</option>
            </select>
          </div>
          <div className="col-md-1">
            <input className="form-control" placeholder="지역" value={form.region}
              onChange={(e) => setForm({ ...form, region: e.target.value })} />
          </div>
          <div className="col-md-2 d-flex gap-1">
            <button className="btn btn-primary w-100" type="submit">
              {editingId ? '수정' : '등록'}
            </button>
            {editingId && (
              <button className="btn btn-secondary" type="button"
                onClick={() => { setEditingId(null); setForm(emptyForm); }}>취소</button>
            )}
          </div>
        </div>
      </form>

      <div className="input-group mb-3" style={{ maxWidth: 360 }}>
        <input className="form-control" placeholder="이름 또는 회사 검색" value={keyword}
          onChange={(e) => setKeyword(e.target.value)} />
        <button className="btn btn-outline-secondary" onClick={() => load(keyword)}>검색</button>
      </div>

      <div className="card shadow-sm border-0">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>ID</th><th>이름</th><th>회사</th><th>이메일</th><th>연락처</th><th>등급</th><th>지역</th><th>상태</th><th>관리</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td className="fw-semibold">{c.name}</td>
                <td>{c.company}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
                <td><span className="badge bg-info text-dark">{c.grade}</span></td>
                <td>{c.region}</td>
                <td><span className="badge bg-secondary">{c.status}</span></td>
                <td>
                  <button className="btn btn-sm btn-outline-primary me-1" onClick={() => handleEdit(c)}>수정</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(c.id)}>삭제</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
