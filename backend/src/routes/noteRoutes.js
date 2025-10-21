import express from 'express';
import { createNote, getNotesByWorkOrder, deleteNote } from '../controllers/noteController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// All routes are protected
router.use(authenticateToken);

router.post('/', createNote);
router.get('/work-order/:work_order_id', getNotesByWorkOrder);
router.delete('/:id', deleteNote);

export default router;
