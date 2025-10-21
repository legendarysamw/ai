import express from 'express';
import {
  createWorkOrder,
  getWorkOrders,
  getWorkOrderById,
  updateWorkOrder,
  deleteWorkOrder,
  getStats,
  getUrgentWorkOrders,
  getRecentWorkOrders
} from '../controllers/workOrderController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// All routes are protected
router.use(authenticateToken);

// Stats and special queries
router.get('/stats', getStats);
router.get('/urgent', getUrgentWorkOrders);
router.get('/recent', getRecentWorkOrders);

// CRUD operations
router.post('/', createWorkOrder);
router.get('/', getWorkOrders);
router.get('/:id', getWorkOrderById);
router.put('/:id', updateWorkOrder);
router.patch('/:id', updateWorkOrder);
router.delete('/:id', deleteWorkOrder);

export default router;
