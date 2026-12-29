import { useEffect, useState } from 'react';
import { listPatients } from '../../api/patientApi';

export default function DoctorPatientsPage() {
  const [q, setQ] = useState('');
  const [items, setItems] = useState([]);
  const load = () => listPatients({ q, size: 50 }).then((r) => setItems(r.data.content || []));
  useEffect(() => { load().catch(console.error); }, []);

  return (
    <div>
      <h2 className="page-title">담당 환자</h2>
      <p className="page-desc">환자 기본 정보와 건강 정보를 조회합니다.</p>
      <div className="panel mb-3 d-flex gap-2">
        <input className="form-control" value={q} onChange={(e) => setQ(e.target.value)} placeholder="환자명" />
        <button className="btn btn-primary" onClick={() => load()}>검색</button>
      </div>
      <div className="panel">
        <table className="table">
          <thead><tr><th>이름</th><th>연락처</th><th>혈액형</th><th>알레르기</th><th>병력</th></tr></thead>
          <tbody>
            {items.map((p) => (
              <tr key={p.id}><td>{p.name}</td><td>{p.phone}</td><td>{p.bloodType}</td><td>{p.allergies}</td><td>{p.medicalHistory}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
