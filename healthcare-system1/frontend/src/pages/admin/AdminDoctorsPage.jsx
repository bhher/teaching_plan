import { useEffect, useState } from 'react';
import { createDoctorForMember, listDepartments, listDoctors } from '../../api/doctorApi';
import { listMembers } from '../../api/authApi';

export default function AdminDoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [members, setMembers] = useState([]);
  const [form, setForm] = useState({ memberId: '', name: '', specialty: '', departmentId: '', availableHours: '09:00-17:00', phone: '', bio: '' });

  const load = async () => {
    const [d, dep, m] = await Promise.all([listDoctors({ size: 50 }), listDepartments(), listMembers({ size: 100 })]);
    setDoctors(d.data.content || []);
    setDepartments(dep.data || []);
    setMembers((m.data.content || []).filter((x) => x.role === 'DOCTOR'));
  };
  useEffect(() => { load().catch(console.error); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await createDoctorForMember(form.memberId, {
      name: form.name,
      specialty: form.specialty,
      departmentId: Number(form.departmentId),
      availableHours: form.availableHours,
      phone: form.phone,
      bio: form.bio,
    });
    load();
  };

  return (
    <div>
      <h2 className="page-title">의료진 관리</h2>
      <p className="page-desc">의사 프로필과 진료과를 연결합니다.</p>
      <div className="row g-3">
        <div className="col-lg-4">
          <form className="panel" onSubmit={submit}>
            <div className="mb-2">
              <label className="form-label">의사 회원</label>
              <select className="form-select" value={form.memberId} onChange={(e) => setForm({ ...form, memberId: e.target.value })} required>
                <option value="">선택</option>
                {members.map((m) => <option key={m.id} value={m.id}>{m.name} ({m.email})</option>)}
              </select>
            </div>
            {['name', 'specialty', 'phone', 'availableHours', 'bio'].map((k) => (
              <div className="mb-2" key={k}>
                <label className="form-label">{k}</label>
                <input className="form-control" value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} required={k !== 'bio'} />
              </div>
            ))}
            <div className="mb-2">
              <label className="form-label">진료과</label>
              <select className="form-select" value={form.departmentId} onChange={(e) => setForm({ ...form, departmentId: e.target.value })} required>
                <option value="">선택</option>
                {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </div>
            <button className="btn btn-primary">등록</button>
          </form>
        </div>
        <div className="col-lg-8">
          <div className="panel">
            <table className="table">
              <thead><tr><th>이름</th><th>진료과</th><th>전문</th><th>시간</th></tr></thead>
              <tbody>
                {doctors.map((d) => <tr key={d.id}><td>{d.name}</td><td>{d.departmentName}</td><td>{d.specialty}</td><td>{d.availableHours}</td></tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
