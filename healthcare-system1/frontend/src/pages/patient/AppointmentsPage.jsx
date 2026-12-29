import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { createAppointment, myAppointments, updateAppointmentStatus } from '../../api/appointmentApi';
import { listDoctors } from '../../api/doctorApi';
import { getMyPatient } from '../../api/patientApi';
import { useAuth } from '../../contexts/AuthContext';

export default function AppointmentsPage() {
  const { user } = useAuth();
  const location = useLocation();
  const [list, setList] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [patient, setPatient] = useState(null);
  const [form, setForm] = useState({
    doctorId: location.state?.doctor?.id || '',
    appointmentDate: '',
    appointmentTime: '09:00',
    reason: '',
  });
  const [msg, setMsg] = useState('');

  const load = async () => {
    const [a, d] = await Promise.all([myAppointments({ size: 50 }), listDoctors({ size: 50 })]);
    setList(a.data.content || []);
    setDoctors(d.data.content || []);
    try {
      const p = await getMyPatient();
      setPatient(p.data);
    } catch {
      setPatient(null);
    }
  };

  useEffect(() => { load().catch(console.error); }, []);

  const submit = async (e) => {
    e.preventDefault();
    const doctor = doctors.find((d) => String(d.id) === String(form.doctorId));
    if (!doctor) return setMsg('의사를 선택하세요.');
    try {
      await createAppointment({
        patientId: patient?.id,
        patientName: patient?.name || user.name,
        doctorId: doctor.id,
        doctorMemberId: doctor.memberId,
        doctorName: doctor.name,
        departmentId: doctor.departmentId,
        departmentName: doctor.departmentName,
        appointmentDate: form.appointmentDate,
        appointmentTime: form.appointmentTime.length === 5 ? `${form.appointmentTime}:00` : form.appointmentTime,
        reason: form.reason,
      });
      setMsg('예약이 신청되었습니다.');
      load();
    } catch (err) {
      setMsg(err.response?.data?.message || '예약 실패');
    }
  };

  const cancel = async (id) => {
    await updateAppointmentStatus(id, { status: 'CANCELLED', cancelReason: '환자 요청' });
    load();
  };

  return (
    <div>
      <h2 className="page-title">진료 예약</h2>
      <p className="page-desc">의료진을 선택하고 예약을 신청하거나 취소합니다.</p>
      {msg && <div className="alert alert-info">{msg}</div>}
      <div className="row g-3">
        <div className="col-lg-5">
          <form className="panel" onSubmit={submit}>
            <h5 className="mb-3">예약 신청</h5>
            <div className="mb-3">
              <label className="form-label">의사</label>
              <select className="form-select" value={form.doctorId} onChange={(e) => setForm({ ...form, doctorId: e.target.value })} required>
                <option value="">선택</option>
                {doctors.map((d) => <option key={d.id} value={d.id}>{d.name} ({d.departmentName})</option>)}
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">날짜</label>
              <input type="date" className="form-control" value={form.appointmentDate} onChange={(e) => setForm({ ...form, appointmentDate: e.target.value })} required />
            </div>
            <div className="mb-3">
              <label className="form-label">시간</label>
              <input type="time" className="form-control" value={form.appointmentTime} onChange={(e) => setForm({ ...form, appointmentTime: e.target.value })} required />
            </div>
            <div className="mb-3">
              <label className="form-label">사유</label>
              <textarea className="form-control" rows={3} value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
            </div>
            <button className="btn btn-primary">신청</button>
          </form>
        </div>
        <div className="col-lg-7">
          <div className="panel">
            <h5 className="mb-3">나의 예약 내역</h5>
            <table className="table">
              <thead><tr><th>일시</th><th>의사</th><th>상태</th><th></th></tr></thead>
              <tbody>
                {list.map((a) => (
                  <tr key={a.id}>
                    <td>{a.appointmentDate} {a.appointmentTime}</td>
                    <td>{a.doctorName}</td>
                    <td>{a.status}</td>
                    <td>
                      {['REQUESTED', 'CONFIRMED'].includes(a.status) && (
                        <button className="btn btn-sm btn-outline-danger" onClick={() => cancel(a.id)}>취소</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
