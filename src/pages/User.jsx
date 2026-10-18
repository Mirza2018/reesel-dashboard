import { useState } from 'react';
import {
  Search,
  Trash2,
  ToggleLeft,
  ToggleRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import Layout from '../layouts/Layout';
import {
  useGetUsersQuery,
  useToggleUserStatusMutation,
  useDeleteUserMutation,
} from '../redux/features/dashboard/dashboardApi';
import { getImageUrl } from '../config/env';
import DeleteModal from '../components/DeleteModal';
import { toast } from 'sonner';

export default function UsersPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [userToDelete, setUserToDelete] = useState(null);

  // Fetch users with page, search, and limit parameters
  const { data, isLoading, isFetching, isError, refetch } = useGetUsersQuery({
    page: currentPage,
    search: searchTerm,
    limit: itemsPerPage,
  });

  const [toggleUserStatus] = useToggleUserStatusMutation();
  const [deleteUser] = useDeleteUserMutation();

  const users = data?.data || [];
  const pagination = data?.pagination || {};
  const totalCount = pagination.count ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / itemsPerPage));

  // Toggle active/inactive status
  const handleToggleStatus = async (user) => {
    setActionLoadingId(`toggle-${user.id}`);
    try {
      const res = await toggleUserStatus(user.id).unwrap();
      toast.success(res?.message || `User status changed to ${user.is_active ? 'Inactive' : 'Active'}`);
    } catch (err) {
      toast.error(err?.data?.message || 'Failed to update user status');
    } finally {
      setActionLoadingId(null);
    }
  };

  // Confirm delete user from modal
  const handleConfirmDeleteUser = async () => {
    if (!userToDelete) return;

    setActionLoadingId(`delete-${userToDelete.id}`);
    try {
      const res = await deleteUser(userToDelete.id).unwrap();
      toast.success(res?.message || 'User deleted successfully');
      setUserToDelete(null);
    } catch (err) {
      toast.error(err?.data?.message || 'Failed to delete user');
    } finally {
      setActionLoadingId(null);
    }
  };

  // Pagination bounds
  const startResult = totalCount > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0;
  const endResult = Math.min(currentPage * itemsPerPage, totalCount);

  return (
    <Layout>
      <div className="w-full text-white space-y-6">
        {/* Page Title */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">Users</h1>
            <p className="text-sm text-[#8e92a4]">
              Manage registered users, account statuses, and credentials.
            </p>
          </div>
          {isFetching && (
            <div className="flex items-center gap-2 text-xs text-[#8e92a4] bg-[#16171d] border border-[#2e313d] px-3 py-1.5 rounded-lg">
              <Loader2 size={14} className="animate-spin text-[#8e92a4]" />
              <span>Updating...</span>
            </div>
          )}
        </div>

        {/* Controls Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Showing per page */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-[#8e92a4]">Showing per page</span>
            <div className="relative">
              <select
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="appearance-none pl-3.5 pr-8 py-1.5 bg-[#16171d] border border-[#2e313d] rounded-lg text-sm text-[#cfd3dc] focus:outline-none focus:border-gray-500 transition cursor-pointer"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
              <ChevronDown
                size={14}
                className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8e92a4]"
              />
            </div>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8e92a4]"
            />
            <input
              type="text"
              placeholder="Search here..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 bg-[#16171d] border border-[#2e313d] rounded-lg text-sm text-white placeholder-[#686b77] focus:outline-none focus:border-gray-500 transition"
            />
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-[#121316] border border-[#22242b] rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="border-b border-[#22242b] bg-[#14151a]">
                <tr>
                  <th className="py-4 px-6 text-xs font-normal text-[#8e92a4] w-14">
                    SL
                  </th>
                  <th className="py-4 px-6 text-xs font-normal text-[#8e92a4]">
                    User
                  </th>
                  <th className="py-4 px-6 text-xs font-normal text-[#8e92a4]">
                    Email Address
                  </th>
                  <th className="py-4 px-6 text-xs font-normal text-[#8e92a4]">
                    Phone
                  </th>
                  <th className="py-4 px-6 text-xs font-normal text-[#8e92a4]">
                    Join Date
                  </th>
                  <th className="py-4 px-6 text-xs font-normal text-[#8e92a4]">
                    Status
                  </th>
                  <th className="py-4 px-6 text-xs font-normal text-[#8e92a4] text-center">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#22242b]">
                {isLoading ? (
                  // Loading Skeleton Rows
                  [1, 2, 3, 4].map((i) => (
                    <tr key={i} className="animate-pulse">
                      <td className="py-4 px-6">
                        <div className="h-4 w-6 bg-[#1e2029] rounded"></div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-[#1e2029]"></div>
                          <div className="space-y-1.5">
                            <div className="h-4 w-28 bg-[#1e2029] rounded"></div>
                            <div className="h-3 w-16 bg-[#1e2029] rounded"></div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="h-4 w-36 bg-[#1e2029] rounded"></div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="h-4 w-20 bg-[#1e2029] rounded"></div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="h-4 w-28 bg-[#1e2029] rounded"></div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="h-6 w-16 bg-[#1e2029] rounded-full"></div>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <div className="h-6 w-16 bg-[#1e2029] rounded mx-auto"></div>
                      </td>
                    </tr>
                  ))
                ) : isError ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center">
                      <div className="flex flex-col items-center justify-center text-red-400 gap-2">
                        <AlertCircle size={24} />
                        <span className="text-sm font-medium">Failed to load users</span>
                        <button
                          onClick={() => refetch()}
                          className="mt-2 px-3.5 py-1.5 bg-[#1e2029] hover:bg-[#282a36] text-white text-xs rounded-lg border border-[#2e313d] transition"
                        >
                          Retry
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : users.length > 0 ? (
                  users.map((user, idx) => {
                    const avatarUrl = user.photo ? getImageUrl(user.photo) : null;
                    const initial = (user.name || user.email || 'U')[0]?.toUpperCase() || 'U';
                    const serial = String(
                      (currentPage - 1) * itemsPerPage + idx + 1
                    ).padStart(2, '0');
                    const isActive = user.is_active ?? user.status === 'Active';

                    const isToggleLoading = actionLoadingId === `toggle-${user.id}`;
                    const isDeleteLoading = actionLoadingId === `delete-${user.id}`;

                    return (
                      <tr
                        key={user.id}
                        className="hover:bg-[#16171d]/60 transition-colors"
                      >
                        {/* SL */}
                        <td className="py-4 px-6 text-sm text-[#8e92a4] font-normal">
                          {serial}
                        </td>

                        {/* User Photo & Name */}
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            {avatarUrl ? (
                              <img
                                src={avatarUrl}
                                alt={user.name}
                                className="w-9 h-9 rounded-full object-cover border border-[#2e313d]"
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                }}
                              />
                            ) : (
                              <div className="w-9 h-9 rounded-full bg-[#1b1c24] border border-[#2e313d] flex items-center justify-center text-xs font-semibold text-[#8e92a4] shrink-0">
                                {initial}
                              </div>
                            )}
                            <div>
                              <div className="text-sm font-medium text-white">
                                {user.name || 'Unnamed User'}
                              </div>
                              <div className="text-xs text-[#8e92a4]">
                                ID: #{user.id}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Email Address */}
                        <td className="py-4 px-6 text-sm text-[#cfd3dc]">
                          {user.email || 'N/A'}
                        </td>

                        {/* Phone */}
                        <td className="py-4 px-6 text-sm text-[#8e92a4]">
                          {user.phone || 'N/A'}
                        </td>

                        {/* Join Date */}
                        <td className="py-4 px-6 text-sm text-[#cfd3dc]">
                          {user.join_date || (user.date_joined ? new Date(user.date_joined).toLocaleDateString() : 'N/A')}
                        </td>

                        {/* Status */}
                        <td className="py-4 px-6">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                              isActive
                                ? 'bg-emerald-500/10 text-[#10b981]'
                                : 'bg-red-500/10 text-red-400'
                            }`}
                          >
                            {user.status || (isActive ? 'Active' : 'Inactive')}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="py-4 px-6 text-center">
                          <div className="flex items-center justify-center gap-2">
                            {/* Toggle Status Button */}
                            <button
                              onClick={() => handleToggleStatus(user)}
                              disabled={isToggleLoading || isDeleteLoading}
                              className={`p-1.5 rounded-lg border transition ${
                                isActive
                                  ? 'border-emerald-500/30 text-[#10b981] hover:bg-emerald-500/10'
                                  : 'border-[#2e313d] text-[#8e92a4] hover:bg-[#1e2029] hover:text-white'
                              } disabled:opacity-50`}
                              title={isActive ? 'Deactivate user' : 'Activate user'}
                              aria-label="Toggle user status"
                            >
                              {isToggleLoading ? (
                                <Loader2 size={16} className="animate-spin" />
                              ) : isActive ? (
                                <ToggleRight size={18} />
                              ) : (
                                <ToggleLeft size={18} />
                              )}
                            </button>

                            {/* Delete User Button */}
                            <button
                              onClick={() => setUserToDelete(user)}
                              disabled={isToggleLoading || isDeleteLoading}
                              className="p-1.5 rounded-lg border border-[#2e313d] text-[#8e92a4] hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400 transition disabled:opacity-50 cursor-pointer"
                              title="Delete user"
                              aria-label="Delete user"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-12 text-center text-[#8e92a4] text-sm"
                    >
                      No users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer with Pagination Controls */}
          {totalCount > 0 && (
            <div className="px-6 py-4 border-t border-[#22242b] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8e92a4]">
              <div>
                Showing <span className="text-white font-medium">{startResult}</span> -{' '}
                <span className="text-white font-medium">{endResult}</span> of{' '}
                <span className="text-white font-medium">{totalCount}</span> users
              </div>

              {totalPages > 1 && (
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="p-1.5 rounded-lg border border-[#2e313d] bg-[#16171d] text-[#8e92a4] hover:text-white hover:bg-[#1f2029] disabled:opacity-40 disabled:cursor-not-allowed transition"
                    aria-label="Previous page"
                  >
                    <ChevronLeft size={16} />
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`min-w-8 h-8 px-2 rounded-lg text-xs font-medium transition ${
                        page === currentPage
                          ? 'bg-white text-black font-semibold'
                          : 'border border-[#2e313d] bg-[#16171d] text-[#8e92a4] hover:text-white hover:bg-[#1f2029]'
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="p-1.5 rounded-lg border border-[#2e313d] bg-[#16171d] text-[#8e92a4] hover:text-white hover:bg-[#1f2029] disabled:opacity-40 disabled:cursor-not-allowed transition"
                    aria-label="Next page"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Delete User Confirmation Modal */}
      <DeleteModal
        isOpen={Boolean(userToDelete)}
        onClose={() => {
          if (!actionLoadingId) setUserToDelete(null);
        }}
        onConfirm={handleConfirmDeleteUser}
        title="Delete User"
        isLoading={Boolean(actionLoadingId && actionLoadingId.startsWith('delete-'))}
        confirmText="Delete User"
        itemName={userToDelete?.name || userToDelete?.email}
        itemDetails={
          userToDelete ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#1b1c24] border border-[#2e313d] flex items-center justify-center overflow-hidden shrink-0">
                {userToDelete.photo ? (
                  <img
                    src={getImageUrl(userToDelete.photo)}
                    alt={userToDelete.name || 'User'}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                ) : (
                  <span className="text-sm font-semibold text-[#8e92a4]">
                    {(userToDelete.name || userToDelete.email || 'U')[0]?.toUpperCase()}
                  </span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-medium text-white text-sm truncate">
                  {userToDelete.name || 'Unnamed User'}
                </div>
                <div className="text-xs text-[#8e92a4] truncate">
                  {userToDelete.email}
                </div>
              </div>
            </div>
          ) : null
        }
      />
    </Layout>
  );
}
