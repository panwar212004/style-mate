import { useNavigate } from 'react-router-dom';

export default function PendingApproval() {
  const navigate = useNavigate();

  return (
    <div className="page fade-in" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', minHeight: '100vh', textAlign: 'center', padding: 32
    }}>
      {/* Animated Icon */}
      <div style={{
        width: 100, height: 100, borderRadius: '50%',
        background: 'linear-gradient(135deg, #C59D5F, #A8834A)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 44, marginBottom: 24, boxShadow: '0 8px 32px rgba(197,157,95,0.3)',
        animation: 'pulse 2s ease-in-out infinite'
      }}>
        📋
      </div>

      <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Application Received!</h2>

      <p style={{ color: '#888', fontSize: 15, maxWidth: 300, lineHeight: 1.6, marginBottom: 24 }}>
        Your registration has been submitted successfully. Our team will review your documents and profile.
      </p>

      {/* Timeline */}
      <div style={{
        background: '#F5F5F5', borderRadius: 16, padding: 24, width: '100%',
        maxWidth: 320, textAlign: 'left', marginBottom: 24
      }}>
        <h4 style={{ fontSize: 13, fontWeight: 700, color: '#C59D5F', marginBottom: 16, textTransform: 'uppercase', letterSpacing: 0.5 }}>What happens next?</h4>

        {[
          { icon: '✅', text: 'Registration submitted', done: true },
          { icon: '🔍', text: 'Documents under review', done: false, active: true },
          { icon: '📞', text: 'Verification call (if needed)', done: false },
          { icon: '🎉', text: 'Account activated!', done: false },
        ].map((step, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: i < 3 ? 16 : 0 }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: step.done ? '#34C759' : step.active ? '#C59D5F' : '#E8E8E8',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16, flexShrink: 0
            }}>
              {step.icon}
            </div>
            <div>
              <span style={{
                fontSize: 14, fontWeight: step.done || step.active ? 600 : 400,
                color: step.done ? '#34C759' : step.active ? '#1A1A1A' : '#999'
              }}>
                {step.text}
              </span>
              {step.active && (
                <p style={{ fontSize: 11, color: '#C59D5F', marginTop: 2 }}>In progress...</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Notice */}
      <div style={{
        background: 'rgba(197,157,95,0.08)', border: '1px solid rgba(197,157,95,0.2)',
        borderRadius: 12, padding: 16, width: '100%', maxWidth: 320, marginBottom: 24
      }}>
        <p style={{ fontSize: 14, fontWeight: 700, color: '#1A1A1A', marginBottom: 4 }}>⏰ Expected time: 7 days</p>
        <p style={{ fontSize: 12, color: '#888', lineHeight: 1.5 }}>
          We'll notify you via SMS once your account is approved. You'll then be able to access your dashboard and start accepting bookings.
        </p>
      </div>

      <button className="btn btn-outline" style={{ maxWidth: 320, width: '100%' }} onClick={() => navigate('/login')}>
        Back to Login
      </button>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
}
