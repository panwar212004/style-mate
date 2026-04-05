import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function ActiveJob() {
  const navigate = useNavigate();
  const location = useLocation();
  const job = location.state || { customer: 'Aman K.', service: 'Haircut + Beard', time: '2:00 PM', phone: '+91 87654 32109', address: '42, Block C, CP, Delhi' };
  const [completed, setCompleted] = useState(false);

  if (completed) {
    return (
      <div className="page fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', textAlign: 'center', padding: 40 }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #34C759, #30B350)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, marginBottom: 20 }}>✓</div>
        <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Job Completed! ✅</h2>
        <p style={{ color: '#888', fontSize: 14, marginBottom: 24 }}>Payment will be settled shortly</p>
        <button className="btn btn-primary btn-block" onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
      </div>
    );
  }

  return (
    <div className="page fade-in">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>←</button>
        <h2>Active Job</h2>
      </div>

      <div style={{ padding: '0 20px' }}>
        {/* Customer Info */}
        <div style={{ background: '#F5F5F5', borderRadius: 12, padding: 20, marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg, #C59D5F, #A8834A)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, color: 'white', fontWeight: 700 }}>
              {job.customer[0]}
            </div>
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 700 }}>{job.customer}</h3>
              <p style={{ fontSize: 13, color: '#888' }}>{job.phone}</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
              <span style={{ color: '#888' }}>Service</span>
              <span style={{ fontWeight: 600 }}>{job.service}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
              <span style={{ color: '#888' }}>Time</span>
              <span style={{ fontWeight: 600 }}>{job.time}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
              <span style={{ color: '#888' }}>Address</span>
              <span style={{ fontWeight: 600, textAlign: 'right', maxWidth: 200 }}>{job.address}</span>
            </div>
          </div>
        </div>

        {/* Map */}
        <div style={{ height: 160, borderRadius: 12, background: 'linear-gradient(135deg, #E8E8E8, #D5D5D5)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, color: '#999', fontSize: 14 }}>
          🗺️ Open in Google Maps
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
          <button className="btn btn-outline" style={{ flex: 1, fontSize: 13 }}>📞 Call</button>
          <button className="btn btn-outline" style={{ flex: 1, fontSize: 13 }}>💬 Message</button>
        </div>

        <button className="btn btn-success btn-block" onClick={() => setCompleted(true)}>
          ✓ Mark as Completed
        </button>
      </div>
    </div>
  );
}
