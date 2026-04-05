// Mock data for Barber App

export const barberProfile = {
  name: 'Rahul Sharma',
  phone: '+91 98765 43210',
  experience: 5,
  rating: 4.8,
  totalJobs: 324,
  totalEarnings: 48500,
};

export const todayBookings = [
  { id: 'tb1', customer: 'Aman K.', service: 'Haircut + Beard', time: '2:00 PM', status: 'accepted', phone: '+91 87654 32109', address: '42, Block C, CP, Delhi' },
  { id: 'tb2', customer: 'Ravi M.', service: 'Haircut', time: '3:30 PM', status: 'accepted', phone: '+91 76543 21098', address: '15, Sector 18, Noida' },
  { id: 'tb3', customer: 'Vikesh P.', service: 'Facial + Hair Spa', time: '5:00 PM', status: 'pending', phone: '+91 65432 10987', address: '8, MG Road, Gurgaon' },
];

export const pendingRequests = [
  { id: 'pr1', customer: 'Soham D.', service: 'Haircut + Beard', time: '4:00 PM', date: 'Today', initial: 'S' },
  { id: 'pr2', customer: 'Nikhil R.', service: 'Premium Haircut', time: '6:00 PM', date: 'Tomorrow', initial: 'N' },
];

export const completedBookings = [
  { id: 'cb1', customer: 'Aman K.', service: 'Haircut', time: '10:00 AM', date: '28 Mar', amount: 200 },
  { id: 'cb2', customer: 'Ravi M.', service: 'Beard Trim', time: '11:30 AM', date: '28 Mar', amount: 100 },
  { id: 'cb3', customer: 'Priya S.', service: 'Facial', time: '2:00 PM', date: '27 Mar', amount: 300 },
];

export const barberServices = [
  { id: 'bs1', name: 'Haircut', price: 200, duration: 30 },
  { id: 'bs2', name: 'Beard Trim', price: 100, duration: 20 },
  { id: 'bs3', name: 'Hair Color', price: 500, duration: 60 },
  { id: 'bs4', name: 'Facial', price: 300, duration: 40 },
  { id: 'bs5', name: 'Head Massage', price: 150, duration: 20 },
];

export const earningsList = [
  { id: 'e1', service: 'Haircut', customer: 'Aman K.', date: 'Today', amount: 160 },
  { id: 'e2', service: 'Beard Trim', customer: 'Ravi M.', date: 'Today', amount: 80 },
  { id: 'e3', service: 'Facial', customer: 'Priya S.', date: 'Yesterday', amount: 240 },
  { id: 'e4', service: 'Haircut', customer: 'Nikhil R.', date: 'Yesterday', amount: 160 },
  { id: 'e5', service: 'Hair Spa', customer: 'Mohit K.', date: '27 Mar', amount: 480 },
];

export const slotTimes = [
  { time: '9:00 AM', available: true },
  { time: '9:30 AM', available: true },
  { time: '10:00 AM', available: false },
  { time: '10:30 AM', available: true },
  { time: '11:00 AM', available: true },
  { time: '11:30 AM', available: false },
  { time: '12:00 PM', available: true },
  { time: '12:30 PM', available: false },
  { time: '1:00 PM', available: true },
  { time: '2:00 PM', available: true },
  { time: '2:30 PM', available: true },
  { time: '3:00 PM', available: false },
  { time: '3:30 PM', available: true },
  { time: '4:00 PM', available: true },
];

export const generateDates = () => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push({ id: i, day: days[d.getDay()], date: d.getDate() });
  }
  return dates;
};
