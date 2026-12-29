import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listDepartments, listDoctors } from '../../api/doctorApi';

export default function DoctorsPage() {
  const [q, setQ] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const load = async () => {
    const [d, docs] = await Promise.all([
      listDepartments(),
      listDoctors({ q, departmentId: departmentId || undefined, size: 20 }),
    ]);
    setDepartments(d.data || []);
    setDoctors(docs.data.content || []);
  };

  useEffect(() => { load().catch(console.error); }, []);

  return (
    <div>
      <h2 className="page-title">의료진 검색</h2>
      <p className="page-desc">진료과목과 이름으로 의료진을 찾습니다.</p>
      <div className="panel mb-3">
        <div className="row g-2">
          <div className="col-md-4">
            <input className="form-control" placeholder="이름/전문분야" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className="col-md-4">
            <select className="form-select" value={departmentId} onChange={(e) => setDepartmentId(e.target.value)}>
              <option value="">전체 진료과</option>
              {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
          <div className="col-md-4">
            <button className="btn btn-primary" onClick={() => load()}>검색</button>
          </div>
        </div>
      </div>
      <div className="panel">
        <table className="table">
          <thead><tr><th>이름</th><th>진료과</th><th>전문분야</th><th>진료시간</th><th></th></tr></thead>
          <tbody>
            {doctors.map((d) => (
              <tr key={d.id}>
                <td>{d.name}</td><td>{d.departmentName}</td><td>{d.specialty}</td><td>{d.availableHours}</td>
                <td><Link className="btn btn-sm btn-outline-primary" to={`/patient/doctors/${d.id}`}>상세</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
