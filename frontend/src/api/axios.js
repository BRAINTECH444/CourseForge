import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1',
});

// Components pass the correct storage key ('userToken' or 'adminToken')
// depending on which role's request they're making.
export function attachToken(tokenKey) {
  const token = localStorage.getItem(tokenKey);
  return token ? { Authorization: token } : {};
}

export default api;
