import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { HiLogout, HiCog } from 'react-icons/hi';
import { logOut } from '../redux/features/auth/authSlice';
import { useGetProfileQuery } from '../redux/features/auth/authApi';
import { getImageUrl } from '../config/env';
import { toast } from 'sonner';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  // Fetch real profile data from /auth/profile
  const { data: profileData } = useGetProfileQuery();
  const profile = profileData?.data || profileData || {};

  const handleLogout = () => {
    dispatch(logOut());
    toast.success('Logged out successfully');
    navigate('/signin');
    setIsOpen(false);
  };

  const fullName = `${profile.first_name || ''} ${profile.last_name || ''}`.trim();
  const displayName = fullName || profile.username || user?.username || 'Admin';
  const profilePicture = profile.profile_picture || profile.photo || user?.profile_picture;
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'AD';

  return (
    <header className="fixed top-0 left-0 right-0 md:left-64 bg-black border-b border-gray-800 z-30">
      <div className="px-6 py-3.5 flex items-center justify-between">
        {/* Top Left: Admin Image and Name */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full overflow-hidden border border-[#2e313d] bg-[#1a1c24] shrink-0">
            {profilePicture ? (
              <img
                src={getImageUrl(profilePicture)}
                alt={displayName}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  if (e.target.nextSibling) {
                    e.target.nextSibling.style.display = 'flex';
                  }
                }}
              />
            ) : null}
            <div
              className={`w-full h-full items-center justify-center font-bold text-xs text-white bg-gradient-to-br from-red-500 to-pink-500 ${
                profilePicture ? 'hidden' : 'flex'
              }`}
            >
              {initials}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white leading-tight">
              {displayName}
            </h2>
            <p className="text-[11px] text-[#8e92a4]">Admin</p>
          </div>
        </div>

        {/* Top Right: User Profile Dropdown */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-3 px-2 py-1.5 rounded-xl hover:bg-[#16171d] transition cursor-pointer"
              aria-label="User menu"
            >
              <div className="w-9 h-9 rounded-full overflow-hidden border border-[#2e313d] bg-[#1a1c24] shrink-0">
                {profilePicture ? (
                  <img
                    src={getImageUrl(profilePicture)}
                    alt={displayName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      if (e.target.nextSibling) {
                        e.target.nextSibling.style.display = 'flex';
                      }
                    }}
                  />
                ) : null}
                <div
                  className={`w-full h-full items-center justify-center font-bold text-xs text-white bg-gradient-to-br from-red-500 to-pink-500 ${
                    profilePicture ? 'hidden' : 'flex'
                  }`}
                >
                  {initials}
                </div>
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-white">{displayName}</p>
                <p className="text-xs text-gray-400">Admin</p>
              </div>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
              <div className="absolute right-0 mt-2 w-52 bg-[#16171d] border border-[#2e313d] rounded-xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-4 py-2 border-b border-[#22242b]">
                  <p className="text-sm font-medium text-white truncate">
                    {displayName}
                  </p>
                  <p className="text-xs text-[#8e92a4] truncate">
                    {profile.email || user?.email || 'admin@gmail.com'}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    navigate('/settings');
                  }}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs text-[#cfd3dc] hover:text-white hover:bg-[#1f2029] transition cursor-pointer"
                >
                  <HiCog size={16} />
                  <span>Settings</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs text-red-400 hover:bg-red-500/10 transition cursor-pointer"
                >
                  <HiLogout size={16} />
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
