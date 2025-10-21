import { Link, useNavigate, useLocation } from 'react-router-dom';
import { logout, getUser } from '../utils/auth';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-600 hover:text-gray-900';
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link to="/dashboard" className="flex items-center">
              <span className="text-2xl font-bold text-primary-600">WorkFlow</span>
            </Link>

            <div className="hidden md:flex space-x-6">
              <Link
                to="/dashboard"
                className={`px-3 py-2 text-sm font-medium ${isActive('/dashboard')}`}
              >
                Dashboard
              </Link>
              <Link
                to="/work-orders"
                className={`px-3 py-2 text-sm font-medium ${isActive('/work-orders')}`}
              >
                Work Orders
              </Link>
              <Link
                to="/work-orders/new"
                className={`px-3 py-2 text-sm font-medium ${isActive('/work-orders/new')}`}
              >
                New Order
              </Link>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-700">
              Welcome, <span className="font-medium">{user?.name}</span>
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className="md:hidden border-t border-gray-200">
        <div className="px-2 py-3 space-y-1">
          <Link
            to="/dashboard"
            className={`block px-3 py-2 text-base font-medium rounded-md ${
              location.pathname === '/dashboard' ? 'bg-primary-50 text-primary-600' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            Dashboard
          </Link>
          <Link
            to="/work-orders"
            className={`block px-3 py-2 text-base font-medium rounded-md ${
              location.pathname === '/work-orders' ? 'bg-primary-50 text-primary-600' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            Work Orders
          </Link>
          <Link
            to="/work-orders/new"
            className={`block px-3 py-2 text-base font-medium rounded-md ${
              location.pathname === '/work-orders/new' ? 'bg-primary-50 text-primary-600' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            New Order
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
