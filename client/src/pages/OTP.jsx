import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function OTP() {
  const [otp, setOtp] = useState(['', '', '', '']);
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  const handleChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="auth-page fade-in">
      <h1>Enter <span>OTP</span></h1>
      <p className="subtitle">We've sent a verification code to your phone</p>

      <form onSubmit={handleVerify}>
        <div className="otp-container">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (inputRefs.current[i] = el)}
              className="otp-input"
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
            />
          ))}
        </div>
        <button type="submit" className="btn btn-primary btn-block">
          Verify
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: 24, fontSize: 13, color: '#888' }}>
        Didn't receive OTP? <span style={{ color: '#C59D5F', fontWeight: 600, cursor: 'pointer' }}>Resend</span>
      </p>
    </div>
  );
}
