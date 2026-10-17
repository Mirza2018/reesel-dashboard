import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { HiBell, HiCog, HiLogout } from 'react-icons/hi';
import { logOut } from '../redux/features/auth/authSlice';
import { toast } from 'sonner';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logOut());
    toast.success('Logged out successfully');
    navigate('/signin');
    setIsOpen(false);
  };

  const displayName = user?.username || 'Admin';
  const initials = displayName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'AD';

  return (
    <header className="fixed top-0 left-0 right-0 md:left-64 bg-black border-b border-gray-800 z-30">
      <div className="px-6 py-4 flex items-center justify-between">
        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search here..."
            className="w-full px-4 py-2 rounded-lg border border-gray-700 bg-black text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600"
          />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-6 ml-4">
          {/* Notification */}
          {/* <button className="relative text-gray-300 hover:text-white transition">
            <HiBell size={20} />
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </button> */}

          {/* Settings */}
          {/* <button className="text-gray-300 hover:text-white transition">
            <HiCog size={20} />
          </button> */}

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-900 transition"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                {initials}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-white">{displayName}</p>
                <p className="text-xs text-gray-400">Admin</p>
              </div>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-800 rounded-lg shadow-lg py-2 z-50">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2 text-red-400 hover:bg-gray-800 transition text-sm"
                >
                  <HiLogout size={18} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
