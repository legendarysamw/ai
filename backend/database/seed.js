import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'workflow.db');
const db = new Database(dbPath);

console.log('🌱 Seeding database...');

// Create test user
const email = 'demo@workflow.com';
const password = 'demo123';
const name = 'Demo Property Manager';
const passwordHash = bcrypt.hashSync(password, 10);

const userResult = db.prepare(`
  INSERT INTO users (email, password_hash, name)
  VALUES (?, ?, ?)
`).run(email, passwordHash, name);

const userId = userResult.lastInsertRowid;

console.log(`✅ Created user: ${email} / ${password}`);

// Create sample work orders
const workOrders = [
  {
    property_address: '123 Main St, Springfield',
    unit_number: 'Apt 101',
    category: 'Plumbing',
    priority: 'Urgent',
    status: 'Open',
    description: 'Kitchen sink is leaking heavily. Water pooling on floor.',
    tenant_name: 'John Smith',
    tenant_phone: '555-0101',
    tenant_email: 'john.smith@email.com',
    date_reported: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() // 2 hours ago
  },
  {
    property_address: '456 Oak Ave, Springfield',
    unit_number: 'Apt 205',
    category: 'Electrical',
    priority: 'High',
    status: 'In Progress',
    description: 'Multiple outlets in bedroom not working. Breaker keeps tripping.',
    tenant_name: 'Sarah Johnson',
    tenant_phone: '555-0102',
    tenant_email: 'sarah.j@email.com',
    date_reported: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() // 1 day ago
  },
  {
    property_address: '789 Elm St, Springfield',
    unit_number: null,
    category: 'HVAC',
    priority: 'High',
    status: 'Open',
    description: 'Air conditioning not cooling. Temperature reading 85°F inside.',
    tenant_name: 'Michael Brown',
    tenant_phone: '555-0103',
    tenant_email: 'mbrown@email.com',
    date_reported: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString() // 6 hours ago
  },
  {
    property_address: '123 Main St, Springfield',
    unit_number: 'Apt 304',
    category: 'Appliance',
    priority: 'Medium',
    status: 'Open',
    description: 'Refrigerator making loud grinding noise. Still cooling but concerning.',
    tenant_name: 'Emily Davis',
    tenant_phone: '555-0104',
    tenant_email: 'emily.davis@email.com',
    date_reported: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString() // 2 days ago
  },
  {
    property_address: '456 Oak Ave, Springfield',
    unit_number: 'Apt 102',
    category: 'General',
    priority: 'Low',
    status: 'Completed',
    description: 'Front door lock sticking. Difficult to unlock with key.',
    tenant_name: 'Robert Wilson',
    tenant_phone: '555-0105',
    tenant_email: 'rwilson@email.com',
    date_reported: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
    date_completed: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() // 5 days ago
  },
  {
    property_address: '321 Pine Rd, Springfield',
    unit_number: 'Unit B',
    category: 'Plumbing',
    priority: 'Medium',
    status: 'Open',
    description: 'Bathroom toilet running constantly. Water bill concern.',
    tenant_name: 'Lisa Anderson',
    tenant_phone: '555-0106',
    tenant_email: 'landerson@email.com',
    date_reported: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString() // 1.5 days ago
  },
  {
    property_address: '654 Maple Dr, Springfield',
    unit_number: null,
    category: 'General',
    priority: 'Low',
    status: 'Completed',
    description: 'Backyard fence panel loose and needs repair.',
    tenant_name: 'David Martinez',
    tenant_phone: '555-0107',
    tenant_email: 'dmartinez@email.com',
    date_reported: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days ago
    date_completed: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString() // 10 days ago
  },
  {
    property_address: '789 Elm St, Springfield',
    unit_number: null,
    category: 'Electrical',
    priority: 'Urgent',
    status: 'Open',
    description: 'Burning smell from electrical panel. Possible fire hazard.',
    tenant_name: 'Jennifer Taylor',
    tenant_phone: '555-0108',
    tenant_email: 'jtaylor@email.com',
    date_reported: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString() // 1 hour ago
  }
];

const insertWorkOrder = db.prepare(`
  INSERT INTO work_orders (
    user_id, property_address, unit_number, category, priority, status,
    description, tenant_name, tenant_phone, tenant_email, date_reported, date_completed
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const workOrderIds = [];
for (const wo of workOrders) {
  const result = insertWorkOrder.run(
    userId,
    wo.property_address,
    wo.unit_number,
    wo.category,
    wo.priority,
    wo.status,
    wo.description,
    wo.tenant_name,
    wo.tenant_phone,
    wo.tenant_email,
    wo.date_reported,
    wo.date_completed || null
  );
  workOrderIds.push(result.lastInsertRowid);
}

console.log(`✅ Created ${workOrders.length} work orders`);

// Add some notes to work orders
const notes = [
  {
    work_order_id: workOrderIds[0],
    note_text: 'Contacted emergency plumber. ETA 1 hour.'
  },
  {
    work_order_id: workOrderIds[0],
    note_text: 'Plumber arrived. Replacing corroded pipe fitting.'
  },
  {
    work_order_id: workOrderIds[1],
    note_text: 'Electrician inspected circuit. Found faulty GFCI outlet.'
  },
  {
    work_order_id: workOrderIds[1],
    note_text: 'Replacement parts ordered. Should arrive tomorrow.'
  },
  {
    work_order_id: workOrderIds[4],
    note_text: 'Applied lubricant to lock mechanism. Working smoothly now.'
  }
];

const insertNote = db.prepare(`
  INSERT INTO notes (work_order_id, user_id, note_text)
  VALUES (?, ?, ?)
`);

for (const note of notes) {
  insertNote.run(note.work_order_id, userId, note.note_text);
}

console.log(`✅ Created ${notes.length} notes`);

db.close();

console.log('\n✅ Database seeded successfully!');
console.log('\n📋 Test Credentials:');
console.log('   Email: demo@workflow.com');
console.log('   Password: demo123');
console.log('\n🎯 Stats:');
console.log(`   - 1 User`);
console.log(`   - ${workOrders.length} Work Orders`);
console.log(`   - ${notes.length} Notes`);
