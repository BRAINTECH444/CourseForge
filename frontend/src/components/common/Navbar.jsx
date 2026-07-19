import { Link } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import { userAuthState } from '../../recoil/atoms/userAtom';
import { adminAuthState } from '../../recoil/atoms/adminAtom';

export default function Navbar() {
  const userAuth = useRecoilValue(userAuthState);
  const adminAuth = useRecoilValue(adminAuthState);

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
      <Link to="/" className="font-display text-xl font-semibold text-primary">
        CoursePlatform
      </Link>
      <div className="flex items-center gap-5 text-sm font-medium">
        <Link to="/" className="text-gray-600 hover:text-primary">Courses</Link>
        {userAuth.isAuthenticated ? (
          <Link to="/dashboard" className="text-gray-600 hover:text-primary">My Learning</Link>
        ) : (
          <Link to="/login" className="text-gray-600 hover:text-primary">Login</Link>
        )}
        {adminAuth.isAuthenticated ? (
          <Link to="/admin/dashboard" className="text-gray-600 hover:text-primary">Admin Panel</Link>
        ) : (
          <Link to="/admin/login" className="text-gray-600 hover:text-primary">Admin</Link>
        )}
      </div>
    </nav>
  );
}
