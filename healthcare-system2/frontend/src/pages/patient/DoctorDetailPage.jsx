import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { doctorPhotoSrc, getDoctor } from '../../api/doctorApi';

export default function DoctorDetailPage() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    getDoctor(id).then((res) => setDoctor(res.data)).catch(console.error);
  }, [id]);

  if (!doctor) return <div>로딩 중...</div>;

  return (
    <div>
      <h2 className="page-title">{doctor.name}</h2>
      <p className="page-desc">{doctor.departmentName} · {doctor.specialty}</p>
      <div className="panel" style={{ maxWidth: 640 }}>
        <div className="mb-3">
          {doctor.photoUrl ? (
            <img src={doctorPhotoSrc(doctor.photoUrl)} alt={doctor.name} className="doctor-photo-detail" />
          ) : (
            <div className="doctor-thumb xl placeholder">No Photo</div>
          )}
        </div>
        <div className="mb-2"><strong>연락처</strong>: {doctor.phone || '-'}</div>
        <div className="mb-2"><strong>진료 가능 시간</strong>: {doctor.availableHours || '-'}</div>
        <div className="mb-3"><strong>소개</strong><div className="text-muted">{doctor.bio || '-'}</div></div>
        <Link className="btn btn-primary" to="/patient/appointments" state={{ doctor }}>예약하기</Link>
      </div>
    </div>
  );
}
