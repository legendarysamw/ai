import Note from '../models/Note.js';
import WorkOrder from '../models/WorkOrder.js';

export const createNote = async (req, res) => {
  try {
    const { work_order_id, note_text } = req.body;

    // Validation
    if (!work_order_id || !note_text) {
      return res.status(400).json({ error: 'work_order_id and note_text are required' });
    }

    // Check if work order exists and belongs to user
    const workOrder = WorkOrder.findById(work_order_id);
    if (!workOrder) {
      return res.status(404).json({ error: 'Work order not found' });
    }

    if (workOrder.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const note = Note.create({
      work_order_id,
      user_id: req.user.id,
      note_text
    });

    res.status(201).json({ note });
  } catch (error) {
    console.error('Create note error:', error);
    res.status(500).json({ error: 'Error creating note' });
  }
};

export const getNotesByWorkOrder = async (req, res) => {
  try {
    const { work_order_id } = req.params;

    // Check if work order exists and belongs to user
    const workOrder = WorkOrder.findById(work_order_id);
    if (!workOrder) {
      return res.status(404).json({ error: 'Work order not found' });
    }

    if (workOrder.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const notes = Note.findByWorkOrder(work_order_id);
    res.json({ notes });
  } catch (error) {
    console.error('Get notes error:', error);
    res.status(500).json({ error: 'Error fetching notes' });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    const note = Note.findById(id);

    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }

    // Check ownership
    if (note.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    Note.delete(id);
    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    console.error('Delete note error:', error);
    res.status(500).json({ error: 'Error deleting note' });
  }
};
