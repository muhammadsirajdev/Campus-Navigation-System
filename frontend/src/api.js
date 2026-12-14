// All calls to the Smart Campus REST API (backend/)
const API_URL = 'http://localhost:5000/api';

// Set by AuthProvider: logs the user out when the API rejects the token
let onUnauthorized = () => {};
export const setUnauthorizedHandler = (handler) => {
  onUnauthorized = handler;
};

async function request(method, path, body) {
  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, { method, headers, body: body && JSON.stringify(body) });
  } catch {
    throw new Error('Cannot reach the API. Is the backend server running?');
  }

  if (res.status === 401 && token) onUnauthorized();

  // The API sends every error as { error: message }
  const data = res.status === 204 ? null : await res.json();
  if (!res.ok) throw new Error(data?.error ?? 'Something went wrong');
  return data;
}

export const api = {
  login: (email, password) => request('POST', '/auth/login', { email, password }),
  register: (data) => request('POST', '/auth/register', data), // always creates a Student

  // Student: own requests; Admin: all requests (decided by the API from the token)
  getRequests: () => request('GET', '/requests'),
  getRequest: (id) => request('GET', `/requests/${id}`),
  createRequest: (data) => request('POST', '/requests', data),
  updateRequest: (id, changes) => request('PUT', `/requests/${id}`, changes),
  getUnresolvedStats: () => request('GET', '/requests/stats/unresolved'),

  getCategories: () => request('GET', '/categories'),
  getRoles: () => request('GET', '/roles'),
};
