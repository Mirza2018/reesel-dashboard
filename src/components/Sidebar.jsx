import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MdDashboard } from 'react-icons/md';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaUser, FaUsers, FaGift, FaCreditCard, FaComments, FaCog } from 'react-icons/fa';
import raiLogo from '../assets/rai..svg';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: MdDashboard, label: 'Dashboard' },
    { path: '/user', icon: FaUser, label: 'User' },
    { path: '/community', icon: FaUsers, label: 'Community' },
    { path: '/subscription', icon: FaGift, label: 'Subscription' },
    { path: '/payments', icon: FaCreditCard, label: 'Payment & Billing' },
    { path: '/concerns', icon: FaComments, label: 'Comment & Concern' },
    { path: '/settings', icon: FaCog, label: 'Settings' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden bg-black text-white p-2 rounded-lg  "
      >
        {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full bg-black text-white w-64 transition-transform duration-300 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Logo Section */}
        <div className="p-6  border-gray-800">
          <img src={raiLogo} alt="rai" className="w-28" />
        </div>

        {/* Menu Items */}
        <nav className="mt-8 px-4 border-r border-gray-800">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                isActive(item.path)
                  ? 'bg-[#EEEEF0] text-black'
                  : 'text-gray-300 hover:bg-gray-700'
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
