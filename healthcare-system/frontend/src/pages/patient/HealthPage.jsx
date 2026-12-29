import { useEffect, useState } from 'react';
import { getMyPatient, upsertMyPatient } from '../../api/patientApi';

const empty = {
  name: '', phone: '', birthDate: '', gender: '', bloodType: '',
  allergies: '', medicalHistory: '', medications: '', guardianName: '', guardianPhone: '',
};

export default function HealthPage() {
  const [form, setForm] = useState(empty);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    getMyPatient()
      .then((r) => setForm({ ...empty, ...r.data, birthDate: r.data.birthDate || '' }))
      .catch(() => setForm(empty));
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await upsertMyPatient(form);
      setMsg('건강 정보가 저장되었습니다.');
    } catch (err) {
      setMsg(err.response?.data?.message || '저장 실패');
    }
  };

  return (
    <div>
      <h2 className="page-title">건강 정보 관리</h2>
      <p className="page-desc">혈액형, 알레르기, 병력, 복용 약물 정보를 관리합니다.</p>
      {msg && <div className="alert alert-info">{msg}</div>}
      <form className="panel" style={{ maxWidth: 720 }} onSubmit={onSubmit}>
        <div className="row g-3">
          {Object.keys(empty).map((key) => (
            <div className="col-md-6" key={key}>
              <label className="form-label">{key}</label>
              <input
                type={key === 'birthDate' ? 'date' : 'text'}
                className="form-control"
                value={form[key] || ''}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              />
            </div>
          ))}
        </div>
        <button className="btn btn-primary mt-3">저장</button>
      </form>
    </div>
  );
}
