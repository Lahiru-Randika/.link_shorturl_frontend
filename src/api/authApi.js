import { apiRequest, refreshAccessToken, setAccessToken } from './apiClient.js';

export const registerUser = (payload) => {
  return apiRequest('/api/auth/register', {
    method: 'POST',
    body: payload,
  });
};

export const verifyEmail = (token) => {
  return apiRequest(`/api/auth/verify-email/${token}`, {
    method: 'GET',
  });
};

export const loginUser = async (payload) => {
  const data = await apiRequest('/api/auth/login', {
    method: 'POST',
    body: payload,
  });

  setAccessToken(data.accessToken);
  return data;
};

export const refreshUser = () => refreshAccessToken();

export const logoutUser = async () => {
  const data = await apiRequest('/api/auth/logout', {
    method: 'POST',
  });

  setAccessToken(null);
  return data;
};

export const getMe = () => {
  return apiRequest('/api/auth/me', {
    method: 'GET',
  });
};
