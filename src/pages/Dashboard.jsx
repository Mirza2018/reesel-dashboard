import { useState } from 'react';
import { useSelector } from 'react-redux';
import { ChevronDown, User } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import Layout from '../layouts/Layout';
import { useGetDashboardOverviewQuery } from '../redux/features/dashboard/dashboardApi';

// Icon component that renders user silhouette with optional crown badge
function UserCardIcon({ hasCrown = false }) {
  return (
    <div className="w-9 h-9 rounded-full border border-[#2e313d] bg-[#1a1c24] flex items-center justify-center text-[#8e92a4] relative shrink-0">
      <User size={18} strokeWidth={1.5} />
      {hasCrown && (
        <span className="absolute bottom-1 right-1 flex items-center justify-center text-[#8e92a4]">
          <svg
            className="w-2.5 h-2.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a.5.5 0 0 0 .551.255l6.053-1.615a.5.5 0 0 1 .607.607l-2.019 7.57a.5.5 0 0 1-.485.371H3.896a.5.5 0 0 1-.485-.371L1.392 8.112a.5.5 0 0 1 .607-.607l6.053 1.615a.5.5 0 0 0 .551-.255z" />
          </svg>
        </span>
      )}
    </div>
  );
}

export default function Dashboard() {
  const { data } = useGetDashboardOverviewQuery();
  const dashboardData = data?.data || {};
  const authUser = useSelector((state) => state.auth?.user);

  const [timeframe, setTimeframe] = useState('This Month');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // User display name from auth or default Peter John White
  const userName =
    authUser?.name ||
    authUser?.fullName ||
    authUser?.username ||
    'Peter John White';

  // Stats for User Overview
  const stats = [
    {
      title: 'Total User',
      subtitle: 'Total registered user since',
      value: dashboardData.total_users ?? 125,
      hasCrown: true,
    },
    {
      title: 'Free Plan User',
      subtitle: 'Total users who are using free plan',
      value: dashboardData.free_plan_users ?? 125,
      hasCrown: false,
    },
    {
      title: 'rai Plus User',
      subtitle: 'Total users who are using plus plan',
      value: dashboardData.plus_plan_users ?? 125,
      hasCrown: true,
    },
    {
      title: 'rai Premium User',
      subtitle: 'Total users who are using premium plan',
      value: dashboardData.premium_plan_users ?? 125,
      hasCrown: true,
    },
  ];

  // Growth overview data mapping for non-linear scale matching provided screenshot
  // Levels: 0=0, 1=10, 2=20, 3=50, 4=100, 5=500, 6=1000
  const growthDataMap = {
    'This Month': [
      { step: 1, level: 1.0, value: 10 },
      { step: 2, level: 1.6, value: 25 },
      { step: 3, level: 2.9, value: 50 },
      { step: 4, level: 2.1, value: 30 },
      { step: 5, level: 0.35, value: 3 },
      { step: 6, level: 1.1, value: 12 },
      { step: 7, level: 1.8, value: 22 },
      { step: 8, level: 2.4, value: 38 },
      { step: 9, level: 4.6, value: 380 },
      { step: 10, level: 4.3, value: 320 },
      { step: 11, level: 2.8, value: 45 },
      { step: 12, level: 3.1, value: 55 },
      { step: 13, level: 3.9, value: 95 },
      { step: 14, level: 3.5, value: 70 },
      { step: 15, level: 3.3, value: 60 },
      { step: 16, level: 3.3, value: 60 },
      { step: 17, level: 1.9, value: 19 },
      { step: 18, level: 1.8, value: 18 },
      { step: 19, level: 1.7, value: 17 },
      { step: 20, level: 0.7, value: 7 },
      { step: 21, level: 1.3, value: 15 },
      { step: 22, level: 2.8, value: 50 },
      { step: 23, level: 3.8, value: 90 },
    ],
    'This Week': [
      { step: 1, level: 1.2, value: 15 },
      { step: 2, level: 2.1, value: 35 },
      { step: 3, level: 3.2, value: 60 },
      { step: 4, level: 1.8, value: 20 },
      { step: 5, level: 2.5, value: 40 },
      { step: 6, level: 4.2, value: 280 },
      { step: 7, level: 3.8, value: 90 },
    ],
    'This Year': [
      { step: 1, level: 0.8, value: 8 },
      { step: 2, level: 1.5, value: 20 },
      { step: 3, level: 2.4, value: 40 },
      { step: 4, level: 3.0, value: 50 },
      { step: 5, level: 3.8, value: 90 },
      { step: 6, level: 4.5, value: 350 },
      { step: 7, level: 4.8, value: 450 },
      { step: 8, level: 3.6, value: 80 },
      { step: 9, level: 3.9, value: 95 },
      { step: 10, level: 4.2, value: 250 },
      { step: 11, level: 4.0, value: 100 },
      { step: 12, level: 4.7, value: 400 },
    ],
  };

  const currentChartData = growthDataMap[timeframe] || growthDataMap['This Month'];

  // Subscriber list data
  const subscribers = [
    {
      sl: '01',
      user: 'trendify_co',
      company: 'Trendify Co.',
      email: 'test@gmail.com',
      plan: 'rai premium',
      purchaseDate: '23 Sep 25',
      purchaseTime: '11:34 PM',
      expireDate: '23 Sep 25',
      expireTime: '11:34 PM',
      status: 'Active',
    },
    {
      sl: '02',
      user: 'trendify_co',
      company: 'Trendify Co.',
      email: 'test@gmail.com',
      plan: 'rai plus',
      purchaseDate: '23 Sep 25',
      purchaseTime: '11:34 PM',
      expireDate: '23 Sep 25',
      expireTime: '11:34 PM',
      status: 'Active',
    },
    {
      sl: '03',
      user: 'trendify_co',
      company: 'Trendify Co.',
      email: 'test@gmail.com',
      plan: 'Unlimited 36 hours pass',
      purchaseDate: '23 Sep 25',
      purchaseTime: '11:34 PM',
      expireDate: '23 Sep 25',
      expireTime: '11:34 PM',
      status: 'Active',
    },
  ];

  return (
    <Layout>
      <div className="w-full space-y-6">
        {/* Top Greeting Banner */}
        <div className="bg-[#121316] border border-[#22242b] rounded-2xl p-6">
          <p className="text-sm text-[#8e92a4] mb-1 font-normal">Good morning,</p>
          <h1 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
            {userName}! <span role="img" aria-label="wave">👋</span>
          </h1>
        </div>

        {/* User Overview Section */}
        <div className="bg-[#121316] border border-[#22242b] rounded-2xl p-6">
          <h2 className="text-lg md:text-xl font-bold text-white mb-6">User Overview</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-[#16171d] border border-[#252732] rounded-xl p-5 hover:border-[#353846] transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-bold text-white">{stat.value}</span>
                  <UserCardIcon hasCrown={stat.hasCrown} />
                </div>
                <h3 className="text-sm font-medium text-white mb-0.5">{stat.title}</h3>
                <p className="text-xs text-[#8e92a4]">{stat.subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Growth Overview Section */}
        <div className="bg-[#121316] border border-[#22242b] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg md:text-xl font-bold text-white">Growth Overview</h2>

            {/* Timeframe Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 px-3.5 py-1.5 bg-[#16171d] border border-[#2e313d] rounded-lg text-sm text-[#cfd3dc] hover:text-white hover:border-gray-500 transition"
              >
                <span>{timeframe}</span>
                <ChevronDown size={15} className="text-[#8e92a4]" />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-[#16171d] border border-[#2e313d] rounded-lg shadow-xl py-1 z-20">
                  {['This Week', 'This Month', 'This Year'].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setTimeframe(option);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs transition ${
                        timeframe === option
                          ? 'text-white bg-[#22242e]'
                          : 'text-gray-400 hover:text-white hover:bg-[#1f2029]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Smooth Line Chart */}
          <div className="h-64 md:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={currentChartData}
                margin={{ top: 15, right: 10, left: -15, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="#22242e"
                  strokeDasharray="4 4"
                  vertical={false}
                />
                <XAxis dataKey="step" hide />
                <YAxis
                  domain={[0, 6]}
                  ticks={[0, 1, 2, 3, 4, 5, 6]}
                  tickFormatter={(val) => {
                    const labels = {
                      0: '0',
                      1: '10',
                      2: '20',
                      3: '50',
                      4: '100',
                      5: '500',
                      6: '1000',
                    };
                    return labels[val] ?? '';
                  }}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#717684', fontSize: 12 }}
                  width={50}
                />
                <Tooltip
                  cursor={{ stroke: '#2e313d', strokeDasharray: '3 3' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const item = payload[0].payload;
                      return (
                        <div className="bg-[#1b1c24] border border-[#2e313d] px-3 py-1.5 rounded-lg shadow-xl text-xs">
                          <div className="text-[#8e92a4]">Growth</div>
                          <div className="text-white font-semibold text-sm">
                            {item.value}
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Line
                  type="natural"
                  dataKey="level"
                  stroke="#ffffff"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{
                    r: 4,
                    fill: '#ffffff',
                    stroke: '#121316',
                    strokeWidth: 2,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Today's Subscriber List Section */}
        <div>
          <h2 className="text-lg md:text-xl font-bold text-white mb-4">
            Today’s Subscriber List
          </h2>

          <div className="bg-[#121316] border border-[#22242b] rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="border-b border-[#22242b]">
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
                      Subscribed Plan
                    </th>
                    <th className="py-4 px-6 text-xs font-normal text-[#8e92a4]">
                      Purchase Date
                    </th>
                    <th className="py-4 px-6 text-xs font-normal text-[#8e92a4]">
                      Expire Date
                    </th>
                    <th className="py-4 px-6 text-xs font-normal text-[#8e92a4]">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#22242b]">
                  {subscribers.map((item, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-[#16171d]/60 transition-colors"
                    >
                      <td className="py-4 px-6 text-sm text-[#8e92a4] font-normal">
                        {item.sl}
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-sm font-medium text-white">
                          {item.user}
                        </div>
                        <div className="text-xs text-[#8e92a4]">
                          {item.company}
                        </div>
                      </td>
                      <td className="py-4 px-6 text-sm text-[#cfd3dc]">
                        {item.email}
                      </td>
                      <td className="py-4 px-6 text-sm text-[#cfd3dc] max-w-[160px] leading-snug">
                        {item.plan}
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-sm text-[#cfd3dc]">
                          {item.purchaseDate}
                        </div>
                        <div className="text-xs text-[#8e92a4]">
                          {item.purchaseTime}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-sm text-[#cfd3dc]">
                          {item.expireDate}
                        </div>
                        <div className="text-xs text-[#8e92a4]">
                          {item.expireTime}
                        </div>
                      </td>
                      <td className="py-4 px-6 text-sm font-medium text-[#10b981]">
                        {item.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
