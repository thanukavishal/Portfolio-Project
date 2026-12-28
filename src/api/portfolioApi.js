const rawApiUrl = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
export const API_BASE = rawApiUrl
  ? rawApiUrl.endsWith('/api')
    ? rawApiUrl
    : `${rawApiUrl}/api`
  : '/api';

export function getAuthToken() {
  return localStorage.getItem('portfolio_admin_token');
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem('portfolio_admin_token', token);
  } else {
    localStorage.removeItem('portfolio_admin_token');
  }
}

export async function request(path, options = {}) {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (res.status === 401 && token)
    window.dispatchEvent(new Event('studio-expired'));
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  login: (password) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ password }),
    }),
  verifyAuth: () => request('/auth/verify'),

  getServices: () => request('/services'),
  createService: (data) =>
    request('/services', { method: 'POST', body: JSON.stringify(data) }),
  updateService: (id, data) =>
    request(`/services/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteService: (id) => request(`/services/${id}`, { method: 'DELETE' }),

  getExperiences: () => request('/experiences'),
  createExperience: (data) =>
    request('/experiences', { method: 'POST', body: JSON.stringify(data) }),
  updateExperience: (id, data) =>
    request(`/experiences/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteExperience: (id) => request(`/experiences/${id}`, { method: 'DELETE' }),

  getProjects: () => request('/projects'),
  createProject: (data) =>
    request('/projects', { method: 'POST', body: JSON.stringify(data) }),
  updateProject: (id, data) =>
    request(`/projects/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProject: (id) => request(`/projects/${id}`, { method: 'DELETE' }),

  getTestimonials: () => request('/testimonials'),
  createTestimonial: (data) =>
    request('/testimonials', { method: 'POST', body: JSON.stringify(data) }),
  updateTestimonial: (id, data) =>
    request(`/testimonials/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteTestimonial: (id) =>
    request(`/testimonials/${id}`, { method: 'DELETE' }),
};
