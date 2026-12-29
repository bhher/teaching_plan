import { useEffect, useState } from 'react';
import { createDoctorForMember, doctorPhotoSrc, listDepartments, listDoctors, uploadDoctorPhoto } from '../../api/doctorApi';
import { listMembers } from '../../api/authApi';

export default function AdminDoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [members, setMembers] = useState([]);
  const [form, setForm] = useState({
    memberId: '', name: '', specialty: '', departmentId: '',
    availableHours: '09:00-17:00', phone: '', bio: '',
  });
  const [msg, setMsg] = useState('');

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
    setMsg('의사가 등록되었습니다. 목록에서 사진을 올릴 수 있습니다.');
    load();
  };

  const onPhoto = async (doctorId, file) => {
    if (!file) return;
    try {
      await uploadDoctorPhoto(doctorId, file);
      setMsg('사진이 업로드되었습니다.');
      load();
    } catch (err) {
      setMsg(err.response?.data?.message || '사진 업로드 실패');
    }
  };

  return (
    <div>
      <h2 className="page-title">의료진 관리</h2>
      <p className="page-desc">의사 프로필·진료과 연결, 사진 업로드</p>
      {msg && <div className="alert alert-info">{msg}</div>}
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
            <table className="table align-middle">
              <thead>
                <tr><th>사진</th><th>이름</th><th>진료과</th><th>전문</th><th>사진 업로드</th></tr>
              </thead>
              <tbody>
                {doctors.map((d) => (
                  <tr key={d.id}>
                    <td>
                      {d.photoUrl ? (
                        <img src={doctorPhotoSrc(d.photoUrl)} alt={d.name} className="doctor-thumb" />
                      ) : (
                        <div className="doctor-thumb placeholder">No Photo</div>
                      )}
                    </td>
                    <td>{d.name}</td>
                    <td>{d.departmentName}</td>
                    <td>{d.specialty}</td>
                    <td>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/gif,image/webp"
                        className="form-control form-control-sm"
                        onChange={(e) => onPhoto(d.id, e.target.files?.[0])}
                      />
                    </td>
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
