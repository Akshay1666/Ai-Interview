import { apiClient } from './apiClient.js';

export async function createInterview(payload) {
  const { data } = await apiClient.post('/interviews', payload);
  return data.interview;
}

export async function getInterviews() {
  const { data } = await apiClient.get('/interviews');
  return data.interviews;
}

export async function submitInterviewAnswer({ id, answer }) {
  const { data } = await apiClient.post(`/interviews/${id}/answer`, { answer });
  return data;
}
