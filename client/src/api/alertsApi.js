import axiosClient from './axiosClient';

export async function fetchAlerts(filters = {}) {
  const params = {};
  if (filters.country) params.country = filters.country;
  if (filters.status) params.status = filters.status;

  const res = await axiosClient.get('/alerts', { params });
  return res.data;
}

export async function createAlertApi(payload) {
  const res = await axiosClient.post('/alerts', payload);
  return res.data;
}

export async function updateAlertApi(id, payload) {
  const res = await axiosClient.put(`/alerts/${id}`, payload);
  return res.data;
}

export async function deleteAlertApi(id) {
  const res = await axiosClient.delete(`/alerts/${id}`);
  return res.data;
}

