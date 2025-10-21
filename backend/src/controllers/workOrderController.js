import WorkOrder from '../models/WorkOrder.js';

export const createWorkOrder = async (req, res) => {
  try {
    const workOrderData = {
      ...req.body,
      user_id: req.user.id
    };

    // Validation
    const requiredFields = ['property_address', 'category', 'priority', 'description', 'tenant_name', 'date_reported'];
    for (const field of requiredFields) {
      if (!workOrderData[field]) {
        return res.status(400).json({ error: `${field} is required` });
      }
    }

    const validCategories = ['Plumbing', 'Electrical', 'HVAC', 'Appliance', 'General'];
    if (!validCategories.includes(workOrderData.category)) {
      return res.status(400).json({ error: 'Invalid category' });
    }

    const validPriorities = ['Low', 'Medium', 'High', 'Urgent'];
    if (!validPriorities.includes(workOrderData.priority)) {
      return res.status(400).json({ error: 'Invalid priority' });
    }

    const workOrder = WorkOrder.create(workOrderData);
    res.status(201).json({ workOrder });
  } catch (error) {
    console.error('Create work order error:', error);
    res.status(500).json({ error: 'Error creating work order' });
  }
};

export const getWorkOrders = async (req, res) => {
  try {
    const { status, priority, search, limit, offset } = req.query;

    const workOrders = WorkOrder.findAll({
      user_id: req.user.id,
      status,
      priority,
      search,
      limit: limit ? parseInt(limit) : 100,
      offset: offset ? parseInt(offset) : 0
    });

    res.json({ workOrders });
  } catch (error) {
    console.error('Get work orders error:', error);
    res.status(500).json({ error: 'Error fetching work orders' });
  }
};

export const getWorkOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const workOrder = WorkOrder.findById(id);

    if (!workOrder) {
      return res.status(404).json({ error: 'Work order not found' });
    }

    // Check ownership
    if (workOrder.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json({ workOrder });
  } catch (error) {
    console.error('Get work order error:', error);
    res.status(500).json({ error: 'Error fetching work order' });
  }
};

export const updateWorkOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const workOrder = WorkOrder.findById(id);

    if (!workOrder) {
      return res.status(404).json({ error: 'Work order not found' });
    }

    // Check ownership
    if (workOrder.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // If status is being changed to Completed, set date_completed
    if (req.body.status === 'Completed' && workOrder.status !== 'Completed') {
      req.body.date_completed = new Date().toISOString();
    }

    const updatedWorkOrder = WorkOrder.update(id, req.body);
    res.json({ workOrder: updatedWorkOrder });
  } catch (error) {
    console.error('Update work order error:', error);
    res.status(500).json({ error: 'Error updating work order' });
  }
};

export const deleteWorkOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const workOrder = WorkOrder.findById(id);

    if (!workOrder) {
      return res.status(404).json({ error: 'Work order not found' });
    }

    // Check ownership
    if (workOrder.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    WorkOrder.delete(id);
    res.json({ message: 'Work order deleted successfully' });
  } catch (error) {
    console.error('Delete work order error:', error);
    res.status(500).json({ error: 'Error deleting work order' });
  }
};

export const getStats = async (req, res) => {
  try {
    const stats = WorkOrder.getStats(req.user.id);
    res.json({ stats });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Error fetching statistics' });
  }
};

export const getUrgentWorkOrders = async (req, res) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit) : 10;
    const workOrders = WorkOrder.getUrgent(req.user.id, limit);
    res.json({ workOrders });
  } catch (error) {
    console.error('Get urgent work orders error:', error);
    res.status(500).json({ error: 'Error fetching urgent work orders' });
  }
};

export const getRecentWorkOrders = async (req, res) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit) : 10;
    const workOrders = WorkOrder.getRecent(req.user.id, limit);
    res.json({ workOrders });
  } catch (error) {
    console.error('Get recent work orders error:', error);
    res.status(500).json({ error: 'Error fetching recent work orders' });
  }
};
