import { useEffect, useState } from 'react';
import { appointmentStats, myAppointments } from '../../api/appointmentApi';

export default function DoctorDashboard() {
  const [stats, setStats] = useState({ todayCount: 0, completedCount: 0, requestedCount: 0, confirmedCount: 0 });
  const [list, setList] = useState([]);

  useEffect(() => {
    Promise.all([appointmentStats(), myAppointments({ size: 10 })])
      .then(([s, a]) => {
        setStats(s.data);
        setList(a.data.content || []);
      })
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2 className="page-title">의사 대시보드</h2>
      <p className="page-desc">오늘의 예약과 진료 현황을 확인합니다.</p>
      <div className="stat-grid">
        <div className="stat-card"><div className="stat-label">금일 예약</div><div className="stat-value">{stats.todayCount}</div></div>
        <div className="stat-card"><div className="stat-label">요청</div><div className="stat-value">{stats.requestedCount}</div></div>
        <div className="stat-card"><div className="stat-label">확정</div><div className="stat-value">{stats.confirmedCount}</div></div>
        <div className="stat-card"><div className="stat-label">완료</div><div className="stat-value">{stats.completedCount}</div></div>
      </div>
      <div className="panel">
        <h5>내 예약 목록</h5>
        <table className="table mt-3">
          <thead><tr><th>일시</th><th>환자</th><th>상태</th><th>사유</th></tr></thead>
          <tbody>
            {list.map((a) => (
              <tr key={a.id}><td>{a.appointmentDate} {a.appointmentTime}</td><td>{a.patientName}</td><td>{a.status}</td><td>{a.reason}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
