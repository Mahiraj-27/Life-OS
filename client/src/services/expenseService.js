import axiosInstance from '../api/axiosInstance';

export const fetchExpensesDashboard = async () => {
  const res = await axiosInstance.get('/expenses');
  return res.data;
};

export const createExpense = async (data) => {
  const res = await axiosInstance.post('/expenses', data);
  return res.data;
};

export const updateExpense = async (id, patch) => {
  const res = await axiosInstance.put(`/expenses/${id}`, patch);
  return res.data;
};

export const deleteExpense = async (id) => {
  const res = await axiosInstance.delete(`/expenses/${id}`);
  return res.data;
};

export const exportExpensesCsv = async () => {
  const res = await axiosInstance.get('/expenses/export', { responseType: 'blob' });
  return res.data;
};
