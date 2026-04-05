import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [phone, setPhone] = useState('');
  const navigate = useNavigate();

  return (
    <div className="auth-page fade-in">
      <h1>Barber <span>Login</span></h1>
      <p className="subtitle">Sign in to manage your bookings & earnings</p>

      <form onSubmit={(e) => { e.preventDefault(); navigate('/otp'); }}>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#666', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>Phone Number</label>
          <input className="input" type="tel" placeholder="+91 Enter your phone number" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <button type="submit" className="btn btn-primary btn-block">Send OTP</button>
      </form>

      {/* Register CTA */}
      <div style={{ textAlign: 'center', marginTop: 32 }}>
        <p style={{ fontSize: 13, color: '#888', marginBottom: 10 }}>New to StyleMate?</p>
        <button
          className="btn btn-outline btn-block"
          onClick={() => navigate('/register')}
          style={{ fontSize: 14 }}
        >
          💈 Register as a Barber
        </button>
        <p style={{ fontSize: 11, color: '#999', marginTop: 10, lineHeight: 1.5 }}>
          Register → Upload documents → Add services → Start earning
        </p>
      </div>
    </div>
  );
}
