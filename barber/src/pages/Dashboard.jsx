import { useNavigate } from 'react-router-dom';
import { barberProfile, todayBookings } from '../data/mockData';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="page fade-in">
      {/* Header */}
      <div className="dash-header">
        <p className="dash-greeting">Good morning 👋</p>
        <h2 className="dash-name">Hello, <span>{barberProfile.name}</span></h2>
        <div className="dash-earnings">
          <div>
            <div className="label">Today's Earnings</div>
            <div className="amount">₹500</div>
          </div>
          <div style={{ fontSize: 32 }}>💰</div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-cards">
        <div className="stat-card">
          <div className="num">5</div>
          <div className="label">Today</div>
        </div>
        <div className="stat-card">
          <div className="num">3</div>
          <div className="label">Completed</div>
        </div>
        <div className="stat-card">
          <div className="num" style={{ color: '#C59D5F' }}>2</div>
          <div className="label">Pending</div>
        </div>
      </div>

      {/* Today's Bookings */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700 }}>Today's Bookings</h3>
          <span style={{ fontSize: 13, color: '#C59D5F', fontWeight: 600, cursor: 'pointer' }}
            onClick={() => navigate('/bookings')}>View All</span>
        </div>

        {todayBookings.map((b) => (
          <div key={b.id} className="request-card slide-up">
            <div className="customer-info">
              <div className="avatar">{b.customer[0]}</div>
              <div>
                <h4>{b.customer}</h4>
                <span className="detail">{b.service} • {b.time}</span>
              </div>
              <div style={{ marginLeft: 'auto' }}>
                <span style={{
                  padding: '3px 10px', borderRadius: 12, fontSize: 11, fontWeight: 600,
                  background: b.status === 'accepted' ? 'rgba(52,199,89,0.1)' : 'rgba(197,157,95,0.1)',
                  color: b.status === 'accepted' ? '#34C759' : '#C59D5F',
                  textTransform: 'uppercase'
                }}>{b.status}</span>
              </div>
            </div>
            {b.status === 'accepted' && (
              <button className="btn btn-sm btn-primary btn-block"
                onClick={() => navigate('/active-job', { state: b })}>
                Start Job
              </button>
            )}
            {b.status === 'pending' && (
              <div className="actions">
                <button className="btn btn-sm btn-success">Accept</button>
                <button className="btn btn-sm btn-danger">Reject</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
