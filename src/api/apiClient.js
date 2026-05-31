const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

let accessToken = null;

export const setAccessToken = (token) => {
  accessToken = token;
};

export const getAccessToken = () => accessToken;

const parseResponse = async (response) => {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
};

export const refreshAccessToken = async () => {
  const response = await fetch(`${API_BASE_URL}/api/auth/refresh`, {
    method: 'POST',
    credentials: 'include',
  });

  const data = await parseResponse(response);

  if (!response.ok) {
    setAccessToken(null);
    throw new Error(data?.message || 'Session expired');
  }

  setAccessToken(data.accessToken);
  return data;
};

export const apiRequest = async (path, options = {}, retry = true) => {
  const headers = {
    ...(options.headers || {}),
  };

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  let body = options.body;
  if (body && typeof body === 'object' && !(body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(body);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    body,
    credentials: 'include',
  });

  if (response.status === 401 && retry && path !== '/api/auth/refresh') {
    await refreshAccessToken();
    return apiRequest(path, options, false);
  }

  const data = await parseResponse(response);

  if (!response.ok) {
    throw new Error(data?.message || 'Request failed');
  }

  return data;
};
