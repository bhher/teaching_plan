import axiosInstance from './axiosInstance';

export const myNotifications = (params) => axiosInstance.get('/api/notifications/me', { params });
export const markNotificationRead = (id) => axiosInstance.patch(`/api/notifications/${id}/read`);
export const publicNotices = () => axiosInstance.get('/api/notices/public');
export const listNotices = () => axiosInstance.get('/api/notices');
export const createNotice = (payload) => axiosInstance.post('/api/notices', payload);
export const updateNotice = (id, payload) => axiosInstance.put(`/api/notices/${id}`, payload);
