import axiosInstance from './axiosInstance';

export const listDepartments = () => axiosInstance.get('/api/departments');
export const publicDepartments = () => axiosInstance.get('/api/departments/public');
export const createDepartment = (payload) => axiosInstance.post('/api/departments', payload);
export const updateDepartment = (id, payload) => axiosInstance.put(`/api/departments/${id}`, payload);
export const listDoctors = (params) => axiosInstance.get('/api/doctors', { params });
export const getDoctor = (id) => axiosInstance.get(`/api/doctors/${id}`);
export const getMyDoctor = () => axiosInstance.get('/api/doctors/me');
export const upsertMyDoctor = (payload) => axiosInstance.put('/api/doctors/me', payload);
export const createDoctorForMember = (memberId, payload) =>
  axiosInstance.post(`/api/doctors/members/${memberId}`, payload);

/** 의사 사진 업로드 (multipart/form-data) */
export const uploadDoctorPhoto = (doctorId, file) => {
  const form = new FormData();
  form.append('file', file);
  return axiosInstance.post(`/api/doctors/${doctorId}/photo`, form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

/** 사진 절대 URL (상대경로면 API 서버 주소 붙임) */
export const doctorPhotoSrc = (photoUrl) => {
  if (!photoUrl) return null;
  if (photoUrl.startsWith('http')) return photoUrl;
  const base = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8089';
  return `${base}${photoUrl}`;
};
