import axiosInstance from './axiosInstance';

export const login = (payload) => axiosInstance.post('/api/auth/login', payload);
export const register = (payload) => axiosInstance.post('/api/auth/register', payload);
export const me = () => axiosInstance.get('/api/auth/me');
export const listMembers = (params) => axiosInstance.get('/api/auth/members', { params });
export const updateMemberStatus = (id, status) =>
  axiosInstance.patch(`/api/auth/members/${id}/status`, { status });
