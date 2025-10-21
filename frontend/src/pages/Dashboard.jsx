import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { workOrdersAPI } from '../services/api';
import Navbar from '../components/Navbar';
import Loading from '../components/Loading';
import { getPriorityBadgeClass, getStatusBadgeClass, getTimeAgo } from '../utils/helpers';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [urgentOrders, setUrgentOrders] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [statsData, urgentData, recentData] = await Promise.all([
        workOrdersAPI.getStats(),
        workOrdersAPI.getUrgent(5),
        workOrdersAPI.getRecent(5)
      ]);

      setStats(statsData.stats);
      setUrgentOrders(urgentData.workOrders);
      setRecentOrders(recentData.workOrders);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <Loading message="Loading dashboard..." />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        </div>
      </>
    );
  }

  const StatCard = ({ title, value, icon, bgColor }) => (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
        </div>
        <div className={`${bgColor} p-3 rounded-lg`}>
          <span className="text-2xl">{icon}</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Overview of your work orders and recent activity</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Orders"
            value={stats?.total || 0}
            icon="📋"
            bgColor="bg-blue-100"
          />
          <StatCard
            title="Open"
            value={stats?.open || 0}
            icon="📂"
            bgColor="bg-green-100"
          />
          <StatCard
            title="In Progress"
            value={stats?.in_progress || 0}
            icon="⚙️"
            bgColor="bg-yellow-100"
          />
          <StatCard
            title="Completed"
            value={stats?.completed || 0}
            icon="✅"
            bgColor="bg-purple-100"
          />
        </div>

        {/* Urgent/High Priority Orders */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Urgent & High Priority Orders
            </h2>
            <Link to="/work-orders" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View all →
            </Link>
          </div>

          {urgentOrders.length === 0 ? (
            <div className="card text-center py-8">
              <p className="text-gray-500">No urgent or high priority orders at this time</p>
            </div>
          ) : (
            <div className="space-y-4">
              {urgentOrders.map((order) => (
                <Link
                  key={order.id}
                  to={`/work-orders/${order.id}`}
                  className="card hover:shadow-lg transition-shadow block"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`badge ${getPriorityBadgeClass(order.priority)}`}>
                          {order.priority}
                        </span>
                        <span className={`badge ${getStatusBadgeClass(order.status)}`}>
                          {order.status}
                        </span>
                        <span className="text-sm text-gray-500">{order.category}</span>
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-1">{order.property_address}</h3>
                      <p className="text-sm text-gray-600 mb-2">{order.description}</p>
                      <p className="text-xs text-gray-500">
                        Tenant: {order.tenant_name} • Reported {getTimeAgo(order.date_reported)}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
            <Link to="/work-orders" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View all →
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <div className="card text-center py-8">
              <p className="text-gray-500">No recent activity</p>
            </div>
          ) : (
            <div className="card">
              <div className="space-y-4">
                {recentOrders.map((order, index) => (
                  <div key={order.id}>
                    <Link
                      to={`/work-orders/${order.id}`}
                      className="block hover:bg-gray-50 -mx-6 px-6 py-2 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`badge ${getStatusBadgeClass(order.status)}`}>
                              {order.status}
                            </span>
                            <span className="text-sm font-medium text-gray-900">
                              {order.property_address}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">{order.description}</p>
                        </div>
                        <span className="text-xs text-gray-500 ml-4 whitespace-nowrap">
                          {getTimeAgo(order.created_at)}
                        </span>
                      </div>
                    </Link>
                    {index < recentOrders.length - 1 && <div className="border-t border-gray-200 mt-4" />}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
