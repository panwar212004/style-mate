import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import Splash from './pages/Splash';
import Login from './pages/Login';
import OTP from './pages/OTP';
import Home from './pages/Home';
import BarberDetail from './pages/BarberDetail';
import SlotBooking from './pages/SlotBooking';
import Checkout from './pages/Checkout';
import Confirmation from './pages/Confirmation';
import Tracking from './pages/Tracking';
import Review from './pages/Review';
import Profile from './pages/Profile';
import Bookings from './pages/Bookings';
import './index.css';

function AppContent() {
  const location = useLocation();
  const hideNav = ['/', '/login', '/otp'].includes(location.pathname) ||
    location.pathname.includes('/barber/') ||
    location.pathname.includes('/slot') ||
    location.pathname.includes('/checkout') ||
    location.pathname.includes('/confirmation');

  return (
    <>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/otp" element={<OTP />} />
        <Route path="/home" element={<Home />} />
        <Route path="/barber/:id" element={<BarberDetail />} />
        <Route path="/slot" element={<SlotBooking />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/review" element={<Review />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/bookings" element={<Bookings />} />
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
