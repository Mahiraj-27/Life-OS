import axiosInstance from '../api/axiosInstance';

export const fetchDashboardStats = async () => {
  const res = await axiosInstance.get('/dashboard');
  return res.data;
};
