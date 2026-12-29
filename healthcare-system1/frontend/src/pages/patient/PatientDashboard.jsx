import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { myAppointments } from '../../api/appointmentApi';
import { listMedicalRecords } from '../../api/medicalApi';
import { publicNotices } from '../../api/notifyApi';

export default function PatientDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [records, setRecords] = useState([]);
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    Promise.all([
      myAppointments({ size: 5 }),
      listMedicalRecords({ size: 5 }),
      publicNotices(),
    ]).then(([a, r, n]) => {
      setAppointments(a.data.content || []);
      setRecords(r.data.content || []);
      setNotices(n.data || []);
    }).catch(console.error);
  }, []);

  return (
    <div>
      <h2 className="page-title">환자 대시보드</h2>
      <p className="page-desc">예약, 진료 이력, 공지를 한눈에 확인하세요.</p>
      <div className="stat-grid">
        <div className="stat-card"><div className="stat-label">최근 예약</div><div className="stat-value">{appointments.length}</div></div>
        <div className="stat-card"><div className="stat-label">진료 이력</div><div className="stat-value">{records.length}</div></div>
        <div className="stat-card"><div className="stat-label">공지</div><div className="stat-value">{notices.length}</div></div>
        <div className="stat-card"><div className="stat-label">바로가기</div><div className="mt-2"><Link className="btn btn-sm btn-primary" to="/patient/appointments">예약하기</Link></div></div>
      </div>
      <div className="row g-3">
        <div className="col-lg-6">
          <div className="panel">
            <h5>최근 예약</h5>
            <table className="table table-sm mt-3">
              <thead><tr><th>날짜</th><th>의사</th><th>상태</th></tr></thead>
              <tbody>
                {appointments.map((a) => (
                  <tr key={a.id}><td>{a.appointmentDate} {a.appointmentTime}</td><td>{a.doctorName}</td><td>{a.status}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="panel">
            <h5>공지사항</h5>
            {notices.slice(0, 5).map((n) => (
              <div key={n.id} className="border-bottom py-2">
                <div className="fw-semibold">{n.title}</div>
                <div className="small text-muted">{n.content}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
