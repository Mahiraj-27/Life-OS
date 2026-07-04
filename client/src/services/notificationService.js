import axiosInstance from '../api/axiosInstance';

export const fetchNotifications = async () => {
  const res = await axiosInstance.get('/notifications');
  return res.data;
};

export const markNotificationRead = async (id) => {
  const res = await axiosInstance.put(`/notifications/${id}/read`);
  return res.data;
};

export const deleteNotification = async (id) => {
  const res = await axiosInstance.delete(`/notifications/${id}`);
  return res.data;
};

export const clearNotifications = async () => {
  const res = await axiosInstance.delete('/notifications');
  return res.data;
};
