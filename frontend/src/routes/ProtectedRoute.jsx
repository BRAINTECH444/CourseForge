import { Navigate } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import { userAuthState } from '../recoil/atoms/userAtom';

export default function ProtectedRoute({ children }) {
  const auth = useRecoilValue(userAuthState);
  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
