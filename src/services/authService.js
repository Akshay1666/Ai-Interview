import { apiClient } from './apiClient.js';

export async function registerUser(payload) {
  const { data } = await apiClient.post('/auth/register', payload);
  return data.user;
}

export async function loginUser(payload) {
  const { data } = await apiClient.post('/auth/login', payload);
  return data.user;
}

export async function logoutUser() {
  await apiClient.post('/auth/logout');
}

export async function getCurrentUser() {
  const { data } = await apiClient.get('/auth/me');
  return data.user;
}
