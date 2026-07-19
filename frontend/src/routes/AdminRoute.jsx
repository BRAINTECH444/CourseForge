import { Navigate } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import { adminAuthState } from '../recoil/atoms/adminAtom';

export default function AdminRoute({ children }) {
  const auth = useRecoilValue(adminAuthState);
  if (!auth.isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}
