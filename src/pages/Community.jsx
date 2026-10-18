import { useState } from 'react';
import {
  Search,
  Trash2,
  Users,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import Layout from '../layouts/Layout';
import {
  useGetCommunitiesQuery,
  useDeleteCommunityMutation,
} from '../redux/features/dashboard/dashboardApi';
import { getImageUrl } from '../config/env';
import DeleteModal from '../components/DeleteModal';
import { toast } from 'sonner';

export default function CommunityPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [communityToDelete, setCommunityToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch communities from API with pagination and search
  const { data, isLoading, isFetching, error, refetch } = useGetCommunitiesQuery({
    page: currentPage,
    search: searchQuery,
    limit: itemsPerPage,
  });

  const [deleteCommunity] = useDeleteCommunityMutation();

  const communities = data?.data || [];
  const pagination = data?.pagination || {};
  const totalCount = pagination.count ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / itemsPerPage));

  // Handle confirm delete community from modal
  const handleConfirmDelete = async () => {
    if (!communityToDelete) return;

    setIsDeleting(true);
    try {
      const res = await deleteCommunity(communityToDelete.id).unwrap();
      toast.success(
        res?.message || `Community "${communityToDelete.name}" deleted successfully`
      );
      setCommunityToDelete(null);
    } catch (err) {
      toast.error(err?.data?.message || 'Failed to delete community');
    } finally {
      setIsDeleting(false);
    }
  };

  const startResult = totalCount > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0;
  const endResult = Math.min(currentPage * itemsPerPage, totalCount);

  return (
    <Layout>
      <div className="w-full text-white space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">
              Community Management
            </h1>
            <p className="text-sm text-[#8e92a4]">
              View, inspect, and manage community groups, member counts, and invite links.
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
              placeholder="Search communities..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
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
                    SL.
                  </th>
                  <th className="py-4 px-6 text-xs font-normal text-[#8e92a4]">
                    Community
                  </th>
                  <th className="py-4 px-6 text-xs font-normal text-[#8e92a4]">
                    Members
                  </th>
                  {/* <th className="py-4 px-6 text-xs font-normal text-[#8e92a4]">
                    Group Link
                  </th> */}
                  <th className="py-4 px-6 text-xs font-normal text-[#8e92a4]">
                    Create Date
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
                  // Pulse Skeleton Rows
                  [1, 2, 3].map((i) => (
                    <tr key={i} className="animate-pulse">
                      <td className="py-4 px-6">
                        <div className="h-4 w-6 bg-[#1e2029] rounded"></div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#1e2029]"></div>
                          <div className="space-y-1.5">
                            <div className="h-4 w-32 bg-[#1e2029] rounded"></div>
                            <div className="h-3 w-20 bg-[#1e2029] rounded"></div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="h-4 w-12 bg-[#1e2029] rounded"></div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="h-4 w-40 bg-[#1e2029] rounded"></div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="h-4 w-28 bg-[#1e2029] rounded"></div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="h-6 w-16 bg-[#1e2029] rounded-full"></div>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <div className="h-6 w-8 bg-[#1e2029] rounded mx-auto"></div>
                      </td>
                    </tr>
                  ))
                ) : error ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center">
                      <div className="flex flex-col items-center justify-center text-red-400 gap-2">
                        <AlertCircle size={24} />
                        <span className="text-sm font-medium">
                          Error loading communities
                        </span>
                        <button
                          onClick={() => refetch()}
                          className="mt-2 px-3.5 py-1.5 bg-[#1e2029] hover:bg-[#282a36] text-white text-xs rounded-lg border border-[#2e313d] transition"
                        >
                          Retry
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : communities.length > 0 ? (
                  communities.map((community, index) => {
                    const avatarUrl = community.photo
                      ? getImageUrl(community.photo)
                      : null;
                    const initial =
                      (community.name || 'C')[0]?.toUpperCase() || 'C';
                    const serial = String(
                      (currentPage - 1) * itemsPerPage + index + 1
                    ).padStart(2, '0');

                    return (
                      <tr
                        key={community.id}
                        className="hover:bg-[#16171d]/60 transition-colors"
                      >
                        {/* SL */}
                        <td className="py-4 px-6 text-sm text-[#8e92a4] font-normal">
                          {serial}
                        </td>

                        {/* Image & Community Name */}
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            {avatarUrl ? (
                              <img
                                src={avatarUrl}
                                alt={community.name}
                                className="w-10 h-10 rounded-xl object-cover border border-[#2e313d]"
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                }}
                              />
                            ) : (
                              <div className="w-10 h-10 rounded-xl bg-[#1b1c24] border border-[#2e313d] flex items-center justify-center text-sm font-semibold text-[#8e92a4] shrink-0">
                                {initial}
                              </div>
                            )}
                            <div>
                              <div className="text-sm font-medium text-white">
                                {community.name}
                              </div>
                              <div className="text-xs text-[#8e92a4] truncate max-w-xs font-mono">
                                {community.id}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Member Count */}
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-1.5 text-sm text-[#cfd3dc]">
                            <Users size={14} className="text-[#8e92a4]" />
                            <span className="font-medium">
                              {community.member_count ?? 0}
                            </span>
                          </div>
                        </td>

                        {/* Group Link */}
                        {/* <td className="py-4 px-6">
                          {community.group_link ? (
                            <a
                              href={community.group_link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 hover:underline max-w-[220px] truncate"
                              title={community.group_link}
                            >
                              <ExternalLink size={13} className="shrink-0" />
                              <span className="truncate">
                                {community.group_link}
                              </span>
                            </a>
                          ) : (
                            <span className="text-xs text-[#8e92a4]">N/A</span>
                          )}
                        </td> */}

                        {/* Create Date */}
                        <td className="py-4 px-6 text-sm text-[#cfd3dc]">
                          {community.create_date ||
                            (community.created_at
                              ? new Date(community.created_at).toLocaleDateString()
                              : 'N/A')}
                        </td>

                        {/* Status */}
                        <td className="py-4 px-6">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                              community.status === 'Active'
                                ? 'bg-emerald-500/10 text-[#10b981]'
                                : 'bg-red-500/10 text-red-400'
                            }`}
                          >
                            {community.status || 'Active'}
                          </span>
                        </td>

                        {/* Action */}
                        <td className="py-4 px-6 text-center">
                          <button
                            onClick={() => setCommunityToDelete(community)}
                            disabled={isDeleting}
                            className="p-1.5 rounded-lg border border-[#2e313d] text-[#8e92a4] hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400 transition disabled:opacity-50 cursor-pointer"
                            title="Delete community"
                            aria-label="Delete community"
                          >
                            <Trash2 size={16} />
                          </button>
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
                      No communities found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer with Pagination */}
          {totalCount > 0 && (
            <div className="px-6 py-4 border-t border-[#22242b] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8e92a4]">
              <div>
                Showing <span className="text-white font-medium">{startResult}</span> -{' '}
                <span className="text-white font-medium">{endResult}</span> of{' '}
                <span className="text-white font-medium">{totalCount}</span> communities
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

      {/* Delete Community Confirmation Modal */}
      <DeleteModal
        isOpen={Boolean(communityToDelete)}
        onClose={() => {
          if (!isDeleting) setCommunityToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Delete Community"
        isLoading={isDeleting}
        confirmText="Delete Community"
        itemName={communityToDelete?.name}
        itemDetails={
          communityToDelete ? (
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#1b1c24] border border-[#2e313d] flex items-center justify-center overflow-hidden shrink-0">
                {communityToDelete.photo ? (
                  <img
                    src={getImageUrl(communityToDelete.photo)}
                    alt={communityToDelete.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                ) : (
                  <span className="text-sm font-semibold text-[#8e92a4]">
                    {communityToDelete.name?.charAt(0)?.toUpperCase() || 'C'}
                  </span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-medium text-white text-sm truncate">
                  {communityToDelete.name}
                </div>
                <div className="flex items-center gap-3 mt-1 text-xs text-[#8e92a4]">
                  <span className="flex items-center gap-1">
                    <Users size={12} />
                    {communityToDelete.member_count ?? 0} members
                  </span>
                  <span>•</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                      communityToDelete.status === 'Active'
                        ? 'bg-emerald-500/10 text-emerald-400'
                        : 'bg-red-500/10 text-red-400'
                    }`}
                  >
                    {communityToDelete.status || 'Active'}
                  </span>
                </div>
              </div>
            </div>
          ) : null
        }
      />
    </Layout>
  );
}
