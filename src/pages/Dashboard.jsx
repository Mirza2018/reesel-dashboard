import { useState, useMemo } from 'react';
import { ChevronDown, User, Loader2 } from 'lucide-react';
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
import { getImageUrl } from '../config/env';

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

// Maps numerical values to visual Y-axis levels [0..6] (0, 10, 20, 50, 100, 500, 1000)
function valueToLevel(val) {
  const v = Number(val) || 0;
  if (v <= 0) return 0;
  if (v <= 10) return (v / 10) * 1.0;
  if (v <= 20) return 1.0 + ((v - 10) / 10) * 1.0;
  if (v <= 50) return 2.0 + ((v - 20) / 30) * 1.0;
  if (v <= 100) return 3.0 + ((v - 50) / 50) * 1.0;
  if (v <= 500) return 4.0 + ((v - 100) / 400) * 1.0;
  if (v <= 1000) return 5.0 + ((v - 500) / 500) * 1.0;
  return 6.0;
}

// Filter labels map
const FILTER_DISPLAY_MAP = {
  this_year: 'This Year',
  this_month: 'This Month',
  this_week: 'This Week',
};

// Loading Skeleton matching exact dashboard structure
function DashboardSkeleton() {
  return (
    <div className="w-full space-y-6 animate-pulse">
      {/* Top Greeting Banner Skeleton */}
      <div className="bg-[#121316] border border-[#22242b] rounded-2xl p-6">
        <div className="h-4 w-28 bg-[#1e2029] rounded mb-2"></div>
        <div className="h-8 w-60 bg-[#1e2029] rounded"></div>
      </div>

      {/* User Overview Skeleton */}
      <div className="bg-[#121316] border border-[#22242b] rounded-2xl p-6">
        <div className="h-6 w-36 bg-[#1e2029] rounded mb-6"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="bg-[#16171d] border border-[#252732] rounded-xl p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="h-7 w-12 bg-[#1e2029] rounded"></div>
                <div className="w-9 h-9 rounded-full bg-[#1e2029]"></div>
              </div>
              <div className="h-4 w-24 bg-[#1e2029] rounded mb-2"></div>
              <div className="h-3 w-40 bg-[#1e2029] rounded"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Growth Overview Skeleton */}
      <div className="bg-[#121316] border border-[#22242b] rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="h-6 w-40 bg-[#1e2029] rounded"></div>
          <div className="h-8 w-28 bg-[#1e2029] rounded-lg"></div>
        </div>
        <div className="h-64 w-full bg-[#16171d] rounded-xl flex items-center justify-center">
          <div className="text-[#8e92a4] text-sm flex items-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin text-[#8e92a4]" />
            <span>Loading growth overview...</span>
          </div>
        </div>
      </div>

      {/* Today's Subscriber List Skeleton */}
      <div>
        <div className="h-6 w-52 bg-[#1e2029] rounded mb-4"></div>
        <div className="bg-[#121316] border border-[#22242b] rounded-2xl p-6">
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="flex items-center justify-between py-3 border-b border-[#22242b] last:border-b-0"
              >
                <div className="h-4 w-8 bg-[#1e2029] rounded"></div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#1e2029]"></div>
                  <div className="space-y-1">
                    <div className="h-4 w-24 bg-[#1e2029] rounded"></div>
                    <div className="h-3 w-16 bg-[#1e2029] rounded"></div>
                  </div>
                </div>
                <div className="h-4 w-32 bg-[#1e2029] rounded"></div>
                <div className="h-4 w-24 bg-[#1e2029] rounded"></div>
                <div className="h-4 w-20 bg-[#1e2029] rounded"></div>
                <div className="h-4 w-20 bg-[#1e2029] rounded"></div>
                <div className="h-4 w-14 bg-[#1e2029] rounded-full"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  // Initially growth_filter is 'this_year'
  const [growthFilter, setGrowthFilter] = useState('this_year');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Fetch real data from API
  const { data, isLoading, isFetching, isError, refetch } =
    useGetDashboardOverviewQuery(growthFilter);

  const dashboardData = useMemo(() => {
    let current = data;
    // Safely unwrap up to 3 levels of nested { data: ... }
    for (let i = 0; i < 3; i++) {
      if (
        current &&
        typeof current === 'object' &&
        current.data &&
        typeof current.data === 'object' &&
        !Array.isArray(current.data)
      ) {
        current = current.data;
      }
    }
    return current;
  }, [data]);

  const header = dashboardData?.header;
  const userOverview = dashboardData?.user_overview;
  const growthOverview = dashboardData?.growth_overview;

  // Real stats cards directly from API response
  const statCards = useMemo(() => {
    if (
      userOverview?.cards &&
      Array.isArray(userOverview.cards) &&
      userOverview.cards.length > 0
    ) {
      return userOverview.cards.map((c) => ({
        id: c.id,
        title: c.title,
        value: c.value,
        subtitle: c.subtitle,
        hasCrown:
          c.icon === 'crown' ||
          c.icon === 'award' ||
          c.icon === 'users' ||
          c.id === 'total_user' ||
          c.id === 'plus_user' ||
          c.id === 'premium_user',
      }));
    }

    if (userOverview) {
      return [
        {
          id: 'total_user',
          title: 'Total User',
          subtitle: 'Total registered user since',
          value: userOverview.total_users ?? 0,
          hasCrown: true,
        },
        {
          id: 'free_user',
          title: 'Free Plan User',
          subtitle: 'Total users who are using free plan',
          value: userOverview.free_plan_users ?? 0,
          hasCrown: false,
        },
        {
          id: 'plus_user',
          title: 'rai Plus User',
          subtitle: 'Total users who are using plus plan',
          value: userOverview.plus_users ?? 0,
          hasCrown: true,
        },
        {
          id: 'premium_user',
          title: 'rai Premium User',
          subtitle: 'Total users who are using premium plan',
          value: userOverview.premium_users ?? 0,
          hasCrown: true,
        },
      ];
    }

    return [];
  }, [userOverview]);

  // Real chart points directly from API response
  const chartPoints = useMemo(() => {
    if (
      growthOverview?.labels &&
      Array.isArray(growthOverview.labels) &&
      growthOverview?.data &&
      Array.isArray(growthOverview.data) &&
      growthOverview.labels.length > 0
    ) {
      return growthOverview.labels.map((label, idx) => {
        const val = growthOverview.data[idx] ?? 0;
        return {
          name: label,
          value: val,
          level: valueToLevel(val),
        };
      });
    }

    return [];
  }, [growthOverview]);

  // Real subscribers list directly from API
  const subscribers = useMemo(() => {
    const list =
      dashboardData?.today_subscribers || dashboardData?.recent_users;
    return Array.isArray(list) ? list : [];
  }, [dashboardData]);

  const availableFilters = growthOverview?.available_filters || [
    'this_week',
    'this_month',
    'this_year',
  ];

  const hasData = Boolean(
    dashboardData && (header || userOverview || growthOverview)
  );

  // If initial load and no real data yet, show skeleton loading
  if (isLoading || (!hasData && !isError)) {
    return (
      <Layout>
        <DashboardSkeleton />
      </Layout>
    );
  }

  if (isError && !hasData) {
    return (
      <Layout>
        <div className="w-full p-8 bg-[#121316] border border-[#22242b] rounded-2xl text-center">
          <p className="text-red-400 mb-4 text-sm font-medium">
            Failed to load dashboard overview data.
          </p>
          <button
            onClick={() => refetch()}
            className="px-4 py-2 bg-[#1e2029] hover:bg-[#282a36] text-white text-sm rounded-lg border border-[#2e313d] transition"
          >
            Try Again
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="w-full space-y-6">
        {/* Top Greeting Banner */}
        <div className="bg-[#121316] border border-[#22242b] rounded-2xl p-6">
          <p className="text-sm text-[#8e92a4] mb-1 font-normal">
            {header?.greeting ? `${header.greeting},` : 'Good morning,'}
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
            {header?.admin_name || 'Admin'}
          </h1>
        </div>

        {/* User Overview Section */}
        <div className="bg-[#121316] border border-[#22242b] rounded-2xl p-6">
          <h2 className="text-lg md:text-xl font-bold text-white mb-6">User Overview</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {statCards.map((stat) => (
              <div
                key={stat.id}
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
            <div className="flex items-center gap-3">
              <h2 className="text-lg md:text-xl font-bold text-white">Growth Overview</h2>
              {isFetching && (
                <Loader2 size={16} className="animate-spin text-[#8e92a4]" />
              )}
            </div>

            {/* Timeframe Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 px-3.5 py-1.5 bg-[#16171d] border border-[#2e313d] rounded-lg text-sm text-[#cfd3dc] hover:text-white hover:border-gray-500 transition"
              >
                <span>{FILTER_DISPLAY_MAP[growthFilter] || growthFilter}</span>
                <ChevronDown size={15} className="text-[#8e92a4]" />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-[#16171d] border border-[#2e313d] rounded-lg shadow-xl py-1 z-20">
                  {availableFilters.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setGrowthFilter(opt);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs transition ${
                        growthFilter === opt
                          ? 'text-white bg-[#22242e]'
                          : 'text-gray-400 hover:text-white hover:bg-[#1f2029]'
                      }`}
                    >
                      {FILTER_DISPLAY_MAP[opt] || opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Smooth Line Chart */}
          <div className="h-64 md:h-72 w-full">
            {chartPoints.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={chartPoints}
                  margin={{ top: 15, right: 15, left: -15, bottom: 5 }}
                >
                  <CartesianGrid
                    stroke="#22242e"
                    strokeDasharray="4 4"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    stroke="#717684"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    dy={5}
                  />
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
                            <div className="text-[#8e92a4]">{item.name || 'Growth'}</div>
                            <div className="text-white font-semibold text-sm">
                              {item.value} users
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
                    dot={{ r: 2.5, fill: '#ffffff', stroke: '#121316', strokeWidth: 1 }}
                    activeDot={{
                      r: 4.5,
                      fill: '#ffffff',
                      stroke: '#121316',
                      strokeWidth: 2,
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full flex items-center justify-center text-[#8e92a4] text-sm">
                No growth data available for this timeframe.
              </div>
            )}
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
                  {subscribers.length > 0 ? (
                    subscribers.map((item, idx) => {
                      const [pDate, pTime] = (item.purchase_date || '').split('\n');
                      const [eDate, eTime] = (item.expire_date || '').split('\n');
                      const avatarUrl = item.photo ? getImageUrl(item.photo) : null;
                      const initial = (item.name || item.username || 'U')[0]?.toUpperCase() || 'U';

                      return (
                        <tr
                          key={item.id || idx}
                          className="hover:bg-[#16171d]/60 transition-colors"
                        >
                          <td className="py-4 px-6 text-sm text-[#8e92a4] font-normal">
                            {item.sl || String(idx + 1).padStart(2, '0')}
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-3">
                              {avatarUrl ? (
                                <img
                                  src={avatarUrl}
                                  alt={item.name || item.username}
                                  className="w-8 h-8 rounded-full object-cover border border-[#2e313d]"
                                  onError={(e) => {
                                    e.target.style.display = 'none';
                                  }}
                                />
                              ) : (
                                <div className="w-8 h-8 rounded-full bg-[#1e2029] border border-[#2e313d] flex items-center justify-center text-xs font-medium text-[#8e92a4] shrink-0">
                                  {initial}
                                </div>
                              )}
                              <div>
                                <div className="text-sm font-medium text-white">
                                  {item.username}
                                </div>
                                <div className="text-xs text-[#8e92a4]">
                                  {item.name}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-sm text-[#cfd3dc]">
                            {item.email}
                          </td>
                          <td className="py-4 px-6 text-sm text-[#cfd3dc] max-w-[160px] leading-snug">
                            {item.subscribed_plan}
                          </td>
                          <td className="py-4 px-6">
                            <div className="text-sm text-[#cfd3dc]">
                              {pDate || item.purchase_date}
                            </div>
                            {pTime && (
                              <div className="text-xs text-[#8e92a4]">{pTime}</div>
                            )}
                          </td>
                          <td className="py-4 px-6">
                            <div className="text-sm text-[#cfd3dc]">
                              {eDate || item.expire_date}
                            </div>
                            {eTime && (
                              <div className="text-xs text-[#8e92a4]">{eTime}</div>
                            )}
                          </td>
                          <td className="py-4 px-6 text-sm font-medium">
                            <span
                              className={
                                item.is_active || item.status === 'Active'
                                  ? 'text-[#10b981]'
                                  : 'text-[#8e92a4]'
                              }
                            >
                              {item.status || (item.is_active ? 'Active' : 'Inactive')}
                            </span>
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
                        No subscribers recorded for today.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
