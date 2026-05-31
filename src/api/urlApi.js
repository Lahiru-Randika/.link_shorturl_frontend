import { apiRequest } from './apiClient.js';

export const getUrls = ({ page = 1, limit = 10 } = {}) => {
  return apiRequest(`/api/urls?page=${page}&limit=${limit}`);
};

export const getUrlDetails = (id) => {
  return apiRequest(`/api/urls/${id}`);
};

export const createUrl = (payload) => {
  return apiRequest('/api/urls', {
    method: 'POST',
    body: payload,
  });
};

export const updateUrl = (id, payload) => {
  return apiRequest(`/api/urls/${id}`, {
    method: 'PUT',
    body: payload,
  });
};

export const deleteUrl = (id) => {
  return apiRequest(`/api/urls/${id}`, {
    method: 'DELETE',
  });
};
