import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { workOrdersAPI, notesAPI } from '../services/api';
import Navbar from '../components/Navbar';
import Loading from '../components/Loading';
import { getPriorityBadgeClass, getStatusBadgeClass, formatDate, formatDateShort } from '../utils/helpers';

const WorkOrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [workOrder, setWorkOrder] = useState(null);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [noteText, setNoteText] = useState('');
  const [addingNote, setAddingNote] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    loadWorkOrderAndNotes();
  }, [id]);

  const loadWorkOrderAndNotes = async () => {
    try {
      setLoading(true);
      const [orderData, notesData] = await Promise.all([
        workOrdersAPI.getById(id),
        notesAPI.getByWorkOrder(id)
      ]);

      setWorkOrder(orderData.workOrder);
      setNotes(notesData.notes);
    } catch (err) {
      setError(err.message || 'Failed to load work order');
    } finally {
      setLoading(false);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;

    try {
      setAddingNote(true);
      await notesAPI.create({
        work_order_id: id,
        note_text: noteText
      });

      setNoteText('');
      const notesData = await notesAPI.getByWorkOrder(id);
      setNotes(notesData.notes);
    } catch (err) {
      alert(err.message || 'Failed to add note');
    } finally {
      setAddingNote(false);
    }
  };

  const handleDeleteNote = async (noteId) => {
    if (!confirm('Are you sure you want to delete this note?')) return;

    try {
      await notesAPI.delete(noteId);
      const notesData = await notesAPI.getByWorkOrder(id);
      setNotes(notesData.notes);
    } catch (err) {
      alert(err.message || 'Failed to delete note');
    }
  };

  const handleStatusChange = async (newStatus) => {
    try {
      await workOrdersAPI.update(id, { status: newStatus });
      const data = await workOrdersAPI.getById(id);
      setWorkOrder(data.workOrder);
    } catch (err) {
      alert(err.message || 'Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this work order? This action cannot be undone.')) {
      return;
    }

    try {
      setDeleting(true);
      await workOrdersAPI.delete(id);
      navigate('/work-orders');
    } catch (err) {
      alert(err.message || 'Failed to delete work order');
      setDeleting(false);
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

  if (error || !workOrder) {
    return (
      <>
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error || 'Work order not found'}
          </div>
          <Link to="/work-orders" className="btn btn-secondary mt-4 inline-block">
            Back to Work Orders
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Link to="/work-orders" className="text-primary-600 hover:text-primary-700 text-sm font-medium mb-2 inline-block">
              ← Back to Work Orders
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">Work Order #{workOrder.id}</h1>
          </div>
          <div className="flex gap-2">
            <Link to={`/work-orders/${id}/edit`} className="btn btn-secondary">
              Edit
            </Link>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="btn btn-danger disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {deleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Work Order Details */}
            <div className="card">
              <div className="flex items-center gap-2 mb-4">
                <span className={`badge ${getPriorityBadgeClass(workOrder.priority)}`}>
                  {workOrder.priority}
                </span>
                <span className={`badge ${getStatusBadgeClass(workOrder.status)}`}>
                  {workOrder.status}
                </span>
                <span className="text-sm text-gray-600">{workOrder.category}</span>
              </div>

              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {workOrder.property_address}
                {workOrder.unit_number && (
                  <span className="text-gray-500 font-normal"> - {workOrder.unit_number}</span>
                )}
              </h2>

              <div className="space-y-3">
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-1">Description</h3>
                  <p className="text-gray-900">{workOrder.description}</p>
                </div>
              </div>
            </div>

            {/* Quick Status Updates */}
            {workOrder.status !== 'Completed' && (
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="flex flex-wrap gap-2">
                  {workOrder.status === 'Open' && (
                    <button
                      onClick={() => handleStatusChange('In Progress')}
                      className="btn btn-primary"
                    >
                      Mark as In Progress
                    </button>
                  )}
                  {workOrder.status === 'In Progress' && (
                    <>
                      <button
                        onClick={() => handleStatusChange('Open')}
                        className="btn btn-secondary"
                      >
                        Mark as Open
                      </button>
                      <button
                        onClick={() => handleStatusChange('Completed')}
                        className="btn bg-green-600 text-white hover:bg-green-700"
                      >
                        Mark as Completed
                      </button>
                    </>
                  )}
                  {workOrder.status === 'Open' && (
                    <button
                      onClick={() => handleStatusChange('Completed')}
                      className="btn bg-green-600 text-white hover:bg-green-700"
                    >
                      Mark as Completed
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Notes */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Notes & Updates</h3>

              {/* Add Note Form */}
              <form onSubmit={handleAddNote} className="mb-6">
                <textarea
                  className="input mb-2"
                  rows={3}
                  placeholder="Add a note or update..."
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                />
                <button
                  type="submit"
                  disabled={addingNote || !noteText.trim()}
                  className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {addingNote ? 'Adding...' : 'Add Note'}
                </button>
              </form>

              {/* Notes List */}
              {notes.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No notes yet</p>
              ) : (
                <div className="space-y-4">
                  {notes.map((note) => (
                    <div key={note.id} className="border-l-4 border-primary-500 pl-4 py-2">
                      <div className="flex justify-between items-start mb-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-gray-900">{note.user_name}</span>
                          <span className="text-sm text-gray-500">{formatDate(note.created_at)}</span>
                        </div>
                        <button
                          onClick={() => handleDeleteNote(note.id)}
                          className="text-red-600 hover:text-red-700 text-sm"
                        >
                          Delete
                        </button>
                      </div>
                      <p className="text-gray-700">{note.note_text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tenant Information */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Tenant Information</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-700">Name</p>
                  <p className="text-gray-900">{workOrder.tenant_name}</p>
                </div>
                {workOrder.tenant_phone && (
                  <div>
                    <p className="text-sm font-medium text-gray-700">Phone</p>
                    <a href={`tel:${workOrder.tenant_phone}`} className="text-primary-600 hover:text-primary-700">
                      {workOrder.tenant_phone}
                    </a>
                  </div>
                )}
                {workOrder.tenant_email && (
                  <div>
                    <p className="text-sm font-medium text-gray-700">Email</p>
                    <a href={`mailto:${workOrder.tenant_email}`} className="text-primary-600 hover:text-primary-700">
                      {workOrder.tenant_email}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Timeline */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Timeline</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-700">Created</p>
                  <p className="text-gray-900">{formatDateShort(workOrder.created_at)}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Reported</p>
                  <p className="text-gray-900">{formatDateShort(workOrder.date_reported)}</p>
                </div>
                {workOrder.date_completed && (
                  <div>
                    <p className="text-sm font-medium text-gray-700">Completed</p>
                    <p className="text-gray-900">{formatDateShort(workOrder.date_completed)}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium text-gray-700">Last Updated</p>
                  <p className="text-gray-900">{formatDateShort(workOrder.updated_at)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WorkOrderDetail;
