const API_BASE = '/api';

const parseResponse = async (response) => {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.error || 'Request failed');
    error.status = response.status;
    throw error;
  }

  return data;
};

const request = (path, options = {}) =>
  fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  }).then(parseResponse);

export const api = {
  getTickets: (params = {}) => {
    const query = new URLSearchParams();
    if (params.keyword) query.set('keyword', params.keyword);
    if (params.status) query.set('status', params.status);
    const queryString = query.toString();
    return request(`/tickets${queryString ? `?${queryString}` : ''}`);
  },

  getTicket: (id) => request(`/tickets/${id}`),

  createTicket: (payload) =>
    request('/tickets', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateTicket: (id, payload) =>
    request(`/tickets/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  addComment: (ticketId, payload) =>
    request(`/tickets/${ticketId}/comments`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getUsers: () => request('/users'),
};
