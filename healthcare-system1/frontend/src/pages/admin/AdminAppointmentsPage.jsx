import { useEffect, useState } from 'react';
import { allAppointments, updateAppointmentStatus } from '../../api/appointmentApi';

export default function AdminAppointmentsPage() {
  const [status, setStatus] = useState('');
  const [items, setItems] = useState([]);
  const load = () => allAppointments({ status: status || undefined, size: 50 }).then((r) => setItems(r.data.content || []));
  useEffect(() => { load().catch(console.error); }, []);

  return (
    <div>
      <h2 className="page-title">예약 관리</h2>
      <p className="page-desc">전체 예약 현황을 관리합니다.</p>
      <div className="panel mb-3 d-flex gap-2">
        <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">전체</option>
          {['REQUESTED', 'CONFIRMED', 'CANCELLED', 'COMPLETED', 'NO_SHOW'].map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <button className="btn btn-primary" onClick={() => load()}>조회</button>
      </div>
      <div className="panel">
        <table className="table">
          <thead><tr><th>일시</th><th>환자</th><th>의사</th><th>상태</th><th></th></tr></thead>
          <tbody>
            {items.map((a) => (
              <tr key={a.id}>
                <td>{a.appointmentDate} {a.appointmentTime}</td>
                <td>{a.patientName}</td>
                <td>{a.doctorName}</td>
                <td>{a.status}</td>
                <td>
                  <button className="btn btn-sm btn-outline-success me-1" onClick={() => updateAppointmentStatus(a.id, { status: 'CONFIRMED' }).then(load)}>확정</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => updateAppointmentStatus(a.id, { status: 'CANCELLED' }).then(load)}>취소</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
