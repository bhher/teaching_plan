import { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { listMembers } from '../../api/authApi';
import { appointmentStats, allAppointments } from '../../api/appointmentApi';
import { listDoctors } from '../../api/doctorApi';
import { listPatients } from '../../api/patientApi';

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ patients: 0, doctors: 0, members: 0 });
  const [stats, setStats] = useState({ todayCount: 0, completedCount: 0, requestedCount: 0, confirmedCount: 0 });
  const [chart, setChart] = useState([]);

  useEffect(() => {
    Promise.all([
      listPatients({ size: 1 }),
      listDoctors({ size: 1 }),
      listMembers({ size: 1 }),
      appointmentStats(),
      allAppointments({ size: 100 }),
    ]).then(([p, d, m, s, a]) => {
      setCounts({
        patients: p.data.totalElements || 0,
        doctors: d.data.totalElements || 0,
        members: m.data.totalElements || 0,
      });
      setStats(s.data);
      const map = {};
      (a.data.content || []).forEach((item) => {
        const key = (item.appointmentDate || '').slice(0, 7) || 'unknown';
        map[key] = (map[key] || 0) + 1;
      });
      setChart(Object.entries(map).map(([month, count]) => ({ month, count })));
    }).catch(console.error);
  }, []);

  return (
    <div>
      <h2 className="page-title">관리자 대시보드</h2>
      <p className="page-desc">병원 운영 지표와 예약 통계를 확인합니다.</p>
      <div className="stat-grid">
        <div className="stat-card"><div className="stat-label">전체 회원</div><div className="stat-value">{counts.members}</div></div>
        <div className="stat-card"><div className="stat-label">환자</div><div className="stat-value">{counts.patients}</div></div>
        <div className="stat-card"><div className="stat-label">의료진</div><div className="stat-value">{counts.doctors}</div></div>
        <div className="stat-card"><div className="stat-label">금일 예약</div><div className="stat-value">{stats.todayCount}</div></div>
      </div>
      <div className="panel" style={{ height: 360 }}>
        <h5 className="mb-3">월별 예약 통계</h5>
        <ResponsiveContainer width="100%" height="85%">
          <BarChart data={chart}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" fill="#1f6feb" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
