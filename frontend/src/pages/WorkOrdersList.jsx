import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { workOrdersAPI } from '../services/api';
import Navbar from '../components/Navbar';
import Loading from '../components/Loading';
import { getPriorityBadgeClass, getStatusBadgeClass, formatDateShort, STATUSES, PRIORITIES } from '../utils/helpers';

const WorkOrdersList = () => {
  const [workOrders, setWorkOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    search: ''
  });

  useEffect(() => {
    loadWorkOrders();
  }, [filters]);

  const loadWorkOrders = async () => {
    try {
      setLoading(true);
      const data = await workOrdersAPI.getAll(filters);
      setWorkOrders(data.workOrders);
    } catch (err) {
      setError(err.message || 'Failed to load work orders');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const clearFilters = () => {
    setFilters({
      status: '',
      priority: '',
      search: ''
    });
  };

  const hasActiveFilters = filters.status || filters.priority || filters.search;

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

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Work Orders</h1>
            <p className="text-gray-600 mt-2">Manage and track all your work orders</p>
          </div>
          <Link to="/work-orders/new" className="btn btn-primary inline-block text-center">
            + New Work Order
          </Link>
        </div>

        {/* Filters */}
        <div className="card mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label htmlFor="search" className="label">
                Search
              </label>
              <input
                id="search"
                name="search"
                type="text"
                placeholder="Address, description, tenant..."
                className="input"
                value={filters.search}
                onChange={handleFilterChange}
              />
            </div>

            <div>
              <label htmlFor="status" className="label">
                Status
              </label>
              <select
                id="status"
                name="status"
                className="input"
                value={filters.status}
                onChange={handleFilterChange}
              >
                <option value="">All Statuses</option>
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="priority" className="label">
                Priority
              </label>
              <select
                id="priority"
                name="priority"
                className="input"
                value={filters.priority}
                onChange={handleFilterChange}
              >
                <option value="">All Priorities</option>
                {PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              {hasActiveFilters && (
                <button onClick={clearFilters} className="btn btn-secondary w-full">
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Work Orders List */}
        {loading ? (
          <Loading message="Loading work orders..." />
        ) : workOrders.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-gray-500 text-lg mb-4">
              {hasActiveFilters ? 'No work orders found matching your filters' : 'No work orders yet'}
            </p>
            {!hasActiveFilters && (
              <Link to="/work-orders/new" className="btn btn-primary inline-block">
                Create Your First Work Order
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {workOrders.map((order) => (
              <Link
                key={order.id}
                to={`/work-orders/${order.id}`}
                className="card hover:shadow-lg transition-shadow block"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={`badge ${getPriorityBadgeClass(order.priority)}`}>
                        {order.priority}
                      </span>
                      <span className={`badge ${getStatusBadgeClass(order.status)}`}>
                        {order.status}
                      </span>
                      <span className="text-sm text-gray-600">{order.category}</span>
                    </div>

                    <h3 className="font-semibold text-gray-900 mb-1 text-lg">
                      {order.property_address}
                      {order.unit_number && (
                        <span className="text-gray-500 font-normal"> - {order.unit_number}</span>
                      )}
                    </h3>

                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{order.description}</p>

                    <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                      <span>Tenant: {order.tenant_name}</span>
                      <span>Reported: {formatDateShort(order.date_reported)}</span>
                      {order.date_completed && (
                        <span>Completed: {formatDateShort(order.date_completed)}</span>
                      )}
                    </div>
                  </div>

                  <div className="lg:text-right">
                    <span className="text-primary-600 hover:text-primary-700 font-medium">
                      View Details →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {workOrders.length > 0 && (
          <div className="mt-6 text-center text-sm text-gray-600">
            Showing {workOrders.length} work order{workOrders.length !== 1 ? 's' : ''}
          </div>
        )}
      </div>
    </>
  );
};

export default WorkOrdersList;
