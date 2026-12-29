import { useEffect, useState } from 'react';
import { createMedicalRecord, listMedicalRecords } from '../../api/medicalApi';
import { listPatients } from '../../api/patientApi';
import { useAuth } from '../../contexts/AuthContext';
import { getMyDoctor } from '../../api/doctorApi';

export default function DoctorRecordsPage() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctor, setDoctor] = useState(null);
  const [form, setForm] = useState({ patientMemberId: '', patientId: '', patientName: '', diagnosis: '', opinion: '', visitDate: '' });
  const [msg, setMsg] = useState('');

  const load = async () => {
    const [r, p, d] = await Promise.all([listMedicalRecords({ size: 50 }), listPatients({ size: 50 }), getMyDoctor().catch(() => ({ data: null }))]);
    setItems(r.data.content || []);
    setPatients(p.data.content || []);
    setDoctor(d.data);
  };

  useEffect(() => { load().catch(console.error); }, []);

  const onPatientChange = (id) => {
    const p = patients.find((x) => String(x.id) === String(id));
    setForm({
      ...form,
      patientId: p?.id || '',
      patientMemberId: p?.memberId || '',
      patientName: p?.name || '',
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      await createMedicalRecord({
        ...form,
        doctorId: doctor?.id,
        doctorName: doctor?.name || user.name,
        visitDate: form.visitDate || undefined,
      });
      setMsg('진료 기록이 등록되었습니다.');
      load();
    } catch (err) {
      setMsg(err.response?.data?.message || '등록 실패');
    }
  };

  return (
    <div>
      <h2 className="page-title">진료 기록 작성</h2>
      <p className="page-desc">진단과 진료 소견을 등록합니다.</p>
      {msg && <div className="alert alert-info">{msg}</div>}
      <div className="row g-3">
        <div className="col-lg-4">
          <form className="panel" onSubmit={submit}>
            <div className="mb-3">
              <label className="form-label">환자</label>
              <select className="form-select" onChange={(e) => onPatientChange(e.target.value)} required>
                <option value="">선택</option>
                {patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            <div className="mb-3"><label className="form-label">진료일</label><input type="date" className="form-control" value={form.visitDate} onChange={(e) => setForm({ ...form, visitDate: e.target.value })} /></div>
            <div className="mb-3"><label className="form-label">진단</label><input className="form-control" value={form.diagnosis} onChange={(e) => setForm({ ...form, diagnosis: e.target.value })} required /></div>
            <div className="mb-3"><label className="form-label">소견</label><textarea className="form-control" rows={4} value={form.opinion} onChange={(e) => setForm({ ...form, opinion: e.target.value })} /></div>
            <button className="btn btn-primary">등록</button>
          </form>
        </div>
        <div className="col-lg-8">
          <div className="panel">
            <table className="table">
              <thead><tr><th>날짜</th><th>환자</th><th>진단</th><th>소견</th></tr></thead>
              <tbody>
                {items.map((r) => <tr key={r.id}><td>{r.visitDate}</td><td>{r.patientName}</td><td>{r.diagnosis}</td><td>{r.opinion}</td></tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
