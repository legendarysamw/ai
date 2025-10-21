const API_BASE_URL = 'http://localhost:3000/api';

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` })
  };
};

// Helper function to handle API responses
const handleResponse = async (response) => {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'An error occurred');
  }

  return data;
};

// Auth API
export const authAPI = {
  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return handleResponse(response);
  },

  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return handleResponse(response);
  },

  getCurrentUser: async () => {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// Work Orders API
export const workOrdersAPI = {
  getAll: async (filters = {}) => {
    const params = new URLSearchParams();

    if (filters.status) params.append('status', filters.status);
    if (filters.priority) params.append('priority', filters.priority);
    if (filters.search) params.append('search', filters.search);

    const queryString = params.toString();
    const url = `${API_BASE_URL}/work-orders${queryString ? `?${queryString}` : ''}`;

    const response = await fetch(url, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/work-orders/${id}`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  create: async (workOrderData) => {
    const response = await fetch(`${API_BASE_URL}/work-orders`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(workOrderData)
    });
    return handleResponse(response);
  },

  update: async (id, workOrderData) => {
    const response = await fetch(`${API_BASE_URL}/work-orders/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(workOrderData)
    });
    return handleResponse(response);
  },

  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/work-orders/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  getStats: async () => {
    const response = await fetch(`${API_BASE_URL}/work-orders/stats`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  getUrgent: async (limit = 10) => {
    const response = await fetch(`${API_BASE_URL}/work-orders/urgent?limit=${limit}`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  getRecent: async (limit = 10) => {
    const response = await fetch(`${API_BASE_URL}/work-orders/recent?limit=${limit}`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// Notes API
export const notesAPI = {
  getByWorkOrder: async (workOrderId) => {
    const response = await fetch(`${API_BASE_URL}/notes/work-order/${workOrderId}`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  create: async (noteData) => {
    const response = await fetch(`${API_BASE_URL}/notes`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(noteData)
    });
    return handleResponse(response);
  },

  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/notes/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};
