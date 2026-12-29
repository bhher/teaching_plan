import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { doctorPhotoSrc, listDepartments, listDoctors } from '../../api/doctorApi';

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
      <div className="row g-3">
        {doctors.map((d) => (
          <div className="col-md-6 col-xl-4" key={d.id}>
            <div className="panel doctor-card h-100">
              <div className="d-flex gap-3 align-items-start">
                {d.photoUrl ? (
                  <img src={doctorPhotoSrc(d.photoUrl)} alt={d.name} className="doctor-thumb lg" />
                ) : (
                  <div className="doctor-thumb lg placeholder">No Photo</div>
                )}
                <div className="flex-grow-1">
                  <div className="fw-semibold fs-5">{d.name}</div>
                  <div className="text-muted small">{d.departmentName} · {d.specialty}</div>
                  <div className="small mt-1">{d.availableHours || '-'}</div>
                  <Link className="btn btn-sm btn-outline-primary mt-2" to={`/patient/doctors/${d.id}`}>상세</Link>
                </div>
              </div>
            </div>
          </div>
        ))}
        {doctors.length === 0 && <div className="col-12 text-muted">검색 결과가 없습니다.</div>}
      </div>
    </div>
  );
}
