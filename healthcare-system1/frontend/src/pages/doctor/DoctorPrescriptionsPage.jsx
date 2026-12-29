import { useEffect, useState } from 'react';
import { createPrescription, listPrescriptions } from '../../api/medicalApi';
import { listPatients } from '../../api/patientApi';

export default function DoctorPrescriptionsPage() {
  const [items, setItems] = useState([]);
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    patientMemberId: '', medicineName: '', dosage: '', frequency: '', durationDays: '', notes: '',
  });

  const load = async () => {
    const [rx, p] = await Promise.all([listPrescriptions({ size: 50 }), listPatients({ size: 50 })]);
    setItems(rx.data.content || []);
    setPatients(p.data.content || []);
  };
  useEffect(() => { load().catch(console.error); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await createPrescription({
      patientMemberId: Number(form.patientMemberId),
      notes: form.notes,
      items: [{
        medicineName: form.medicineName,
        dosage: form.dosage,
        frequency: form.frequency,
        durationDays: form.durationDays,
      }],
    });
    load();
  };

  return (
    <div>
      <h2 className="page-title">처방전 작성</h2>
      <p className="page-desc">약품명, 복용법, 기간을 등록합니다.</p>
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
            {['medicineName', 'dosage', 'frequency', 'durationDays', 'notes'].map((k) => (
              <div className="mb-2" key={k}>
                <label className="form-label">{k}</label>
                <input className="form-control" value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} required={k !== 'notes'} />
              </div>
            ))}
            <button className="btn btn-primary">등록</button>
          </form>
        </div>
        <div className="col-lg-8">
          <div className="panel">
            {items.map((p) => (
              <div key={p.id} className="border-bottom py-2">
                <div className="fw-semibold">{p.prescribedDate} / member {p.patientMemberId}</div>
                <ul>{(p.items || []).map((i) => <li key={i.id}>{i.medicineName} {i.dosage} {i.frequency}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
