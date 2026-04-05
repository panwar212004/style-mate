import { NavLink } from 'react-router-dom';

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/home" className={({ isActive }) => isActive ? 'active' : ''}>
        <span className="nav-icon">🏠</span>
        Home
      </NavLink>
      <NavLink to="/bookings" className={({ isActive }) => isActive ? 'active' : ''}>
        <span className="nav-icon">📋</span>
        Bookings
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => isActive ? 'active' : ''}>
        <span className="nav-icon">👤</span>
        Profile
      </NavLink>
    </nav>
  );
}
