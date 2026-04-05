const API_BASE = 'http://localhost:3001/api';

export const api = {
  // ===== BARBER =====
  barber: {
    register: (data) => fetch(`${API_BASE}/barber/register`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(r => r.json()),

    checkStatus: (phone) => fetch(`${API_BASE}/barber/status/${phone}`).then(r => r.json()),

    getProfile: (id) => fetch(`${API_BASE}/barber/profile/${id}`).then(r => r.json()),

    createSlots: (data) => fetch(`${API_BASE}/barber/slots`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(r => r.json()),

    updateSlot: (id, data) => fetch(`${API_BASE}/barber/slots/${id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(r => r.json()),

    getSlots: (barberId, date) => fetch(`${API_BASE}/barber/slots/${barberId}${date ? `?date=${date}` : ''}`).then(r => r.json()),

    getEarnings: (id) => fetch(`${API_BASE}/barber/earnings/${id}`).then(r => r.json()),
  },

  // ===== CLIENT =====
  client: {
    getBarbers: () => fetch(`${API_BASE}/client/barbers`).then(r => r.json()),

    getBarber: (id) => fetch(`${API_BASE}/client/barber/${id}`).then(r => r.json()),

    getSlots: (barberId, date) => fetch(`${API_BASE}/client/slots/${barberId}${date ? `?date=${date}` : ''}`).then(r => r.json()),

    createBooking: (data) => fetch(`${API_BASE}/client/booking`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(r => r.json()),

    sendChat: (data) => fetch(`${API_BASE}/client/chat`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(r => r.json()),

    getChat: (barberId, phone) => fetch(`${API_BASE}/client/chat/${barberId}?sender_phone=${phone}`).then(r => r.json()),
  },

  // ===== ADMIN =====
  admin: {
    getDashboard: () => fetch(`${API_BASE}/admin/dashboard`).then(r => r.json()),

    getRegistrations: (status) => fetch(`${API_BASE}/admin/registrations${status ? `?status=${status}` : ''}`).then(r => r.json()),

    approveBarber: (id) => fetch(`${API_BASE}/admin/barber/${id}/approve`, { method: 'PUT' }).then(r => r.json()),

    rejectBarber: (id, reason) => fetch(`${API_BASE}/admin/barber/${id}/reject`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason })
    }).then(r => r.json()),

    getBookings: () => fetch(`${API_BASE}/admin/bookings`).then(r => r.json()),

    getUsers: () => fetch(`${API_BASE}/admin/users`).then(r => r.json()),

    blockUser: (id, blocked) => fetch(`${API_BASE}/admin/user/${id}/block`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ blocked })
    }).then(r => r.json()),
  }
};
