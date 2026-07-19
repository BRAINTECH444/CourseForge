import { atom } from 'recoil';

// Holds the logged-in student's auth state
export const userAuthState = atom({
  key: 'userAuthState',
  default: {
    isAuthenticated: !!localStorage.getItem('userToken'),
    name: localStorage.getItem('userName') || null,
  },
});
