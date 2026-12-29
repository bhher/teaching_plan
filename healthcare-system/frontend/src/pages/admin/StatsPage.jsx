import { useEffect, useState } from 'react';
import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { appointmentStats, allAppointments } from '../../api/appointmentApi';
import { listDoctors } from '../../api/doctorApi';

const COLORS = ['#1f6feb', '#0f766e', '#14325a', '#60a5fa', '#94a3b8'];

export default function StatsPage() {
  const [stats, setStats] = useState({});
  const [deptStats, setDeptStats] = useState([]);

  useEffect(() => {
    Promise.all([appointmentStats(), allAppointments({ size: 200 }), listDoctors({ size: 100 })])
      .then(([s, a]) => {
        setStats(s.data);
        const map = {};
        (a.data.content || []).forEach((item) => {
          const key = item.departmentName || '미지정';
          map[key] = (map[key] || 0) + 1;
        });
        setDeptStats(Object.entries(map).map(([name, value]) => ({ name, value })));
      })
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2 className="page-title">병원 통계</h2>
      <p className="page-desc">예약 상태와 진료과별 현황을 시각화합니다.</p>
      <div className="stat-grid">
        <div className="stat-card"><div className="stat-label">금일 예약</div><div className="stat-value">{stats.todayCount || 0}</div></div>
        <div className="stat-card"><div className="stat-label">요청</div><div className="stat-value">{stats.requestedCount || 0}</div></div>
        <div className="stat-card"><div className="stat-label">확정</div><div className="stat-value">{stats.confirmedCount || 0}</div></div>
        <div className="stat-card"><div className="stat-label">완료</div><div className="stat-value">{stats.completedCount || 0}</div></div>
      </div>
      <div className="panel" style={{ height: 380 }}>
        <h5>진료과목별 예약</h5>
        <ResponsiveContainer width="100%" height="90%">
          <PieChart>
            <Pie data={deptStats} dataKey="value" nameKey="name" outerRadius={110} label>
              {deptStats.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
