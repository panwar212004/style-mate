import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();

  const menuItems = [
    { icon: '📋', label: 'My Bookings', path: '/bookings' },
    { icon: '📍', label: 'Saved Addresses', path: '#' },
    { icon: '💳', label: 'Payment Methods', path: '#' },
    { icon: '🔔', label: 'Notifications', path: '#' },
    { icon: '❓', label: 'Help & Support', path: '#' },
    { icon: '📄', label: 'Terms & Conditions', path: '#' },
  ];

  return (
    <div className="page fade-in">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar">P</div>
        <h2>Pranav Panwar</h2>
        <p>+91 98765 43210</p>
      </div>

      {/* Menu */}
      <div className="profile-menu">
        {menuItems.map((item, i) => (
          <div
            key={i}
            className="profile-menu-item"
            onClick={() => item.path !== '#' && navigate(item.path)}
          >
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
