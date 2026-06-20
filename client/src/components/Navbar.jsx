import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <div className="flex gap-6 items-center">
        <Link to="/" className="font-bold text-xl">🎯 JobTracker</Link>
        <Link to="/" className="hover:text-indigo-200 text-sm">Dashboard</Link>
        <Link to="/jobs" className="hover:text-indigo-200 text-sm">My Jobs</Link>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm text-indigo-200">Hi, {user?.name} 👋</span>
        <button onClick={handleLogout}
          className="bg-white text-indigo-600 px-3 py-1 rounded text-sm font-semibold hover:bg-indigo-50">
          Logout
        </button>
      </div>
    </nav>
  );
}