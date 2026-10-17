import { useState } from 'react';
import { Search, Send } from 'lucide-react';
import Layout from '../layouts/Layout';
import Pagination from '../components/Pagination';
import { useGetSupportTicketsQuery, useReplySupportTicketMutation } from '../redux/features/dashboard/dashboardApi';
import { toast } from 'sonner';

export default function CommentsAndConcerns() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState('');
  const itemsPerPage = 10;

  const { data, isLoading, error } = useGetSupportTicketsQuery({
    page: currentPage,
    search: searchQuery,
    limit: itemsPerPage,
  });

  const [replySupportTicket, { isLoading: isReplying }] = useReplySupportTicketMutation();

  const tickets = data?.data || [];
  const pagination = data?.pagination || {};
  const totalPages = Math.ceil((pagination.count || 0) / itemsPerPage);

  const handleReply = async (ticketId) => {
    if (!replyText.trim()) {
      toast.error('Reply cannot be empty');
      return;
    }

    try {
      await replySupportTicket({
        id: ticketId,
        adminResponse: replyText,
      });
      toast.success('Reply sent');
      setReplyingTo(null);
      setReplyText('');
    } catch {
      toast.error('Failed to send reply');
    }
  };

  if (isLoading) {
    return <Layout><div className="p-6">Loading...</div></Layout>;
  }

  if (error) {
    return <Layout><div className="p-6 text-red-600">Error loading support tickets</div></Layout>;
  }

  return (
    <Layout>
      <div className="w-full">
        {/* Header */}
        <h1 className="text-white text-2xl font-semibold mb-8">Support Tickets</h1>

        {/* Controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="text-gray-400 text-sm">Showing per page</span>
            <select 
              defaultValue={itemsPerPage}
              className="bg-black text-white text-sm px-3 py-2 rounded border border-gray-700 cursor-pointer"
            >
              <option>10</option>
              <option>20</option>
              <option>50</option>
            </select>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
            <input
              type="text"
              placeholder="Search tickets..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-black text-white text-sm px-4 py-2 pl-10 rounded border border-gray-700 w-64 focus:outline-none focus:border-gray-600"
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-black border-b border-gray-700">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">ID</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">Subject</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">User</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">Message</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">Created</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {tickets.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-black/30 transition">
                    <td className="px-6 py-4 text-sm text-gray-400">#{ticket.id}</td>
                    <td className="px-6 py-4 text-sm text-white font-medium truncate max-w-xs">
                      {ticket.subject}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">
                      {ticket.user?.username || 'Unknown'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400 truncate max-w-xs">
                      {ticket.message}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">
                      {new Date(ticket.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-3 py-1 text-xs font-medium rounded ${
                          ticket.status === 'resolved'
                            ? 'bg-green-500/20 text-green-400'
                            : ticket.status === 'in_progress'
                            ? 'bg-yellow-500/20 text-yellow-400'
                            : 'bg-blue-500/20 text-blue-400'
                        }`}
                      >
                        {ticket.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setReplyingTo(replyingTo === ticket.id ? null : ticket.id)}
                        className="text-gray-400 hover:text-white transition"
                      >
                        <Send size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Reply Form */}
          {replyingTo && (
            <div className="border-t border-gray-800 p-6">
              <h3 className="text-white font-medium mb-3">Send Reply</h3>
              <div className="flex gap-3">
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Type your reply here..."
                  className="flex-1 bg-black text-white px-4 py-2 rounded border border-gray-700 focus:border-gray-600"
                  rows="3"
                />
                <button
                  onClick={() => handleReply(replyingTo)}
                  disabled={isReplying}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                >
                  {isReplying ? 'Sending...' : 'Send'}
                </button>
              </div>
            </div>
          )}

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalResults={pagination.count || 0}
            resultsPerPage={itemsPerPage}
            className="bg-gray-900"
          />
        </div>
      </div>
    </Layout>
  );
}
