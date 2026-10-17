import { useState } from 'react';
import { Eye, MoreVertical } from 'lucide-react';
import Layout from '../layouts/Layout';

export default function Subscription() {
  const [currentPage, setCurrentPage] = useState(1);
  const [subscriptions, setSubscriptions] = useState([
    {
      id: 1,
      planName: 'Hr plus',
      paymentCycle: 'Monthly',
      features: 'Compliance & in-depth reasoning Use text tracking for pixels of the daam.',
      price: '$.99',
      status: 'Inactive',
    },
    {
      id: 2,
      planName: 'Unlimited 36 hrs pass',
      paymentCycle: '36 hours',
      features: 'Compliance & in-depth reasoning Use text tracking for pixels of the daam.',
      price: '$.99',
      status: 'Inactive',
    },
    {
      id: 3,
      planName: 'hr premium',
      paymentCycle: 'Monthly',
      features: 'Compliance & in-depth reasoning Use text tracking for pixels of the daam.',
      price: '$.99',
      status: 'Inactive',
    },
    {
      id: 4,
      planName: 'Free (Blaze Pass)',
      paymentCycle: '—',
      features: 'Compliance & in-depth reasoning Use text tracking for pixels of the daam.',
      price: '$.00',
      status: 'Inactive',
    },
  ]);
  const [openMenu, setOpenMenu] = useState(null);

  const toggleStatus = (id) => {
    setSubscriptions(subscriptions.map(sub =>
      sub.id === id ? { ...sub, status: sub.status === 'Active' ? 'Inactive' : 'Active' } : sub
    ));
    setOpenMenu(null);
  };

  return (
    <Layout>
      <div className="w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-white text-2xl font-semibold">Subscription</h1>
            <div className="flex gap-4 mt-3">
              <button className="text-gray-400 text-sm pb-2 border-b border-gray-500">Subscription Plan</button>
              <button className="text-gray-500 text-sm pb-2">Subscriber List</button>
            </div>
          </div>
          <button className="flex items-center gap-2 text-gray-400 hover:text-white transition text-sm">
            <span>+</span> Create New Plan
          </button>
        </div>

        {/* Table */}
        <div className="bg-gray-900 rounded-lg border border-gray-800">
          {/* Pagination Info */}
          <div className="px-6 py-4 border-b border-gray-800 flex items-center gap-3">
            <span className="text-gray-400 text-sm">Showing per page</span>
            <select className="bg-black text-white text-sm px-3 py-1 rounded border border-gray-700 cursor-pointer">
              <option>20</option>
              <option>50</option>
              <option>100</option>
            </select>
          </div>

          {/* Table Content */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-black border-b border-gray-700">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 w-12">SL</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">Plan Name</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">Payment Cycle</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">Features</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">Price ($)</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {subscriptions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-black/50 transition">
                    <td className="px-6 py-4 text-sm text-gray-400">0{sub.id}</td>
                    <td className="px-6 py-4 text-sm text-white font-medium">{sub.planName}</td>
                    <td className="px-6 py-4 text-sm text-gray-400">{sub.paymentCycle}</td>
                    <td className="px-6 py-4 text-sm text-gray-400 max-w-xs">
                      <span className="line-clamp-2">{sub.features}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-white font-medium">{sub.price}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-3 py-1 text-xs font-medium rounded ${
                          sub.status === 'Active'
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {sub.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3 relative">
                        <button className="text-gray-400 hover:text-white transition">
                          <Eye size={18} />
                        </button>
                        <div className="relative">
                          <button
                            onClick={() => setOpenMenu(openMenu === sub.id ? null : sub.id)}
                            className="text-gray-400 hover:text-white transition"
                          >
                            <MoreVertical size={18} />
                          </button>
                          {openMenu === sub.id && (
                            <div className="absolute right-0 mt-2 w-48 bg-black border border-gray-700 rounded-lg shadow-lg z-50">
                              <button
                                onClick={() => toggleStatus(sub.id)}
                                className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white transition first:rounded-t-lg"
                              >
                                Mark as {sub.status === 'Active' ? 'Inactive' : 'Active'}
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer Pagination */}
          <div className="px-6 py-4 border-t border-gray-800 flex items-center justify-between">
            <div></div>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4].map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 flex items-center justify-center rounded text-xs font-medium transition ${
                    currentPage === page
                      ? 'bg-gray-700 text-white'
                      : 'text-gray-400 hover:bg-black'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
