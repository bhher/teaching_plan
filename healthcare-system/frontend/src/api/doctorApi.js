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
