import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate('/login'), 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash">
      <div className="splash-logo">✂️</div>
      <h1>Style<span>Mate</span></h1>
      <p>Style your look instantly</p>
      <div className="loader"></div>
    </div>
  );
}
