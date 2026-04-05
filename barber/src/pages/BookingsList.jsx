import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { todayBookings, completedBookings } from '../data/mockData';

export default function BookingsList() {
  const [tab, setTab] = useState('upcoming');
  const navigate = useNavigate();

  return (
    <div className="page fade-in">
      <div className="page-header">
        <h2 style={{ flex: 1 }}>My Bookings</h2>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === 'upcoming' ? 'active' : ''}`} onClick={() => setTab('upcoming')}>Upcoming</button>
        <button className={`tab ${tab === 'completed' ? 'active' : ''}`} onClick={() => setTab('completed')}>Completed</button>
      </div>

      <div style={{ padding: '0 20px' }}>
        {tab === 'upcoming' && todayBookings.map((b) => (
          <div key={b.id} className="request-card slide-up">
            <div className="customer-info">
              <div className="avatar">{b.customer[0]}</div>
              <div>
                <h4>{b.customer}</h4>
                <span className="detail">{b.service} • {b.time}</span>
              </div>
            </div>
            {b.status === 'accepted' && (
              <button className="btn btn-sm btn-primary btn-block"
                onClick={() => navigate('/active-job', { state: b })}>Start Job</button>
            )}
          </div>
        ))}

        {tab === 'completed' && completedBookings.map((b) => (
          <div key={b.id} className="request-card slide-up">
            <div className="customer-info">
              <div className="avatar">{b.customer[0]}</div>
              <div>
                <h4>{b.customer}</h4>
                <span className="detail">{b.service} • {b.date}</span>
              </div>
              <div style={{ marginLeft: 'auto', fontWeight: 700, color: '#34C759' }}>+₹{b.amount}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
