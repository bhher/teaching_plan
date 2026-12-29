import axiosInstance from './axiosInstance';

export const getMyPatient = () => axiosInstance.get('/api/patients/me');
export const upsertMyPatient = (payload) => axiosInstance.put('/api/patients/me', payload);
export const listPatients = (params) => axiosInstance.get('/api/patients', { params });
export const getPatient = (id) => axiosInstance.get(`/api/patients/${id}`);
