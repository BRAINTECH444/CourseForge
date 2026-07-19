import { atom } from 'recoil';

// Holds the logged-in admin's auth state (kept separate from the student's,
// mirroring the backend's separate Admin/User JWT secrets)
export const adminAuthState = atom({
  key: 'adminAuthState',
  default: {
    isAuthenticated: !!localStorage.getItem('adminToken'),
    name: localStorage.getItem('adminName') || null,
  },
});
