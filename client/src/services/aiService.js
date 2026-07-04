import axiosInstance from '../api/axiosInstance';

export const fetchAIChats = async () => {
  const res = await axiosInstance.get('/ai');
  return res.data;
};

export const sendAIMessage = async (text) => {
  const res = await axiosInstance.post('/ai/chat', { text });
  return res.data;
};

export const clearAIChats = async () => {
  const res = await axiosInstance.delete('/ai');
  return res.data;
};
