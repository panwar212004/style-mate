import { useNavigate, useLocation } from 'react-router-dom';

export default function Confirmation() {
  const navigate = useNavigate();
  const location = useLocation();
  const { barber, cart, cartTotal, date, time, serviceType } = location.state || {};

  return (
    <div className="page fade-in" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', minHeight: '100vh', textAlign: 'center', padding: 32
    }}>
      <div style={{
        width: 80, height: 80, borderRadius: '50%',
        background: 'linear-gradient(135deg, #34C759, #30B350)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 36, marginBottom: 20, animation: 'fadeIn 0.5s ease'
      }}>✓</div>

      <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>Booking Confirmed! 🎉</h2>
      <p style={{ color: '#888', fontSize: 14, marginBottom: 24 }}>Your appointment has been booked</p>

      {barber && (
        <div style={{
          background: '#F5F5F5', borderRadius: 16, padding: 20, width: '100%',
          maxWidth: 320, textAlign: 'left', marginBottom: 20
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              background: 'linear-gradient(135deg, #C59D5F, #A8834A)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20
            }}>{barber.avatar}</div>
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700 }}>{barber.name}</h3>
              <p style={{ fontSize: 12, color: '#888' }}>
                {serviceType === 'home' ? '🏠 Home Visit' : '💈 At Shop'}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#888' }}>Date</span>
              <span style={{ fontWeight: 600 }}>{date?.day}, {date?.date}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#888' }}>Time</span>
              <span style={{ fontWeight: 600 }}>{time}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#888' }}>Services</span>
              <span style={{ fontWeight: 600 }}>{cart?.length} items</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 8, borderTop: '1px solid rgba(0,0,0,0.06)' }}>
              <span style={{ fontWeight: 700 }}>Total</span>
              <span style={{ fontWeight: 700, color: '#C59D5F' }}>₹{cartTotal}</span>
            </div>
          </div>
        </div>
      )}

      <button className="btn btn-primary btn-block" style={{ maxWidth: 320 }} onClick={() => navigate('/tracking')}>
        Track Barber 📍
      </button>
      <button className="btn btn-outline btn-block" style={{ maxWidth: 320, marginTop: 10 }} onClick={() => navigate('/home')}>
        Back to Home
      </button>
    </div>
  );
}
