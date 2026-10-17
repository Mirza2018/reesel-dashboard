import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import Layout from '../layouts/Layout';
import { useGetDashboardOverviewQuery } from '../redux/features/dashboard/dashboardApi';

export default function Dashboard() {
  const { data } = useGetDashboardOverviewQuery();
  const dashboardData = data?.data || {};

  // Fallback data
  const revenueData = dashboardData.revenue_data || [
    { month: 'Jan', revenue: 4000, users: 2400 },
    { month: 'Feb', revenue: 3000, users: 1398 },
    { month: 'Mar', revenue: 2000, users: 9800 },
    { month: 'Apr', revenue: 2780, users: 3908 },
    { month: 'May', revenue: 1890, users: 4800 },
    { month: 'Jun', revenue: 2390, users: 3800 },
    { month: 'Jul', revenue: 3490, users: 4300 },
  ];

  const activityData = dashboardData.activity_data || [
    { day: 'Mon', activity: 400 },
    { day: 'Tue', activity: 300 },
    { day: 'Wed', activity: 520 },
    { day: 'Thu', activity: 780 },
    { day: 'Fri', activity: 890 },
    { day: 'Sat', activity: 690 },
    { day: 'Sun', activity: 490 },
  ];

  const stats = [
    {
      title: 'Total Users',
      value: dashboardData.total_users || '1,245',
      change: dashboardData.users_change || '+12%',
      icon: '👥',
      bgGradient: 'from-blue-600/20 to-blue-500/10',
      borderColor: 'border-blue-500/30',
      changeColor: 'text-green-400',
    },
    {
      title: 'Total Revenue',
      value: dashboardData.total_revenue || '$45,231',
      change: dashboardData.revenue_change || '+8%',
      icon: '💳',
      bgGradient: 'from-green-600/20 to-green-500/10',
      borderColor: 'border-green-500/30',
      changeColor: 'text-green-400',
    },
    {
      title: 'Growth Rate',
      value: dashboardData.growth_rate || '24.5%',
      change: dashboardData.growth_change || '+5%',
      icon: '📈',
      bgGradient: 'from-purple-600/20 to-purple-500/10',
      borderColor: 'border-purple-500/30',
      changeColor: 'text-green-400',
    },
    {
      title: 'Active Sessions',
      value: dashboardData.active_sessions || '342',
      change: dashboardData.sessions_change || '+3%',
      icon: '⚙️',
      bgGradient: 'from-orange-600/20 to-orange-500/10',
      borderColor: 'border-orange-500/30',
      changeColor: 'text-green-400',
    },
  ];

  const activities = [
    { id: 1, title: 'New user signup', time: '5 minutes ago', color: 'bg-green-500' },
    { id: 2, title: 'Payment received', time: '1 hour ago', color: 'bg-blue-500' },
    { id: 3, title: 'System update', time: '2 hours ago', color: 'bg-purple-500' },
    { id: 4, title: 'Account verified', time: '3 hours ago', color: 'bg-yellow-500' },
    { id: 5, title: 'Settings updated', time: '5 hours ago', color: 'bg-pink-500' },
  ];

  return (
    <Layout>
      <div className="w-full">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-gray-400">Welcome back! Here's your performance overview.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className={`bg-gradient-to-br ${stat.bgGradient} border ${stat.borderColor} backdrop-blur-sm rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:border-opacity-50`}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="text-3xl">{stat.icon}</div>
                <span className={`text-sm font-semibold ${stat.changeColor} bg-green-500/10 px-3 py-1 rounded-full`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-gray-400 text-sm font-medium mb-2">{stat.title}</h3>
              <p className="text-3xl font-bold text-white">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Overview */}
          <div className="lg:col-span-2 bg-neutral-900 border border-neutral-800 rounded-xl p-6 hover:border-neutral-700 transition-all duration-300">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-white mb-1">Revenue Overview</h2>
              <p className="text-gray-400 text-sm">Monthly revenue and user trends</p>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                    labelStyle={{ color: '#f3f4f6' }}
                  />
                  <Legend />
                  <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRevenue)" />
                  <Area type="monotone" dataKey="users" stroke="#10b981" fillOpacity={1} fill="url(#colorUsers)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 hover:border-neutral-700 transition-all duration-300">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-white mb-1">Recent Activity</h2>
              <p className="text-gray-400 text-sm">Latest updates</p>
            </div>
            <div className="space-y-4">
              {activities.map((activity) => (
                <div key={activity.id} className="flex items-center gap-3 pb-4 border-b border-neutral-800 last:border-b-0">
                  <div className={`w-3 h-3 ${activity.color} rounded-full`}></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{activity.title}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Activity Chart */}
        <div className="mt-6 bg-neutral-900 border border-neutral-800 rounded-xl p-6 hover:border-neutral-700 transition-all duration-300">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white mb-1">Weekly Activity</h2>
            <p className="text-gray-400 text-sm">User engagement throughout the week</p>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="day" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                  labelStyle={{ color: '#f3f4f6' }}
                />
                <Bar dataKey="activity" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </Layout>
  );
}
