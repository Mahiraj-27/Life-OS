import axiosInstance from '../api/axiosInstance';

export const fetchHabits = async () => {
  const res = await axiosInstance.get('/habits');
  return res.data;
};

export const createHabit = async (data) => {
  const res = await axiosInstance.post('/habits', data);
  return res.data;
};

export const toggleHabit = async (id) => {
  const res = await axiosInstance.post(`/habits/${id}/toggle`);
  return res.data;
};

export const deleteHabit = async (id) => {
  const res = await axiosInstance.delete(`/habits/${id}`);
  return res.data;
};
