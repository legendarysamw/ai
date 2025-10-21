import db from '../config/database.js';

class WorkOrder {
  static create(data) {
    const stmt = db.prepare(`
      INSERT INTO work_orders (
        user_id, property_address, unit_number, category, priority, status,
        description, tenant_name, tenant_phone, tenant_email, date_reported
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      data.user_id,
      data.property_address,
      data.unit_number || null,
      data.category,
      data.priority,
      data.status || 'Open',
      data.description,
      data.tenant_name,
      data.tenant_phone || null,
      data.tenant_email || null,
      data.date_reported
    );

    return this.findById(result.lastInsertRowid);
  }

  static findById(id) {
    const stmt = db.prepare('SELECT * FROM work_orders WHERE id = ?');
    return stmt.get(id);
  }

  static findAll({ user_id, status, priority, search, limit = 100, offset = 0 }) {
    let query = 'SELECT * FROM work_orders WHERE user_id = ?';
    const params = [user_id];

    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    if (priority) {
      query += ' AND priority = ?';
      params.push(priority);
    }

    if (search) {
      query += ' AND (property_address LIKE ? OR description LIKE ? OR tenant_name LIKE ?)';
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern, searchPattern);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const stmt = db.prepare(query);
    return stmt.all(...params);
  }

  static update(id, data) {
    const updateFields = [];
    const params = [];

    const allowedFields = [
      'property_address', 'unit_number', 'category', 'priority', 'status',
      'description', 'tenant_name', 'tenant_phone', 'tenant_email',
      'date_reported', 'date_completed'
    ];

    allowedFields.forEach(field => {
      if (data[field] !== undefined) {
        updateFields.push(`${field} = ?`);
        params.push(data[field]);
      }
    });

    if (updateFields.length === 0) {
      return this.findById(id);
    }

    updateFields.push('updated_at = CURRENT_TIMESTAMP');
    params.push(id);

    const query = `UPDATE work_orders SET ${updateFields.join(', ')} WHERE id = ?`;
    const stmt = db.prepare(query);
    stmt.run(...params);

    return this.findById(id);
  }

  static delete(id) {
    const stmt = db.prepare('DELETE FROM work_orders WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }

  static getStats(user_id) {
    const stmt = db.prepare(`
      SELECT
        COUNT(*) as total,
        SUM(CASE WHEN status = 'Open' THEN 1 ELSE 0 END) as open,
        SUM(CASE WHEN status = 'In Progress' THEN 1 ELSE 0 END) as in_progress,
        SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) as completed,
        SUM(CASE WHEN priority = 'Urgent' THEN 1 ELSE 0 END) as urgent,
        SUM(CASE WHEN priority = 'High' THEN 1 ELSE 0 END) as high_priority
      FROM work_orders
      WHERE user_id = ?
    `);

    return stmt.get(user_id);
  }

  static getUrgent(user_id, limit = 10) {
    const stmt = db.prepare(`
      SELECT * FROM work_orders
      WHERE user_id = ? AND status != 'Completed' AND priority IN ('Urgent', 'High')
      ORDER BY
        CASE priority
          WHEN 'Urgent' THEN 1
          WHEN 'High' THEN 2
        END,
        created_at DESC
      LIMIT ?
    `);

    return stmt.all(user_id, limit);
  }

  static getRecent(user_id, limit = 10) {
    const stmt = db.prepare(`
      SELECT * FROM work_orders
      WHERE user_id = ?
      ORDER BY created_at DESC
      LIMIT ?
    `);

    return stmt.all(user_id, limit);
  }
}

export default WorkOrder;
