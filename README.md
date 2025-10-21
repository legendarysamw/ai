# WorkFlow - Property Management Work Order Tracker

A simple, full-stack web application for property managers to track and manage maintenance work orders. Built for small property management companies (5-20 properties) who currently use spreadsheets or paper.

## Tech Stack

**Backend:**
- Node.js with Express
- SQLite database
- JWT authentication
- RESTful API

**Frontend:**
- React with Vite
- React Router for navigation
- Tailwind CSS for styling
- Responsive design (mobile-friendly)

## Features

### User Authentication
- Email and password registration/login
- JWT token-based authentication
- Secure password hashing with bcrypt

### Work Order Management
- Create, read, update, and delete work orders
- Track work order details:
  - Property address and unit number
  - Issue category (Plumbing, Electrical, HVAC, Appliance, General)
  - Priority level (Low, Medium, High, Urgent)
  - Status (Open, In Progress, Completed)
  - Description
  - Tenant contact information
  - Dates (reported, completed)
- Filter by status and priority
- Search by address, description, or tenant name
- Quick status updates

### Dashboard
- Statistics overview (total, open, in progress, completed)
- Urgent/high priority work orders
- Recent activity feed

### Notes & Updates
- Add notes to work orders
- Track updates and communication
- Delete notes

## Prerequisites

- Node.js (v18 or higher)
- npm (comes with Node.js)

## Installation & Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd workflow-tracker
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Initialize the database
node database/init.js

# Seed with sample data (optional but recommended for testing)
node database/seed.js

# Start the backend server
npm run dev
```

The backend server will run on `http://localhost:3000`

### 3. Frontend Setup

Open a new terminal window:

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:5173`

### 4. Access the Application

Open your browser and navigate to `http://localhost:5173`

## Demo Credentials

If you seeded the database with sample data, you can use these credentials:

```
Email: demo@workflow.com
Password: demo123
```

## API Documentation

### Authentication Endpoints

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/me` - Get current user (requires auth)

### Work Orders Endpoints

All work order endpoints require authentication (Bearer token).

- `GET /api/work-orders` - Get all work orders (supports filtering)
  - Query params: `status`, `priority`, `search`, `limit`, `offset`
- `GET /api/work-orders/:id` - Get a specific work order
- `POST /api/work-orders` - Create a new work order
- `PUT /api/work-orders/:id` - Update a work order
- `DELETE /api/work-orders/:id` - Delete a work order
- `GET /api/work-orders/stats` - Get statistics
- `GET /api/work-orders/urgent` - Get urgent/high priority orders
- `GET /api/work-orders/recent` - Get recent work orders

### Notes Endpoints

All notes endpoints require authentication.

- `GET /api/notes/work-order/:work_order_id` - Get notes for a work order
- `POST /api/notes` - Create a new note
- `DELETE /api/notes/:id` - Delete a note

## Project Structure

```
workflow-tracker/
├── backend/
│   ├── database/
│   │   ├── init.js          # Database initialization
│   │   ├── seed.js          # Seed data script
│   │   └── workflow.db      # SQLite database (generated)
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js  # Database connection
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── workOrderController.js
│   │   │   └── noteController.js
│   │   ├── middleware/
│   │   │   └── auth.js      # JWT authentication middleware
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── WorkOrder.js
│   │   │   └── Note.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── workOrderRoutes.js
│   │   │   └── noteRoutes.js
│   │   └── server.js        # Express server setup
│   ├── .env                 # Environment variables
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Loading.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── WorkOrdersList.jsx
│   │   │   ├── WorkOrderForm.jsx
│   │   │   └── WorkOrderDetail.jsx
│   │   ├── services/
│   │   │   └── api.js       # API service layer
│   │   ├── utils/
│   │   │   ├── auth.js      # Auth utilities
│   │   │   └── helpers.js   # Helper functions
│   │   ├── App.jsx          # Main app component with routing
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Tailwind CSS
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
└── README.md
```

## Database Schema

### Users Table
- `id` - Primary key
- `email` - Unique email address
- `password_hash` - Hashed password
- `name` - User's full name
- `created_at` - Timestamp

### Work Orders Table
- `id` - Primary key
- `user_id` - Foreign key to users
- `property_address` - Property address
- `unit_number` - Unit/apartment number (optional)
- `category` - Issue category
- `priority` - Priority level
- `status` - Current status
- `description` - Issue description
- `tenant_name` - Tenant's name
- `tenant_phone` - Tenant's phone (optional)
- `tenant_email` - Tenant's email (optional)
- `date_reported` - When issue was reported
- `date_completed` - When issue was completed (optional)
- `created_at` - Timestamp
- `updated_at` - Timestamp

### Notes Table
- `id` - Primary key
- `work_order_id` - Foreign key to work_orders
- `user_id` - Foreign key to users
- `note_text` - Note content
- `created_at` - Timestamp

## Environment Variables

Backend `.env` file:

```env
PORT=3000
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=7d
NODE_ENV=development
DATABASE_PATH=./database/workflow.db
```

## Development

### Backend Development

```bash
cd backend
npm run dev
```

The server will automatically restart when you make changes (using Node's `--watch` flag).

### Frontend Development

```bash
cd frontend
npm run dev
```

Vite provides hot module replacement (HMR) for instant updates.

## Production Build

### Backend

```bash
cd backend
npm start
```

### Frontend

```bash
cd frontend
npm run build
npm run preview
```

The build output will be in the `frontend/dist` directory.

## Testing the Application

1. Start both backend and frontend servers
2. Open `http://localhost:5173`
3. Register a new account or use demo credentials
4. Create a new work order
5. Test filtering and searching
6. Update work order status
7. Add notes to work orders
8. Test mobile responsiveness by resizing your browser

## Mobile Responsiveness

The application is fully responsive and works on:
- Desktop browsers
- Tablets
- Mobile phones

The navigation automatically adapts to mobile screens with a hamburger menu.

## Security Features

- Passwords are hashed using bcrypt
- JWT tokens for authentication
- Protected API routes
- Input validation
- SQL injection prevention (using prepared statements)
- CORS enabled for frontend access

## Known Limitations (MVP)

This is an MVP focused on core functionality. Not included:
- Email notifications
- File/photo uploads
- Multi-tenant architecture
- Vendor/contractor management
- Calendar view
- Reports/analytics
- Payment tracking
- Mobile native app

## Troubleshooting

### Backend won't start
- Check if port 3000 is available
- Ensure database is initialized: `node database/init.js`
- Check `.env` file exists with correct values

### Frontend won't start
- Check if port 5173 is available
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

### Can't login
- Ensure backend server is running
- Check browser console for errors
- Try clearing localStorage: `localStorage.clear()`

### Database errors
- Delete `workflow.db` and run init script again
- Check file permissions on database directory

## Contributing

This is an MVP project. Future enhancements could include:
- Email notifications
- Photo upload for work orders
- Calendar view
- Reports and analytics
- Vendor management
- Mobile app

## License

MIT

## Support

For issues or questions, please open an issue in the repository.
