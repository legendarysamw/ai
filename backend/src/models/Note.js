import db from '../config/database.js';

class Note {
  static create({ work_order_id, user_id, note_text }) {
    const stmt = db.prepare(`
      INSERT INTO notes (work_order_id, user_id, note_text)
      VALUES (?, ?, ?)
    `);

    const result = stmt.run(work_order_id, user_id, note_text);
    return this.findById(result.lastInsertRowid);
  }

  static findById(id) {
    const stmt = db.prepare('SELECT * FROM notes WHERE id = ?');
    return stmt.get(id);
  }

  static findByWorkOrder(work_order_id) {
    const stmt = db.prepare(`
      SELECT n.*, u.name as user_name
      FROM notes n
      JOIN users u ON n.user_id = u.id
      WHERE n.work_order_id = ?
      ORDER BY n.created_at DESC
    `);

    return stmt.all(work_order_id);
  }

  static delete(id) {
    const stmt = db.prepare('DELETE FROM notes WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }
}

export default Note;
