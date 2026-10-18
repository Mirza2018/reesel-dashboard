import { useState, useMemo, useEffect } from 'react';
import {
  Search,
  MessageSquare,
  Send,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Loader2,
  X,
  Clock,
  CheckCircle2,
  AlertCircle,
  Mail,
} from 'lucide-react';
import Layout from '../layouts/Layout';
import {
  useGetSupportTicketsQuery,
  useReplySupportTicketMutation,
} from '../redux/features/dashboard/dashboardApi';
import { toast } from 'sonner';

// Status badge component
function StatusBadge({ status }) {
  const isResolved = (status || '').toLowerCase() === 'resolved';

  if (isResolved) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
        <CheckCircle2 size={12} />
        <span>Resolved</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
      <Clock size={12} />
      <span>Open</span>
    </span>
  );
}

// Concern Detail & Reply Modal
function ConcernDetailModal({ ticket, isOpen, onClose, onReplySuccess }) {
  const [replyText, setReplyText] = useState(ticket?.admin_response || '');
  const [replySupportTicket, { isLoading: isReplying }] =
    useReplySupportTicketMutation();

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !isReplying) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isReplying, onClose]);

  // Prevent body scrolling
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !ticket) return null;

  const handleSubmitReply = async (e) => {
    e?.preventDefault();
    if (!replyText.trim()) {
      toast.error('Reply cannot be empty');
      return;
    }

    try {
      const res = await replySupportTicket({
        id: ticket.id,
        admin_response: replyText.trim(),
      }).unwrap();

      toast.success(res?.message || 'Reply submitted successfully');
      if (onReplySuccess) onReplySuccess();
      onClose();
    } catch (err) {
      toast.error(err?.data?.message || 'Failed to submit reply');
    }
  };

  const initial =
    (ticket.user_name || ticket.user_email || 'U')[0]?.toUpperCase() || 'U';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isReplying) {
          onClose();
        }
      }}
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-2xl bg-[#16171d] border border-[#2e313d] rounded-2xl shadow-2xl p-6 text-white max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="flex items-start justify-between pb-4 border-b border-[#22242b] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
              <MessageSquare size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Concern Details</h3>
              <p className="text-xs text-[#8e92a4] font-mono truncate max-w-md">
                ID: {ticket.id}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isReplying}
            className="p-1 rounded-lg text-[#8e92a4] hover:text-white hover:bg-[#22242b] transition disabled:opacity-40"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto py-5 space-y-5 pr-1 text-sm custom-scrollbar">
          {/* User Info Bar */}
          <div className="bg-[#121316] border border-[#22242b] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#1e2029] border border-[#2e313d] flex items-center justify-center text-sm font-semibold text-white shrink-0">
                {initial}
              </div>
              <div>
                <div className="font-semibold text-white flex items-center gap-2">
                  <span>{ticket.user_name || 'Anonymous User'}</span>
                </div>
                <div className="text-xs text-[#8e92a4] flex items-center gap-1.5 mt-0.5">
                  <Mail size={12} />
                  <span>{ticket.user_email || 'No email provided'}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#8e92a4]">
              <div>
                <div className="text-[11px] text-[#686b77] uppercase font-semibold">
                  Submitted
                </div>
                <div className="text-[#cfd3dc]">{ticket.create_date || 'N/A'}</div>
              </div>
              <div>
                <div className="text-[11px] text-[#686b77] uppercase font-semibold">
                  Status
                </div>
                <div className="mt-0.5">
                  <StatusBadge status={ticket.status} />
                </div>
              </div>
            </div>
          </div>

          {/* User Message */}
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-[#8e92a4] mb-2">
              User Message
            </label>
            <div className="bg-[#121316] border border-[#22242b] rounded-xl p-4 text-[#e1e4ea] text-sm leading-relaxed whitespace-pre-wrap select-text">
              {ticket.message || 'No message content.'}
            </div>
          </div>

          {/* Previous Admin Response If Already Resolved/Replied */}
          {ticket.admin_response && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs uppercase tracking-wider font-semibold text-[#8e92a4]">
                  Previous Admin Reply
                </label>
                {ticket.reply_date && ticket.reply_date !== '--' && (
                  <span className="text-xs text-[#686b77]">
                    Replied on: {ticket.reply_date}
                  </span>
                )}
              </div>
              <div className="bg-[#1a1c24] border border-[#2e313d] rounded-xl p-4 text-[#cfd3dc] text-sm leading-relaxed whitespace-pre-wrap">
                {ticket.admin_response}
              </div>
            </div>
          )}

          {/* Reply Form */}
          <form onSubmit={handleSubmitReply} className="space-y-3 pt-2">
            <label
              htmlFor="admin-reply-input"
              className="block text-xs uppercase tracking-wider font-semibold text-[#8e92a4]"
            >
              {ticket.admin_response ? 'Update Reply' : 'Send Admin Reply'}
            </label>
            <textarea
              id="admin-reply-input"
              rows={4}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Type your response to this user's concern..."
              className="w-full p-3.5 bg-[#121316] border border-[#2e313d] rounded-xl text-sm text-white placeholder-[#686b77] focus:outline-none focus:border-blue-500 transition resize-none"
              disabled={isReplying}
            />
          </form>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#22242b] shrink-0">
          <button
            type="button"
            onClick={onClose}
            disabled={isReplying}
            className="px-4 py-2.5 rounded-xl border border-[#2e313d] bg-[#1a1c24] text-[#cfd3dc] hover:text-white hover:bg-[#22242b] font-medium text-sm transition disabled:opacity-40 cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleSubmitReply}
            disabled={isReplying || !replyText.trim()}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shadow-lg shadow-blue-600/20"
          >
            {isReplying ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <Send size={16} />
                <span>{ticket.admin_response ? 'Update Reply' : 'Send Reply'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CommentsAndConcerns() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'open' | 'resolved'
  const [selectedTicket, setSelectedTicket] = useState(null);

  // Fetch support tickets / concerns from API
  const { data, isLoading, isFetching, error, refetch } =
    useGetSupportTicketsQuery({
      page: currentPage,
      search: searchQuery,
      limit: itemsPerPage,
    });

  // Safe extraction of tickets
  const tickets = useMemo(() => {
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.data?.data)) return data.data.data;
    return [];
  }, [data]);

  const pagination = data?.pagination || {};
  const totalCount = pagination.count ?? tickets.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / itemsPerPage));

  // Client-side status filtering if needed
  const displayedTickets = useMemo(() => {
    if (statusFilter === 'all') return tickets;
    return tickets.filter(
      (t) => (t.status || '').toLowerCase() === statusFilter.toLowerCase()
    );
  }, [tickets, statusFilter]);

  // Counts for tabs
  const openCount = useMemo(
    () => tickets.filter((t) => (t.status || '').toLowerCase() === 'open').length,
    [tickets]
  );
  const resolvedCount = useMemo(
    () =>
      tickets.filter((t) => (t.status || '').toLowerCase() === 'resolved')
        .length,
    [tickets]
  );

  const startResult = totalCount > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0;
  const endResult = Math.min(currentPage * itemsPerPage, totalCount);

  return (
    <Layout>
      <div className="w-full text-white space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">
              Comments & Concerns
            </h1>
            <p className="text-sm text-[#8e92a4]">
              Review user feedback, questions, inquiries, and send admin responses.
            </p>
          </div>
          {isFetching && (
            <div className="flex items-center gap-2 text-xs text-[#8e92a4] bg-[#16171d] border border-[#2e313d] px-3 py-1.5 rounded-lg">
              <Loader2 size={14} className="animate-spin text-[#8e92a4]" />
              <span>Updating...</span>
            </div>
          )}
        </div>

        {/* Filter Pills and Search Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Status Tabs */}
          {/* <div className="flex items-center gap-2 bg-[#121316] border border-[#22242b] p-1 rounded-xl">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer flex items-center gap-2 ${
                statusFilter === 'all'
                  ? 'bg-white text-black font-semibold shadow-sm'
                  : 'text-[#8e92a4] hover:text-white'
              }`}
            >
              <span>All Concerns</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  statusFilter === 'all'
                    ? 'bg-black/10 text-black'
                    : 'bg-[#1e2029] text-[#8e92a4]'
                }`}
              >
                {totalCount}
              </span>
            </button>

            <button
              onClick={() => setStatusFilter('open')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer flex items-center gap-2 ${
                statusFilter === 'open'
                  ? 'bg-amber-500 text-black font-semibold shadow-sm'
                  : 'text-[#8e92a4] hover:text-white'
              }`}
            >
              <span>Open</span>
              {openCount > 0 && (
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    statusFilter === 'open'
                      ? 'bg-black/20 text-black'
                      : 'bg-amber-500/20 text-amber-400'
                  }`}
                >
                  {openCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setStatusFilter('resolved')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer flex items-center gap-2 ${
                statusFilter === 'resolved'
                  ? 'bg-emerald-500 text-black font-semibold shadow-sm'
                  : 'text-[#8e92a4] hover:text-white'
              }`}
            >
              <span>Resolved</span>
              {resolvedCount > 0 && (
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    statusFilter === 'resolved'
                      ? 'bg-black/20 text-black'
                      : 'bg-emerald-500/20 text-emerald-400'
                  }`}
                >
                  {resolvedCount}
                </span>
              )}
            </button>
          </div> */}

          {/* Controls: Per Page & Search */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Showing per page */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#8e92a4] whitespace-nowrap">
                Per page:
              </span>
              <div className="relative">
                <select
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="appearance-none pl-3 pr-7 py-1.5 bg-[#16171d] border border-[#2e313d] rounded-lg text-xs text-[#cfd3dc] focus:outline-none focus:border-gray-500 transition cursor-pointer"
                >
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </select>
                <ChevronDown
                  size={12}
                  className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#8e92a4]"
                />
              </div>
            </div>

            {/* Search Box */}
            <div className="relative w-full sm:w-64">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8e92a4]"
              />
              <input
                type="text"
                placeholder="Search concerns..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-9 pr-3 py-1.5 bg-[#16171d] border border-[#2e313d] rounded-lg text-xs text-white placeholder-[#686b77] focus:outline-none focus:border-gray-500 transition"
              />
            </div>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center justify-between text-red-400 text-sm">
            <div className="flex items-center gap-2">
              <AlertCircle size={16} />
              <span>
                {error?.data?.message || 'Failed to load comments and concerns.'}
              </span>
            </div>
            <button
              onClick={() => refetch()}
              className="text-xs underline hover:text-red-300"
            >
              Try Again
            </button>
          </div>
        )}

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
                    User
                  </th>
                  <th className="py-4 px-6 text-xs font-normal text-[#8e92a4] max-w-sm">
                    Concern / Message
                  </th>
                  <th className="py-4 px-6 text-xs font-normal text-[#8e92a4]">
                    Create Date
                  </th>
                  <th className="py-4 px-6 text-xs font-normal text-[#8e92a4]">
                    Reply Date
                  </th>
                  <th className="py-4 px-6 text-xs font-normal text-[#8e92a4]">
                    Status
                  </th>
                  <th className="py-4 px-6 text-xs font-normal text-[#8e92a4]">
                    Admin Reply
                  </th>
                  <th className="py-4 px-6 text-xs font-normal text-[#8e92a4] text-center">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#22242b]">
                {isLoading ? (
                  // Pulse Skeleton Rows
                  [1, 2, 3, 4].map((i) => (
                    <tr key={i} className="animate-pulse">
                      <td className="py-4 px-6">
                        <div className="h-4 w-6 bg-[#1e2029] rounded"></div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-[#1e2029]"></div>
                          <div className="space-y-1.5">
                            <div className="h-4 w-24 bg-[#1e2029] rounded"></div>
                            <div className="h-3 w-32 bg-[#1e2029] rounded"></div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="h-4 w-52 bg-[#1e2029] rounded mb-1"></div>
                        <div className="h-3 w-36 bg-[#1e2029] rounded"></div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="h-4 w-28 bg-[#1e2029] rounded"></div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="h-4 w-20 bg-[#1e2029] rounded"></div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="h-6 w-16 bg-[#1e2029] rounded-full"></div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="h-4 w-28 bg-[#1e2029] rounded"></div>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <div className="h-8 w-16 bg-[#1e2029] rounded-lg mx-auto"></div>
                      </td>
                    </tr>
                  ))
                ) : displayedTickets.length > 0 ? (
                  displayedTickets.map((ticket, index) => {
                    const serial = String(
                      (currentPage - 1) * itemsPerPage + index + 1
                    ).padStart(2, '0');
                    const initial =
                      (ticket.user_name || ticket.user_email || 'U')[0]?.toUpperCase() ||
                      'U';

                    return (
                      <tr
                        key={ticket.id}
                        className="hover:bg-[#16171d]/60 transition-colors"
                      >
                        {/* SL */}
                        <td className="py-4 px-6 text-sm text-[#8e92a4] font-normal">
                          {serial}
                        </td>

                        {/* User Info */}
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-[#1b1c24] border border-[#2e313d] flex items-center justify-center text-xs font-semibold text-[#8e92a4] shrink-0">
                              {initial}
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-medium text-white truncate max-w-[160px]">
                                {ticket.user_name || 'Anonymous'}
                              </div>
                              <div className="text-xs text-[#8e92a4] truncate max-w-[160px]">
                                {ticket.user_email || 'No email'}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Concern Message */}
                        <td className="py-4 px-6 max-w-sm">
                          <p
                            className="text-xs text-[#cfd3dc] line-clamp-2 leading-relaxed cursor-pointer hover:text-white transition"
                            onClick={() => setSelectedTicket(ticket)}
                            title="Click to view full message"
                          >
                            {ticket.message || 'No message content'}
                          </p>
                        </td>

                        {/* Create Date */}
                        <td className="py-4 px-6 text-xs text-[#cfd3dc] whitespace-nowrap">
                          {ticket.create_date || 'N/A'}
                        </td>

                        {/* Reply Date */}
                        <td className="py-4 px-6 text-xs text-[#8e92a4] whitespace-nowrap">
                          {ticket.reply_date || '--'}
                        </td>

                        {/* Status */}
                        <td className="py-4 px-6 whitespace-nowrap">
                          <StatusBadge status={ticket.status} />
                        </td>

                        {/* Admin Reply Preview */}
                        <td className="py-4 px-6 max-w-xs">
                          {ticket.admin_response ? (
                            <span
                              className="text-xs text-[#8e92a4] line-clamp-1 italic cursor-pointer hover:text-white transition"
                              onClick={() => setSelectedTicket(ticket)}
                              title={ticket.admin_response}
                            >
                              "{ticket.admin_response}"
                            </span>
                          ) : (
                            <span className="text-xs text-[#686b77] italic">
                              No reply yet
                            </span>
                          )}
                        </td>

                        {/* Action: View & Reply */}
                        <td className="py-4 px-6 text-center whitespace-nowrap">
                          <button
                            onClick={() => setSelectedTicket(ticket)}
                            className="px-3 py-1.5 rounded-lg border border-[#2e313d] bg-[#16171d] text-xs font-medium text-[#cfd3dc] hover:text-white hover:border-blue-500/40 hover:bg-blue-500/10 transition inline-flex items-center gap-1.5 cursor-pointer"
                            title="View details & reply"
                          >
                            <MessageSquare size={13} />
                            <span>
                              {ticket.admin_response ? 'View / Edit' : 'Reply'}
                            </span>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={8}
                      className="py-12 text-center text-[#8e92a4] text-sm"
                    >
                      No comments or concerns found.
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
                Showing{' '}
                <span className="text-white font-medium">{startResult}</span> -{' '}
                <span className="text-white font-medium">{endResult}</span> of{' '}
                <span className="text-white font-medium">{totalCount}</span> concerns
              </div>

              {totalPages > 1 && (
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="p-1.5 rounded-lg border border-[#2e313d] bg-[#16171d] text-[#8e92a4] hover:text-white hover:bg-[#1f2029] disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                    aria-label="Previous page"
                  >
                    <ChevronLeft size={16} />
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`min-w-8 h-8 px-2 rounded-lg text-xs font-medium transition cursor-pointer ${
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
                    className="p-1.5 rounded-lg border border-[#2e313d] bg-[#16171d] text-[#8e92a4] hover:text-white hover:bg-[#1f2029] disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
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

      {/* Detail & Reply Modal */}
      {selectedTicket && (
        <ConcernDetailModal
          key={selectedTicket.id}
          ticket={selectedTicket}
          isOpen={Boolean(selectedTicket)}
          onClose={() => setSelectedTicket(null)}
          onReplySuccess={() => refetch()}
        />
      )}
    </Layout>
  );
}
