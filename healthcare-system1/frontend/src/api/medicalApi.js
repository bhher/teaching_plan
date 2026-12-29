import axiosInstance from './axiosInstance';

export const listMedicalRecords = (params) => axiosInstance.get('/api/medical-records', { params });
export const createMedicalRecord = (payload) => axiosInstance.post('/api/medical-records', payload);
export const updateMedicalRecord = (id, payload) => axiosInstance.put(`/api/medical-records/${id}`, payload);
export const listPrescriptions = (params) => axiosInstance.get('/api/prescriptions', { params });
export const createPrescription = (payload) => axiosInstance.post('/api/prescriptions', payload);
export const listTestResults = (params) => axiosInstance.get('/api/test-results', { params });
export const createTestResult = (payload) => axiosInstance.post('/api/test-results', payload);
