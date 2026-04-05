import { useNavigate } from 'react-router-dom';
import { barberProfile } from '../data/mockData';

export default function Profile() {
  const navigate = useNavigate();

  const menuItems = [
    { icon: '🛎️', label: 'Service Management', path: '/services' },
    { icon: '🕐', label: 'Slot Management', path: '/slots' },
    { icon: '📋', label: 'Booking Requests', path: '/requests' },
    { icon: '📄', label: 'My Documents', path: '#' },
    { icon: '🔔', label: 'Notifications', path: '#' },
    { icon: '❓', label: 'Help & Support', path: '#' },
  ];

  return (
    <div className="page fade-in">
      <div className="barber-profile-header">
        <div className="barber-avatar">💈</div>
        <h2>{barberProfile.name}</h2>
        <p>{barberProfile.phone}</p>
        <div className="stats">
          <div>
            <div className="num">{barberProfile.rating}</div>
            <div className="lbl">Rating</div>
          </div>
          <div>
            <div className="num">{barberProfile.experience}yr</div>
            <div className="lbl">Experience</div>
          </div>
          <div>
            <div className="num">{barberProfile.totalJobs}</div>
            <div className="lbl">Jobs</div>
          </div>
        </div>
      </div>

      <div className="profile-menu">
        {menuItems.map((item, i) => (
          <div key={i} className="profile-menu-item" onClick={() => item.path !== '#' && navigate(item.path)}>
            <div className="left">
              <span className="icon">{item.icon}</span>
              <span className="label">{item.label}</span>
            </div>
            <span className="arrow">›</span>
          </div>
        ))}
        <div className="profile-menu-item logout" onClick={() => navigate('/login')}>
          <div className="left">
            <span className="icon">🚪</span>
            <span className="label">Logout</span>
          </div>
          <span className="arrow">›</span>
        </div>
      </div>
    </div>
  );
}
