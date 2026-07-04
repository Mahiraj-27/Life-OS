import axiosInstance from '../api/axiosInstance';

export const fetchGoalsDashboard = async () => {
  const res = await axiosInstance.get('/goals');
  return res.data;
};

export const createGoal = async (data) => {
  const res = await axiosInstance.post('/goals', data);
  return res.data;
};

export const updateGoal = async (id, patch) => {
  const res = await axiosInstance.put(`/goals/${id}`, patch);
  return res.data;
};

export const deleteGoal = async (id) => {
  const res = await axiosInstance.delete(`/goals/${id}`);
  return res.data;
};

export const createMilestone = async (data) => {
  const res = await axiosInstance.post('/goals/milestones', data);
  return res.data;
};

export const toggleMilestone = async (id) => {
  const res = await axiosInstance.post(`/goals/milestones/${id}/toggle`);
  return res.data;
};

export const deleteMilestone = async (id) => {
  const res = await axiosInstance.delete(`/goals/milestones/${id}`);
  return res.data;
};

export const createSkill = async (data) => {
  const res = await axiosInstance.post('/goals/skills', data);
  return res.data;
};

export const updateSkill = async (id, patch) => {
  const res = await axiosInstance.put(`/goals/skills/${id}`, patch);
  return res.data;
};

export const deleteSkill = async (id) => {
  const res = await axiosInstance.delete(`/goals/skills/${id}`);
  return res.data;
};
