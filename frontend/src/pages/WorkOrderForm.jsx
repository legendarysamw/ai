import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { workOrdersAPI } from '../services/api';
import Navbar from '../components/Navbar';
import Loading from '../components/Loading';
import { CATEGORIES, PRIORITIES, STATUSES } from '../utils/helpers';

const WorkOrderForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    property_address: '',
    unit_number: '',
    category: 'General',
    priority: 'Medium',
    status: 'Open',
    description: '',
    tenant_name: '',
    tenant_phone: '',
    tenant_email: '',
    date_reported: new Date().toISOString().slice(0, 16)
  });

  useEffect(() => {
    if (isEditMode) {
      loadWorkOrder();
    }
  }, [id]);

  const loadWorkOrder = async () => {
    try {
      setLoading(true);
      const data = await workOrdersAPI.getById(id);
      const order = data.workOrder;

      setFormData({
        property_address: order.property_address,
        unit_number: order.unit_number || '',
        category: order.category,
        priority: order.priority,
        status: order.status,
        description: order.description,
        tenant_name: order.tenant_name,
        tenant_phone: order.tenant_phone || '',
        tenant_email: order.tenant_email || '',
        date_reported: new Date(order.date_reported).toISOString().slice(0, 16)
      });
    } catch (err) {
      setError(err.message || 'Failed to load work order');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      const dataToSubmit = {
        ...formData,
        date_reported: new Date(formData.date_reported).toISOString()
      };

      if (isEditMode) {
        await workOrdersAPI.update(id, dataToSubmit);
      } else {
        await workOrdersAPI.create(dataToSubmit);
      }

      navigate('/work-orders');
    } catch (err) {
      setError(err.message || 'Failed to save work order');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <Loading message="Loading work order..." />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {isEditMode ? 'Edit Work Order' : 'Create New Work Order'}
          </h1>
          <p className="text-gray-600 mt-2">
            {isEditMode ? 'Update the work order details below' : 'Fill in the details to create a new work order'}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="card">
          <div className="space-y-6">
            {/* Property Information */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Property Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label htmlFor="property_address" className="label">
                    Property Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="property_address"
                    name="property_address"
                    type="text"
                    required
                    className="input"
                    placeholder="123 Main St, City, State"
                    value={formData.property_address}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="unit_number" className="label">
                    Unit Number (Optional)
                  </label>
                  <input
                    id="unit_number"
                    name="unit_number"
                    type="text"
                    className="input"
                    placeholder="Apt 101"
                    value={formData.unit_number}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="date_reported" className="label">
                    Date Reported <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="date_reported"
                    name="date_reported"
                    type="datetime-local"
                    required
                    className="input"
                    value={formData.date_reported}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Issue Details */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Issue Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="category" className="label">
                    Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="category"
                    name="category"
                    required
                    className="input"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="priority" className="label">
                    Priority <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="priority"
                    name="priority"
                    required
                    className="input"
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    {PRIORITIES.map((pri) => (
                      <option key={pri} value={pri}>
                        {pri}
                      </option>
                    ))}
                  </select>
                </div>

                {isEditMode && (
                  <div>
                    <label htmlFor="status" className="label">
                      Status <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="status"
                      name="status"
                      required
                      className="input"
                      value={formData.status}
                      onChange={handleChange}
                    >
                      {STATUSES.map((stat) => (
                        <option key={stat} value={stat}>
                          {stat}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="mt-4">
                <label htmlFor="description" className="label">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  required
                  rows={4}
                  className="input"
                  placeholder="Describe the issue in detail..."
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Tenant Information */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Tenant Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="tenant_name" className="label">
                    Tenant Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="tenant_name"
                    name="tenant_name"
                    type="text"
                    required
                    className="input"
                    placeholder="John Doe"
                    value={formData.tenant_name}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="tenant_phone" className="label">
                    Phone (Optional)
                  </label>
                  <input
                    id="tenant_phone"
                    name="tenant_phone"
                    type="tel"
                    className="input"
                    placeholder="555-0123"
                    value={formData.tenant_phone}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="tenant_email" className="label">
                    Email (Optional)
                  </label>
                  <input
                    id="tenant_email"
                    name="tenant_email"
                    type="email"
                    className="input"
                    placeholder="tenant@email.com"
                    value={formData.tenant_email}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex gap-4 pt-4 border-t border-gray-200">
              <button
                type="submit"
                disabled={saving}
                className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? 'Saving...' : isEditMode ? 'Update Work Order' : 'Create Work Order'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/work-orders')}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default WorkOrderForm;
