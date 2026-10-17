import { useState } from 'react';
import { MoreVertical, Search, Trash2 } from 'lucide-react';
import Layout from '../layouts/Layout';
import Pagination from '../components/Pagination';
import { useGetCommunitiesQuery, useDeleteCommunityMutation } from '../redux/features/dashboard/dashboardApi';
import { toast } from 'sonner';

export default function Community() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const itemsPerPage = 10;

  const { data, isLoading, error } = useGetCommunitiesQuery({
    page: currentPage,
    search: searchQuery,
    limit: itemsPerPage,
  });

  const [deleteCommunity] = useDeleteCommunityMutation();

  const communities = data?.data || [];
  const pagination = data?.pagination || {};
  const totalPages = Math.ceil((pagination.count || 0) / itemsPerPage);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this community?')) {
      try {
        await deleteCommunity(id);
        toast.success('Community deleted');
      } catch {
        toast.error('Failed to delete community');
      }
    }
  };

  if (isLoading) {
    return <Layout><div className="p-6">Loading...</div></Layout>;
  }

  if (error) {
    return <Layout><div className="p-6 text-red-600">Error loading communities</div></Layout>;
  }

  return (
    <Layout>
      <div className="w-full">
        <h1 className="text-white text-2xl font-semibold mb-6">Community Management</h1>

        <div className="bg-black rounded-lg border border-gray-800 min-h-screen">
          {/* Search */}
          <div className="p-6 border-b border-gray-700">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 text-gray-500" size={18} />
                <input
                  type="text"
                  placeholder="Search communities..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full pl-10 pr-4 py-2 bg-black border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-gray-500"
                />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-black border-b border-gray-700">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">SL.</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">Community Name</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">Members</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">Invite Code</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">Created Date</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {communities.map((community, index) => (
                  <tr key={community.id} className="hover:bg-black/50 transition">
                    <td className="px-6 py-4 text-sm text-gray-300">
                      {String((currentPage - 1) * itemsPerPage + index + 1).padStart(2, '0')}
                    </td>
                    <td className="px-6 py-4 text-sm text-white font-medium">{community.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-300">{community.member_count || 0}</td>
                    <td className="px-6 py-4 text-sm text-blue-400">{community.invite_code || 'N/A'}</td>
                    <td className="px-6 py-4 text-sm text-gray-400">
                      {new Date(community.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDelete(community.id)}
                        className="text-gray-400 hover:text-red-500 transition"
                        title="Delete community"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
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
            className="bg-black"
          />
        </div>
      </div>
    </Layout>
  );
}
