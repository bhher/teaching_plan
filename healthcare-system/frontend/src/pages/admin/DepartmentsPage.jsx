import { useEffect, useState } from 'react';
import { createDepartment, listDepartments, updateDepartment } from '../../api/doctorApi';

export default function DepartmentsPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: '', description: '' });
  const [editId, setEditId] = useState(null);

  const load = () => listDepartments().then((r) => setItems(r.data || []));
  useEffect(() => { load().catch(console.error); }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (editId) await updateDepartment(editId, form);
    else await createDepartment(form);
    setForm({ name: '', description: '' });
    setEditId(null);
    load();
  };

  return (
    <div>
      <h2 className="page-title">진료과목 관리</h2>
      <p className="page-desc">병원 진료과목을 등록·수정합니다.</p>
      <div className="row g-3">
        <div className="col-md-4">
          <form className="panel" onSubmit={submit}>
            <div className="mb-2"><label className="form-label">이름</label><input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
            <div className="mb-2"><label className="form-label">설명</label><textarea className="form-control" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            <button className="btn btn-primary">{editId ? '수정' : '등록'}</button>
          </form>
        </div>
        <div className="col-md-8">
          <div className="panel">
            <table className="table">
              <thead><tr><th>이름</th><th>설명</th><th></th></tr></thead>
              <tbody>
                {items.map((d) => (
                  <tr key={d.id}>
                    <td>{d.name}</td><td>{d.description}</td>
                    <td><button className="btn btn-sm btn-outline-primary" onClick={() => { setEditId(d.id); setForm({ name: d.name, description: d.description || '' }); }}>수정</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
