import { useEffect, useState } from 'react';
import { createTestResult, listTestResults } from '../../api/medicalApi';
import { listPatients } from '../../api/patientApi';

export default function DoctorTestsPage() {
  const [items, setItems] = useState([]);
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    patientMemberId: '', testName: '', testDate: '', resultValue: '', referenceRange: '', notes: '',
  });

  const load = async () => {
    const [t, p] = await Promise.all([listTestResults({ size: 50 }), listPatients({ size: 50 })]);
    setItems(t.data.content || []);
    setPatients(p.data.content || []);
  };
  useEffect(() => { load().catch(console.error); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await createTestResult({ ...form, patientMemberId: Number(form.patientMemberId) });
    load();
  };

  return (
    <div>
      <h2 className="page-title">검사 결과 등록</h2>
      <p className="page-desc">검사 결과와 참고 범위를 등록합니다.</p>
      <div className="row g-3">
        <div className="col-lg-4">
          <form className="panel" onSubmit={submit}>
            <div className="mb-2">
              <label className="form-label">환자</label>
              <select className="form-select" value={form.patientMemberId} onChange={(e) => setForm({ ...form, patientMemberId: e.target.value })} required>
                <option value="">선택</option>
                {patients.map((p) => <option key={p.id} value={p.memberId}>{p.name}</option>)}
              </select>
            </div>
            {['testName', 'testDate', 'resultValue', 'referenceRange', 'notes'].map((k) => (
              <div className="mb-2" key={k}>
                <label className="form-label">{k}</label>
                <input type={k === 'testDate' ? 'date' : 'text'} className="form-control" value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} required={k !== 'notes'} />
              </div>
            ))}
            <button className="btn btn-primary">등록</button>
          </form>
        </div>
        <div className="col-lg-8">
          <div className="panel">
            <table className="table">
              <thead><tr><th>날짜</th><th>환자</th><th>검사</th><th>결과</th><th>참고</th></tr></thead>
              <tbody>
                {items.map((t) => (
                  <tr key={t.id}><td>{t.testDate}</td><td>{t.patientMemberId}</td><td>{t.testName}</td><td>{t.resultValue}</td><td>{t.referenceRange}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
