import axiosInstance from '../api/axiosInstance';

export const fetchStudyDashboard = async () => {
  const res = await axiosInstance.get('/study');
  return res.data;
};

export const createSubject = async (data) => {
  const res = await axiosInstance.post('/study/subjects', data);
  return res.data;
};

export const updateSubject = async (id, patch) => {
  const res = await axiosInstance.put(`/study/subjects/${id}`, patch);
  return res.data;
};

export const deleteSubject = async (id) => {
  const res = await axiosInstance.delete(`/study/subjects/${id}`);
  return res.data;
};

export const logStudySession = async (subjectId, minutes) => {
  const res = await axiosInstance.post('/study/sessions', { subjectId, minutes });
  return res.data;
};
