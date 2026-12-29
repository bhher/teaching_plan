import axiosInstance from './axiosInstance';

export const createAppointment = (payload) => axiosInstance.post('/api/appointments', payload);
export const myAppointments = (params) => axiosInstance.get('/api/appointments/me', { params });
export const allAppointments = (params) => axiosInstance.get('/api/appointments', { params });
export const updateAppointmentStatus = (id, payload) =>
  axiosInstance.patch(`/api/appointments/${id}/status`, payload);
export const appointmentStats = () => axiosInstance.get('/api/appointments/stats');
