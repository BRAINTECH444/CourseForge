import { useRecoilState } from 'recoil';
import { userAuthState } from '../recoil/atoms/userAtom';
import { adminAuthState } from '../recoil/atoms/adminAtom';
import api from '../api/axios';

export function useUserAuth() {
  const [auth, setAuth] = useRecoilState(userAuthState);

  const login = async (email, password) => {
    const { data } = await api.post('/user/signin', { email, password });
    localStorage.setItem('userToken', data.data.token);
    localStorage.setItem('userName', data.data.name);
    setAuth({ isAuthenticated: true, name: data.data.name });
  };

  const signup = async (name, email, password) => {
    await api.post('/user/signup', { name, email, password });
  };

  const logout = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userName');
    setAuth({ isAuthenticated: false, name: null });
  };

  return { auth, login, signup, logout };
}

export function useAdminAuth() {
  const [auth, setAuth] = useRecoilState(adminAuthState);

  const login = async (email, password) => {
    const { data } = await api.post('/admin/signin', { email, password });
    localStorage.setItem('adminToken', data.data.token);
    localStorage.setItem('adminName', data.data.name);
    setAuth({ isAuthenticated: true, name: data.data.name });
  };

  const signup = async (name, email, password) => {
    await api.post('/admin/signup', { name, email, password });
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminName');
    setAuth({ isAuthenticated: false, name: null });
  };

  return { auth, login, signup, logout };
}
