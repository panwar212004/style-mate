import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { pendingRequests } from '../data/mockData';

export default function BookingRequests() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState(pendingRequests);

  const handleAction = (id, action) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="page fade-in">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>←</button>
        <h2>Booking Requests</h2>
      </div>

      <div style={{ padding: '0 20px' }}>
        {requests.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 60, color: '#888' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📭</div>
            <h3 style={{ fontSize: 16 }}>No pending requests</h3>
            <p style={{ fontSize: 13 }}>New booking requests will appear here</p>
          </div>
        ) : (
          requests.map((req) => (
            <div key={req.id} className="request-card slide-up">
              <div className="customer-info">
                <div className="avatar">{req.initial}</div>
                <div>
                  <h4>{req.customer}</h4>
                  <span className="detail">{req.service}</span>
                  <br />
                  <span className="detail">🕐 {req.time} • {req.date}</span>
                </div>
              </div>
              <div className="actions">
                <button className="btn btn-sm btn-success" onClick={() => handleAction(req.id, 'accept')}>✓ Accept</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleAction(req.id, 'reject')}>✕ Reject</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
