import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import Login from './pages/Login';
import OTP from './pages/OTP';
import Registration from './pages/Registration';
import PendingApproval from './pages/PendingApproval';
import Dashboard from './pages/Dashboard';
import BookingRequests from './pages/BookingRequests';
import BookingsList from './pages/BookingsList';
import ActiveJob from './pages/ActiveJob';
import SlotManagement from './pages/SlotManagement';
import Earnings from './pages/Earnings';
import Profile from './pages/Profile';
import ServiceManagement from './pages/ServiceManagement';
import './index.css';

function AppContent() {
  const location = useLocation();
  const hideNav = ['/login', '/otp', '/', '/register', '/pending-approval'].includes(location.pathname) || location.pathname.includes('/active-job');

  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/otp" element={<OTP />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/pending-approval" element={<PendingApproval />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/requests" element={<BookingRequests />} />
        <Route path="/bookings" element={<BookingsList />} />
        <Route path="/active-job" element={<ActiveJob />} />
        <Route path="/slots" element={<SlotManagement />} />
        <Route path="/earnings" element={<Earnings />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/services" element={<ServiceManagement />} />
      </Routes>
      {!hideNav && <BottomNav />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
