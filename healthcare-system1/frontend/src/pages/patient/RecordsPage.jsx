import { useEffect, useState } from 'react';
import { listMedicalRecords } from '../../api/medicalApi';

export default function RecordsPage() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    listMedicalRecords({ size: 50 }).then((r) => setItems(r.data.content || [])).catch(console.error);
  }, []);
  return (
    <div>
      <h2 className="page-title">진료 이력</h2>
      <p className="page-desc">과거 진료 기록과 진단 내용을 조회합니다.</p>
      <div className="panel">
        <table className="table">
          <thead><tr><th>날짜</th><th>의사</th><th>진단</th><th>소견</th></tr></thead>
          <tbody>
            {items.map((r) => (
              <tr key={r.id}><td>{r.visitDate}</td><td>{r.doctorName}</td><td>{r.diagnosis}</td><td>{r.opinion}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
