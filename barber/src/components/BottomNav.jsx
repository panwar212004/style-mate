import { NavLink } from 'react-router-dom';

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>
        <span className="nav-icon">🏠</span>
        Dashboard
      </NavLink>
      <NavLink to="/bookings" className={({ isActive }) => isActive ? 'active' : ''}>
        <span className="nav-icon">📋</span>
        Bookings
      </NavLink>
      <NavLink to="/earnings" className={({ isActive }) => isActive ? 'active' : ''}>
        <span className="nav-icon">💰</span>
        Earnings
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => isActive ? 'active' : ''}>
        <span className="nav-icon">👤</span>
        Profile
      </NavLink>
    </nav>
  );
}
