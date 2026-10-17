import { MoreVertical, Search, Trash2, ToggleLeft } from 'lucide-react';
import { useState } from 'react';
import Layout from '../layouts/Layout';
import Pagination from '../components/Pagination';
import { useGetUsersQuery, useToggleUserStatusMutation, useDeleteUserMutation } from '../redux/features/dashboard/dashboardApi';
import { toast } from 'sonner';

export default function UsersTable() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const itemsPerPage = 10;

  const { data, isLoading, isError } = useGetUsersQuery({
    page: currentPage,
    search: searchTerm,
    limit: itemsPerPage,
  });

  const [toggleUserStatus] = useToggleUserStatusMutation();
  const [deleteUser] = useDeleteUserMutation();

  const users = data?.data || [];
  const pagination = data?.pagination || {};
  const totalPages = Math.ceil((pagination.count || 0) / itemsPerPage);

  const handleToggleStatus = async (userId) => {
    try {
      await toggleUserStatus(userId);
      toast.success('User status updated');
    } catch {
      toast.error('Failed to update user status');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(userId);
        toast.success('User deleted');
      } catch {
        toast.error('Failed to delete user');
      }
    }
  };

  if (isLoading) {
    return <Layout><div className="p-6">Loading...</div></Layout>;
  }

  if (isError) {
    return <Layout><div className="p-6 text-red-600">Error loading users</div></Layout>;
  }

  return (
    <Layout>
      <div className="w-full text-white">
        {/* Header */}
        <h1 className="text-2xl md:text-3xl font-semibold mb-6">Users</h1>

        {/* Controls Row */}
        <div className="flex items-center justify-between mb-5">
          {/* Showing per page */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-neutral-400">Showing per page</span>
            <div className="relative">
              <select
                defaultValue={itemsPerPage}
                className="appearance-none pl-4 pr-8 py-1.5 bg-neutral-900 border border-neutral-700 rounded-md text-sm text-white focus:outline-none focus:border-neutral-500 transition cursor-pointer"
              >
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
              </select>
              <svg
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-neutral-400"
                width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>

          {/* Search */}
          <div className="relative w-72">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
            <input
              type="text"
              placeholder="Search here..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-9 pr-4 py-2 bg-neutral-900 border border-neutral-700 rounded-md text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-500 transition"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-lg border border-neutral-800">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-800">
                <th className="px-5 py-3.5 text-left text-sm font-semibold text-neutral-300 w-16">SL</th>
                <th className="px-5 py-3.5 text-left text-sm font-semibold text-neutral-300">Name</th>
                <th className="px-5 py-3.5 text-left text-sm font-semibold text-neutral-300">Email Address</th>
                <th className="px-5 py-3.5 text-left text-sm font-semibold text-neutral-300">Phone</th>
                <th className="px-5 py-3.5 text-left text-sm font-semibold text-neutral-300">Join Date</th>
                <th className="px-5 py-3.5 text-left text-sm font-semibold text-neutral-300">Status</th>
                <th className="px-5 py-3.5 text-center text-sm font-semibold text-neutral-300">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user, index) => (
                  <tr
                    key={user.id}
                    className="border-b border-neutral-800 hover:bg-neutral-900/40 transition"
                  >
                    {/* SL */}
                    <td className="px-5 py-4 text-sm text-neutral-400">
                      {String((currentPage - 1) * itemsPerPage + index + 1).padStart(2, '0')}
                    </td>

                    {/* Name */}
                    <td className="px-5 py-4">
                      <div className="text-sm font-medium text-white">
                        {user.first_name} {user.last_name}
                      </div>
                      <div className="text-xs text-neutral-500 mt-0.5">{user.username}</div>
                    </td>

                    {/* Email */}
                    <td className="px-5 py-4 text-sm text-neutral-400">{user.email}</td>

                    {/* Phone */}
                    <td className="px-5 py-4 text-sm text-neutral-400">{user.phone || 'N/A'}</td>

                    {/* Join Date */}
                    <td className="px-5 py-4 text-sm text-neutral-400">
                      {new Date(user.date_joined).toLocaleDateString()}
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`text-sm font-semibold ${
                          user.is_active ? 'text-emerald-400' : 'text-red-400'
                        }`}
                      >
                        {user.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>

                    {/* Action */}
                    <td className="px-5 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleToggleStatus(user.id)}
                          className="inline-flex items-center justify-center p-1.5 rounded hover:bg-neutral-800 transition text-neutral-400 hover:text-blue-400"
                          title="Toggle status"
                        >
                          <ToggleLeft size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="inline-flex items-center justify-center p-1.5 rounded hover:bg-neutral-800 transition text-neutral-400 hover:text-red-400"
                          title="Delete user"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-4 py-10 text-center text-neutral-500 text-sm">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          totalResults={pagination.count || 0}
          resultsPerPage={itemsPerPage}
          className="mt-5"
        />
      </div>
    </Layout>
  );
}
