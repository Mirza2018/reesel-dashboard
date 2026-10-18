import { ChevronDown, ChevronLeft, ChevronRight, MoreVertical, Search } from 'lucide-react';
import { useState } from 'react';

import Layout from '../layouts/Layout';

export default function UsersTable() {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');

  const allUsers = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', phone: '+1 (555) 123-4567', joinDate: '2024-01-15', status: 'Active', avatar: '👤' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', phone: '+1 (555) 234-5678', joinDate: '2024-01-16', status: 'Active', avatar: '👤' },
    { id: 3, name: 'Mike Johnson', email: 'mike.johnson@example.com', phone: '+1 (555) 345-6789', joinDate: '2024-01-17', status: 'Inactive', avatar: '👤' },
    { id: 4, name: 'Sarah Wilson', email: 'sarah.wilson@example.com', phone: '+1 (555) 456-7890', joinDate: '2024-01-18', status: 'Active', avatar: '👤' },
    { id: 5, name: 'Tom Brown', email: 'tom.brown@example.com', phone: '+1 (555) 567-8901', joinDate: '2024-01-19', status: 'Active', avatar: '👤' },
    { id: 6, name: 'Emily Davis', email: 'emily.davis@example.com', phone: '+1 (555) 678-9012', joinDate: '2024-01-20', status: 'Active', avatar: '👤' },
    { id: 7, name: 'Chris Martinez', email: 'chris.martinez@example.com', phone: '+1 (555) 789-0123', joinDate: '2024-01-21', status: 'Inactive', avatar: '👤' },
    { id: 8, name: 'Lisa Anderson', email: 'lisa.anderson@example.com', phone: '+1 (555) 890-1234', joinDate: '2024-01-22', status: 'Active', avatar: '👤' },
    { id: 9, name: 'Robert Taylor', email: 'robert.taylor@example.com', phone: '+1 (555) 901-2345', joinDate: '2024-01-23', status: 'Active', avatar: '👤' },
    { id: 10, name: 'Michelle Thomas', email: 'michelle.thomas@example.com', phone: '+1 (555) 012-3456', joinDate: '2024-01-24', status: 'Active', avatar: '👤' },
    { id: 11, name: 'David Garcia', email: 'david.garcia@example.com', phone: '+1 (555) 111-2222', joinDate: '2024-01-25', status: 'Inactive', avatar: '👤' },
    { id: 12, name: 'Jennifer Lee', email: 'jennifer.lee@example.com', phone: '+1 (555) 222-3333', joinDate: '2024-01-26', status: 'Active', avatar: '👤' },
    { id: 13, name: 'James White', email: 'james.white@example.com', phone: '+1 (555) 333-4444', joinDate: '2024-01-27', status: 'Active', avatar: '👤' },
    { id: 14, name: 'Patricia Harris', email: 'patricia.harris@example.com', phone: '+1 (555) 444-5555', joinDate: '2024-01-28', status: 'Active', avatar: '👤' },
    { id: 15, name: 'Michael Clark', email: 'michael.clark@example.com', phone: '+1 (555) 555-6666', joinDate: '2024-01-29', status: 'Inactive', avatar: '👤' },
  ];

  // Filter users based on search
  const filteredUsers = allUsers.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const endIdx = startIdx + itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIdx, endIdx);

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(parseInt(e.target.value));
    setCurrentPage(1);
  };

  return (
    <Layout>
      <div className="w-full">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-semibold mb-6">Users</h1>

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-500" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 bg-neutral-900 border border-neutral-800 rounded text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-700 transition"
            />
          </div>

          {/* Show Per Page */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-neutral-400">Show per page:</span>
            <select
              value={itemsPerPage}
              onChange={handleItemsPerPageChange}
              className="px-3 py-2 bg-neutral-900 border border-neutral-800 rounded text-sm text-white focus:outline-none focus:border-neutral-700 transition"
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto rounded-lg border border-neutral-800">
        <table className="w-full">
          {/* Table Header */}
          <thead>
            <tr className="border-b border-neutral-800 bg-neutral-900/50">
              <th className="px-4 py-3 text-left">
                <input type="checkbox" className="w-4 h-4 rounded cursor-pointer" />
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-300">Sl</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-300">Photo</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-300">Email Address</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-300">Phone Number</th>
              <th className="hidden lg:table-cell px-4 py-3 text-left text-sm font-semibold text-neutral-300">Join Date</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-neutral-300">Status</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-neutral-300">Action</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {paginatedUsers.length > 0 ? (
              paginatedUsers.map((user, index) => (
                <tr
                  key={user.id}
                  className="border-b border-neutral-800 hover:bg-neutral-900/30 transition"
                >
                  <td className="px-4 py-3">
                    <input type="checkbox" className="w-4 h-4 rounded cursor-pointer" />
                  </td>
                  <td className="px-4 py-3 text-sm text-neutral-400">
                    {startIdx + index + 1}
                  </td>
                  <td className="px-4 py-3">
                    <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center text-lg">
                      {user.avatar}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm font-medium text-white">{user.name}</div>
                    <div className="text-xs text-neutral-500">{user.email}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm text-neutral-400">{user.phone}</div>
                  </td>
                  <td className="hidden lg:table-cell px-4 py-3">
                    <div className="text-sm text-neutral-400">{user.joinDate}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        user.status === 'Active'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button className="inline-flex items-center justify-center p-2 rounded hover:bg-neutral-800 transition">
                      <MoreVertical size={16} className="text-neutral-500" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="px-4 py-8 text-center text-neutral-500">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
        {/* Info Text */}
        <div className="text-sm text-neutral-400">
          Showing <span className="text-white font-semibold">{startIdx + 1}</span> to{' '}
          <span className="text-white font-semibold">{Math.min(endIdx, filteredUsers.length)}</span> of{' '}
          <span className="text-white font-semibold">{filteredUsers.length}</span> users
        </div>

        {/* Pagination Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="p-2 rounded border border-neutral-800 hover:bg-neutral-900 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <ChevronLeft size={16} />
          </button>

          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-2 rounded text-sm font-medium transition ${
                  currentPage === page
                    ? 'bg-neutral-800 text-white'
                    : 'border border-neutral-800 text-neutral-400 hover:bg-neutral-900'
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="p-2 rounded border border-neutral-800 hover:bg-neutral-900 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  </Layout>
  );
}