import axiosInstance from '../api/axiosInstance';

export const fetchMonitorTargets = async () => {
  const res = await axiosInstance.get('/monitor');
  return res.data;
};

export const updateMonitorTarget = async (id, patch) => {
  const res = await axiosInstance.put(`/monitor/${id}`, patch);
  return res.data;
};
