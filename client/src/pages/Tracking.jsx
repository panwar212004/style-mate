import { useNavigate } from 'react-router-dom';

export default function Tracking() {
  const navigate = useNavigate();

  const steps = [
    { label: 'Booking Confirmed', desc: 'Your booking has been confirmed', status: 'done', icon: '✓' },
    { label: 'Barber Assigned', desc: 'Rahul Sharma accepted your booking', status: 'done', icon: '✓' },
    { label: 'On the Way', desc: 'Your barber is heading to your location', status: 'current', icon: '→' },
    { label: 'Service Completed', desc: 'Waiting to start', status: 'pending', icon: '○' },
  ];

  return (
    <div className="page fade-in">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>←</button>
        <h2>Track Booking</h2>
      </div>

      {/* Barber info */}
      <div style={{
        margin: '8px 20px 24px',
        padding: 16,
        background: '#F5F5F5',
        borderRadius: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 14
      }}>
        <div style={{
          width: 50,
          height: 50,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #C59D5F, #A8834A)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 24
        }}>
          💈
        </div>
        <div>
          <h4 style={{ fontSize: 15, fontWeight: 700 }}>Rahul Sharma</h4>
          <p style={{ fontSize: 12, color: '#888' }}>Arriving in ~15 min</p>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <button style={{
            width: 40, height: 40, borderRadius: '50%',
            border: '2px solid #E8E8E8', background: 'white',
            fontSize: 18, cursor: 'pointer'
          }}>📞</button>
          <button style={{
            width: 40, height: 40, borderRadius: '50%',
            border: '2px solid #E8E8E8', background: 'white',
            fontSize: 18, cursor: 'pointer'
          }}>💬</button>
        </div>
      </div>

      {/* Map placeholder */}
      <div style={{
        margin: '0 20px 24px',
        height: 180,
        borderRadius: 12,
        background: 'linear-gradient(135deg, #E8E8E8, #D5D5D5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#999',
        fontSize: 14,
        fontWeight: 500
      }}>
        🗺️ Live Map (Connect Google Maps)
      </div>

      {/* Timeline */}
      <div style={{ padding: '0 20px 24px' }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#666', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 16 }}>
          Status
        </h3>
        <div className="tracking-timeline">
          {steps.map((step, i) => (
            <div key={i} className={`timeline-item ${step.status}`}>
              <div className="timeline-dot">{step.icon}</div>
              <div className="timeline-content">
                <h4>{step.label}</h4>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '0 20px 32px' }}>
        <button className="btn btn-outline btn-block" onClick={() => navigate('/review')}>
          Cancel Booking
        </button>
      </div>
    </div>
  );
}
