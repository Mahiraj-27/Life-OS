import axiosInstance from '../api/axiosInstance';

export const fetchTasks = async () => {
  const res = await axiosInstance.get('/tasks');
  return res.data;
};

export const createTask = async (data) => {
  const res = await axiosInstance.post('/tasks', data);
  return res.data;
};

export const updateTask = async (id, patch) => {
  const res = await axiosInstance.put(`/tasks/${id}`, patch);
  return res.data;
};

export const deleteTask = async (id) => {
  const res = await axiosInstance.delete(`/tasks/${id}`);
  return res.data;
};
