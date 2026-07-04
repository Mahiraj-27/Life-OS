import axiosInstance from '../api/axiosInstance';

export const login = async (email, password) => {
  const res = await axiosInstance.post('/auth/login', { email, password });
  const { accessToken, user } = res.data;
  localStorage.setItem('lifeos:token', accessToken);
  return user;
};

export const register = async (email, password, fullName) => {
  const res = await axiosInstance.post('/auth/register', { email, password, fullName });
  return res.data;
};

export const verify = async (token) => {
  const res = await axiosInstance.get(`/auth/verify?token=${token}`);
  return res.data;
};

export const logout = async () => {
  try {
    await axiosInstance.post('/auth/logout');
  } finally {
    localStorage.removeItem('lifeos:token');
  }
};

export const forgotPassword = async (email) => {
  const res = await axiosInstance.post('/auth/forgot-password', { email });
  return res.data;
};

export const resetPassword = async (token, newPassword) => {
  const res = await axiosInstance.post('/auth/reset-password', { token, newPassword });
  return res.data;
};
