import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutGrid, User, Settings } from 'lucide-react';
import { HiMenu, HiX } from 'react-icons/hi';
import raiLogo from '../assets/rai..svg';

// Custom icons matching the exact pixel artwork from the design
function SidebarToggleIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="3" y1="5" x2="17" y2="5" />
      <line x1="7" y1="10" x2="17" y2="10" />
      <polyline points="7 7 4 10 7 13" />
      <line x1="3" y1="15" x2="17" y2="15" />
    </svg>
  );
}

function CommunityIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Top person */}
      <circle cx="12" cy="5" r="2.5" />
      <path d="M8 12a4 4 0 0 1 8 0" />

      {/* Left person */}
      <circle cx="5" cy="14" r="2" />
      <path d="M1.5 20.5a3.5 3.5 0 0 1 7 0" />

      {/* Right person */}
      <circle cx="19" cy="14" r="2" />
      <path d="M15.5 20.5a3.5 3.5 0 0 1 7 0" />

      {/* Branching network lines */}
      <line x1="8.5" y1="11.5" x2="6.5" y2="13" />
      <line x1="15.5" y1="11.5" x2="17.5" y2="13" />
    </svg>
  );
}

function SubscriptionIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Crown shape */}
      <path d="M3 8.5L7 12L12 3.5L17 12L21 8.5V18C21 19.1 20.1 20 19 20H5C3.9 20 3 19.1 3 18V8.5Z" />
      {/* Center 5-point star */}
      <polygon
        points="12,12 12.8,13.8 14.8,14 13.3,15.3 13.7,17.2 12,16.2 10.3,17.2 10.7,15.3 9.2,14 11.2,13.8"
        strokeWidth="1"
        stroke="currentColor"
        fill="currentColor"
      />
    </svg>
  );
}

function PaymentIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Credit card with downward transaction arrow */}
      <path d="M12 19H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v5" />
      <line x1="2" y1="10" x2="22" y2="10" />
      <line x1="6" y1="15" x2="9" y2="15" />
      <line x1="19" y1="14" x2="19" y2="21" />
      <polyline points="16.5 18.5 19 21 21.5 18.5" />
    </svg>
  );
}

function CommentIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Rounded message square with two lines */}
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <line x1="7" y1="9" x2="11" y2="9" />
      <line x1="7" y1="13" x2="16" y2="13" />
    </svg>
  );
}

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: LayoutGrid, label: 'Dashboard' },
    { path: '/user', icon: User, label: 'User' },
    { path: '/community', icon: CommunityIcon, label: 'Community' },
    { path: '/subscription', icon: SubscriptionIcon, label: 'Subscription' },
    { path: '/payments', icon: PaymentIcon, label: 'Payment & Billing' },
    { path: '/concerns', icon: CommentIcon, label: 'Comment & Concern' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile Menu Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden bg-[#16171d] text-white p-2 rounded-lg border border-[#2e313d] shadow-lg"
        aria-label="Toggle menu"
      >
        {isOpen ? <HiX size={20} /> : <HiMenu size={20} />}
      </button>

      {/* Overlay for mobile screens */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed left-0 top-0 h-full bg-[#121316] text-white w-64 border-r border-[#22242b] transition-transform duration-300 z-40 flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Header: Logo & Sidebar Toggle Icon */}
        <div className="flex items-center justify-between px-6 pt-7 pb-6">
          <Link to="/" className="inline-block">
            <img src={raiLogo} alt="rai." className="w-24 md:w-28" />
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            className="text-[#8E92A4] hover:text-white transition-colors p-1.5 rounded-lg hover:bg-[#1a1c24]"
            title="Collapse sidebar"
            aria-label="Collapse sidebar"
          >
            <SidebarToggleIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 py-2 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const active = isActive(item.path);
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => {
                  if (window.innerWidth < 768) {
                    setIsOpen(false);
                  }
                }}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl transition-all duration-200 text-sm font-medium ${
                  active
                    ? 'bg-[#EDEDEE] text-[#111113] shadow-sm font-semibold'
                    : 'text-[#8E92A4] hover:text-white hover:bg-[#181920]'
                }`}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 ${
                    active ? 'text-[#111113]' : 'text-[#8E92A4]'
                  }`}
                  size={20}
                  strokeWidth={1.75}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
