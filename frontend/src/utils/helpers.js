// Format date to readable string
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';

  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};

// Format date to short format
export const formatDateShort = (dateString) => {
  if (!dateString) return 'N/A';

  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(date);
};

// Get time ago string
export const getTimeAgo = (dateString) => {
  if (!dateString) return 'N/A';

  const date = new Date(dateString);
  const now = new Date();
  const diffInMs = now - date;
  const diffInMinutes = Math.floor(diffInMs / 60000);
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);

  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  if (diffInHours < 24) return `${diffInHours}h ago`;
  if (diffInDays === 1) return 'Yesterday';
  if (diffInDays < 7) return `${diffInDays}d ago`;

  return formatDateShort(dateString);
};

// Get priority badge class
export const getPriorityBadgeClass = (priority) => {
  const classes = {
    'Urgent': 'badge-urgent',
    'High': 'badge-high',
    'Medium': 'badge-medium',
    'Low': 'badge-low'
  };
  return classes[priority] || 'badge-medium';
};

// Get status badge class
export const getStatusBadgeClass = (status) => {
  const classes = {
    'Open': 'badge-open',
    'In Progress': 'badge-in-progress',
    'Completed': 'badge-completed'
  };
  return classes[status] || 'badge-open';
};

// Categories
export const CATEGORIES = ['Plumbing', 'Electrical', 'HVAC', 'Appliance', 'General'];

// Priorities
export const PRIORITIES = ['Low', 'Medium', 'High', 'Urgent'];

// Statuses
export const STATUSES = ['Open', 'In Progress', 'Completed'];
