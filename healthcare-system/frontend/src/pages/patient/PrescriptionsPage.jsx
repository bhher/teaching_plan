import { useEffect, useState } from 'react';
import { listPrescriptions } from '../../api/medicalApi';

export default function PrescriptionsPage() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    listPrescriptions({ size: 50 }).then((r) => setItems(r.data.content || [])).catch(console.error);
  }, []);
  return (
    <div>
      <h2 className="page-title">처방전</h2>
      <p className="page-desc">처방 약품과 복용 방법을 확인합니다.</p>
      <div className="panel">
        {items.map((p) => (
          <div key={p.id} className="border-bottom py-3">
            <div className="fw-semibold">처방일 {p.prescribedDate}</div>
            <div className="small text-muted mb-2">{p.notes || '-'}</div>
            <ul className="mb-0">
              {(p.items || []).map((i) => (
                <li key={i.id}>{i.medicineName} / {i.dosage} / {i.frequency} / {i.durationDays}일</li>
              ))}
            </ul>
          </div>
        ))}
        {items.length === 0 && <div className="text-muted">처방전이 없습니다.</div>}
      </div>
    </div>
  );
}
