import { useEffect, useState } from 'react';
import { myAppointments, updateAppointmentStatus } from '../../api/appointmentApi';

export default function DoctorAppointmentsPage() {
  const [list, setList] = useState([]);
  const load = () => myAppointments({ size: 50 }).then((r) => setList(r.data.content || []));
  useEffect(() => { load().catch(console.error); }, []);

  const setStatus = async (id, status) => {
    await updateAppointmentStatus(id, { status });
    load();
  };

  return (
    <div>
      <h2 className="page-title">진료 예약 현황</h2>
      <p className="page-desc">예약을 확정하거나 완료 처리합니다.</p>
      <div className="panel">
        <table className="table">
          <thead><tr><th>일시</th><th>환자</th><th>상태</th><th>처리</th></tr></thead>
          <tbody>
            {list.map((a) => (
              <tr key={a.id}>
                <td>{a.appointmentDate} {a.appointmentTime}</td>
                <td>{a.patientName}</td>
                <td>{a.status}</td>
                <td className="d-flex gap-1">
                  <button className="btn btn-sm btn-outline-primary" onClick={() => setStatus(a.id, 'CONFIRMED')}>확정</button>
                  <button className="btn btn-sm btn-outline-success" onClick={() => setStatus(a.id, 'COMPLETED')}>완료</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => setStatus(a.id, 'CANCELLED')}>취소</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
