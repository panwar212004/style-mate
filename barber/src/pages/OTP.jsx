import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function OTP() {
  const [otp, setOtp] = useState(['', '', '', '']);
  const refs = useRef([]);
  const navigate = useNavigate();

  const handleChange = (i, v) => {
    if (v.length > 1) return;
    const n = [...otp]; n[i] = v; setOtp(n);
    if (v && i < 3) refs.current[i + 1]?.focus();
  };

  return (
    <div className="auth-page fade-in">
      <h1>Enter <span>OTP</span></h1>
      <p className="subtitle">Verification code sent to your phone</p>
      <form onSubmit={(e) => { e.preventDefault(); navigate('/dashboard'); }}>
        <div className="otp-container">
          {otp.map((d, i) => (
            <input key={i} ref={el => refs.current[i] = el} className="otp-input"
              type="text" inputMode="numeric" maxLength={1} value={d}
              onChange={e => handleChange(i, e.target.value)}
              onKeyDown={e => { if (e.key === 'Backspace' && !d && i > 0) refs.current[i-1]?.focus(); }} />
          ))}
        </div>
        <button type="submit" className="btn btn-primary btn-block">Verify</button>
      </form>
    </div>
  );
}
