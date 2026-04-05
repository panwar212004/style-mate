import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockBookings } from '../data/mockData';

export default function Bookings() {
  const [tab, setTab] = useState('upcoming');
  const navigate = useNavigate();

  const filtered = mockBookings.filter((b) => b.status === tab || (tab === 'upcoming' && b.status === 'upcoming'));

  return (
    <div className="page fade-in">
      <div className="page-header">
        <h2 style={{ flex: 1 }}>My Bookings</h2>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={`tab ${tab === 'upcoming' ? 'active' : ''}`}
          onClick={() => setTab('upcoming')}
        >
          Upcoming
        </button>
        <button
          className={`tab ${tab === 'completed' ? 'active' : ''}`}
          onClick={() => setTab('completed')}
        >
          Completed
        </button>
      </div>

      {/* Booking List */}
      <div className="booking-list">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="icon">{tab === 'upcoming' ? '📅' : '✅'}</div>
            <h3>No {tab} bookings</h3>
            <p>{tab === 'upcoming' ? 'Book a service to get started' : 'Complete a booking to see history'}</p>
          </div>
        ) : (
          filtered.map((booking) => (
            <div key={booking.id} className="booking-card slide-up">
              <div className="booking-card-top">
                <h4>{booking.barberName}</h4>
                <span className={`status-badge ${booking.status}`}>
                  {booking.status}
                </span>
              </div>
              <div className="info">
                <div>🛎️ {booking.services.join(', ')}</div>
                <div>📅 {booking.date}</div>
                <div style={{ fontWeight: 700, color: '#C59D5F', marginTop: 4 }}>₹{booking.amount}</div>
              </div>
              {booking.status === 'upcoming' && (
                <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
                  <button
                    className="btn btn-sm btn-primary"
                    style={{ flex: 1 }}
                    onClick={() => navigate('/tracking')}
                  >
                    Track
                  </button>
                  <button className="btn btn-sm btn-outline" style={{ flex: 1 }}>Cancel</button>
                </div>
              )}
              {booking.status === 'completed' && (
                <div style={{ marginTop: 12 }}>
                  <button
                    className="btn btn-sm btn-outline"
                    style={{ width: '100%' }}
                    onClick={() => navigate('/review')}
                  >
                    Leave Review
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
