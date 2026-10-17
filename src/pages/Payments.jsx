import { useState } from 'react';
import { Search } from 'lucide-react';
import Layout from '../layouts/Layout';

export default function PaymentBilling() {
  const [currentPage, setCurrentPage] = useState(2);
  const [searchQuery, setSearchQuery] = useState('');

  const payments = [
    {
      id: 1,
      user: 'trenify_co\nTrenify Co',
      transactionId: '8766789KJO04',
      subscribedPlan: 'rrl premium',
      purchaseDate: '23 Sep 25\n11:34 PM',
      expireDate: '23 Sep 25\n11:34 PM',
      price: '6.99',
      status: 'Purchase',
    },
    {
      id: 2,
      user: 'trenify_co\nTrenify Co',
      transactionId: '8766789KJO04',
      subscribedPlan: 'rrl premium',
      purchaseDate: '23 Sep 25\n11:34 PM',
      expireDate: '23 Sep 25\n11:34 PM',
      price: '6.99',
      status: 'Downgrade',
    },
    {
      id: 3,
      user: 'trenify_co\nTrenify Co',
      transactionId: '8766789KJO04',
      subscribedPlan: 'rrl Plus',
      purchaseDate: '23 Sep 25\n11:34 PM',
      expireDate: '23 Sep 25\n11:34 PM',
      price: '6.99',
      status: 'Renew',
    },
    {
      id: 4,
      user: 'trenify_co\nTrenify Co',
      transactionId: '8766789KJO04',
      subscribedPlan: 'Unlimited 36 hours pass',
      purchaseDate: '23 Sep 25\n11:34 PM',
      expireDate: '23 Sep 25\n11:34 PM',
      price: '6.99',
      status: 'Renew',
    },
    {
      id: 5,
      user: 'trenify_co\nTrenify Co',
      transactionId: '8766789KJO04',
      subscribedPlan: 'rrl premium',
      purchaseDate: '23 Sep 25\n11:34 PM',
      expireDate: '23 Sep 25\n11:34 PM',
      price: '6.99',
      status: 'Upgrade',
    },
    {
      id: 6,
      user: 'trenify_co\nTrenify Co',
      transactionId: '8766789KJO04',
      subscribedPlan: 'rrl premium',
      purchaseDate: '23 Sep 25\n11:34 PM',
      expireDate: '23 Sep 25\n11:34 PM',
      price: '6.99',
      status: 'Renew',
    },
    {
      id: 7,
      user: 'trenify_co\nTrenify Co',
      transactionId: '8766789KJO04',
      subscribedPlan: 'rrl premium',
      purchaseDate: '23 Sep 25\n11:34 PM',
      expireDate: '23 Sep 25\n11:34 PM',
      price: '6.99',
      status: 'Purchase',
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Purchase':
        return 'text-gray-400';
      case 'Downgrade':
        return 'text-red-400';
      case 'Renew':
        return 'text-green-400';
      case 'Upgrade':
        return 'text-blue-400';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <Layout>
      <div className="w-full">
        {/* Header */}
        <h1 className="text-white text-2xl font-semibold mb-8">Payment & Billing</h1>

        {/* Controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="text-gray-400 text-sm">Showing per page</span>
            <select className="bg-black text-white text-sm px-3 py-2 rounded border border-gray-700 cursor-pointer">
              <option>20</option>
              <option>50</option>
              <option>100</option>
            </select>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
            <input
              type="text"
              placeholder="Search here..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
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
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 w-12">SL.</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 min-w-32">User</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 min-w-32">Transaction ID</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 min-w-32">Subscribed Plan</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 min-w-32">Purchase Date</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 min-w-32">Expire Date</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 min-w-20">Price ($)</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 min-w-24">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {payments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-black/30 transition">
                    <td className="px-6 py-4 text-sm text-gray-400">0{payment.id}</td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        {payment.user.split('\n').map((line, i) => (
                          <div key={i} className={i === 0 ? 'text-gray-400' : 'text-gray-500'}>
                            {line}
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">{payment.transactionId}</td>
                    <td className="px-6 py-4 text-sm text-gray-400">{payment.subscribedPlan}</td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        {payment.purchaseDate.split('\n').map((line, i) => (
                          <div key={i} className="text-gray-400">
                            {line}
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        {payment.expireDate.split('\n').map((line, i) => (
                          <div key={i} className="text-gray-400">
                            {line}
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-white font-medium">{payment.price}</td>
                    <td className={`px-6 py-4 text-sm font-medium ${getStatusColor(payment.status)}`}>
                      {payment.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-gray-800 flex items-center justify-center gap-2">
            {[1, 2, 3, 4, 5].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 flex items-center justify-center rounded text-xs font-medium transition ${
                  currentPage === page
                    ? 'bg-gray-700 text-white'
                    : 'text-gray-500 hover:bg-black'
                }`}
              >
                {String(page).padStart(2, '0')}
              </button>
            ))}
            <span className="text-gray-600 text-xs">...</span>
            <button className="w-8 h-8 flex items-center justify-center rounded text-xs font-medium text-gray-500 hover:bg-black transition">
              17
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
