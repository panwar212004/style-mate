import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import AdminLogin from './pages/AdminLogin';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Barbers from './pages/Barbers';
import BarberRegistrations from './pages/BarberRegistrations';
import Bookings from './pages/Bookings';
import Payments from './pages/Payments';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import './index.css';

function AppContent() {
  const location = useLocation();
  const isLogin = location.pathname === '/' || location.pathname === '/login';

  if (isLogin) return <AdminLogin />;

  return (
    <>
      <Sidebar />
      <div className="main">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/barbers" element={<Barbers />} />
          <Route path="/registrations" element={<BarberRegistrations />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<AppContent />} />
      </Routes>
    </BrowserRouter>
  );
}
