import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const navItems = [
    { path: '/dashboard', icon: '🏠', label: 'Dashboard' },
    { path: '/users', icon: '👤', label: 'Users' },
    { path: '/barbers', icon: '💈', label: 'Barbers' },
    { path: '/registrations', icon: '📋', label: 'Registrations' },
    { path: '/bookings', icon: '📦', label: 'Bookings' },
    { path: '/payments', icon: '💳', label: 'Payments' },
    { path: '/analytics', icon: '📊', label: 'Analytics' },
    { path: '/settings', icon: '⚙️', label: 'Settings' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>Style<span>Mate</span></h2>
        <p>Admin Panel</p>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink key={item.path} to={item.path} className={({ isActive }) => isActive ? 'active' : ''}>
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="admin-info">
          <div className="admin-avatar">A</div>
          <div>
            <div className="admin-name">Admin</div>
            <div className="admin-role">Super Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
