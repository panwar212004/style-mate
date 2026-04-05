// Admin Panel Mock Data

export const dashboardStats = [
  { icon: '👤', label: 'Total Users', value: '2,847', change: '+12%', dir: 'up' },
  { icon: '💈', label: 'Total Barbers', value: '156', change: '+8%', dir: 'up' },
  { icon: '📦', label: 'Total Bookings', value: '1,234', change: '+23%', dir: 'up' },
  { icon: '💰', label: 'Revenue', value: '₹4.8L', change: '+18%', dir: 'up' },
];

export const recentBookings = [
  { id: '#SM001', user: 'Aman K.', barber: 'Rahul S.', service: 'Haircut', time: '2:00 PM', status: 'confirmed' },
  { id: '#SM002', user: 'Ravi M.', barber: 'Amit V.', service: 'Beard Trim', time: '3:30 PM', status: 'pending' },
  { id: '#SM003', user: 'Priya S.', barber: 'Vikram S.', service: 'Facial', time: '4:00 PM', status: 'completed' },
  { id: '#SM004', user: 'Nikhil R.', barber: 'Rahul S.', service: 'Hair Spa', time: '5:00 PM', status: 'cancelled' },
  { id: '#SM005', user: 'Soham D.', barber: 'Pradeep K.', service: 'Haircut', time: '6:00 PM', status: 'confirmed' },
];

export const users = [
  { id: 1, name: 'Aman Kumar', phone: '+91 98765 43210', bookings: 12, status: 'active', joined: '15 Jan 2026' },
  { id: 2, name: 'Ravi Mishra', phone: '+91 87654 32109', bookings: 8, status: 'active', joined: '20 Jan 2026' },
  { id: 3, name: 'Priya Singh', phone: '+91 76543 21098', bookings: 5, status: 'blocked', joined: '01 Feb 2026' },
  { id: 4, name: 'Nikhil Raj', phone: '+91 65432 10987', bookings: 15, status: 'active', joined: '10 Feb 2026' },
  { id: 5, name: 'Soham Das', phone: '+91 54321 09876', bookings: 3, status: 'active', joined: '25 Feb 2026' },
  { id: 6, name: 'Vikesh Pandey', phone: '+91 43210 98765', bookings: 7, status: 'active', joined: '01 Mar 2026' },
];

export const barbers = [
  { id: 1, name: 'Rahul Sharma', experience: 5, rating: 4.8, status: 'approved', earnings: '₹48,500', docs: true },
  { id: 2, name: 'Amit Verma', experience: 3, rating: 4.5, status: 'approved', earnings: '₹32,000', docs: true },
  { id: 3, name: 'Vikram Singh', experience: 8, rating: 4.9, status: 'approved', earnings: '₹65,200', docs: true },
  { id: 4, name: 'Pradeep Kumar', experience: 2, rating: 4.3, status: 'pending', earnings: '₹0', docs: true },
  { id: 5, name: 'Manish Yadav', experience: 1, rating: 0, status: 'pending', earnings: '₹0', docs: false },
  { id: 6, name: 'Suresh Gupta', experience: 6, rating: 4.6, status: 'rejected', earnings: '₹0', docs: true },
];

export const allBookings = [
  { id: '#SM001', user: 'Aman K.', barber: 'Rahul S.', service: 'Haircut + Beard', time: '2:00 PM', date: '29 Mar', amount: 300, status: 'confirmed' },
  { id: '#SM002', user: 'Ravi M.', barber: 'Amit V.', service: 'Beard Trim', time: '3:30 PM', date: '29 Mar', amount: 100, status: 'pending' },
  { id: '#SM003', user: 'Priya S.', barber: 'Vikram S.', service: 'Facial', time: '4:00 PM', date: '28 Mar', amount: 300, status: 'completed' },
  { id: '#SM004', user: 'Nikhil R.', barber: 'Rahul S.', service: 'Hair Spa', time: '5:00 PM', date: '28 Mar', amount: 600, status: 'cancelled' },
  { id: '#SM005', user: 'Soham D.', barber: 'Pradeep K.', service: 'Haircut', time: '6:00 PM', date: '27 Mar', amount: 150, status: 'completed' },
  { id: '#SM006', user: 'Mohit K.', barber: 'Rahul S.', service: 'Premium Haircut', time: '10:00 AM', date: '27 Mar', amount: 350, status: 'completed' },
];

export const transactions = [
  { id: 'TXN001', user: 'Aman K.', amount: 300, commission: 60, barberPayout: 240, method: 'UPI', status: 'completed', date: '29 Mar' },
  { id: 'TXN002', user: 'Priya S.', amount: 300, commission: 60, barberPayout: 240, method: 'COD', status: 'completed', date: '28 Mar' },
  { id: 'TXN003', user: 'Nikhil R.', amount: 600, commission: 120, barberPayout: 480, method: 'UPI', status: 'pending', date: '28 Mar' },
  { id: 'TXN004', user: 'Soham D.', amount: 150, commission: 30, barberPayout: 120, method: 'UPI', status: 'completed', date: '27 Mar' },
  { id: 'TXN005', user: 'Mohit K.', amount: 350, commission: 70, barberPayout: 280, method: 'COD', status: 'completed', date: '27 Mar' },
];

export const revenueData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [{
    label: 'Revenue (₹)',
    data: [3200, 4500, 3800, 5200, 4800, 7200, 6100],
    borderColor: '#C59D5F',
    backgroundColor: 'rgba(197, 157, 95, 0.1)',
    tension: 0.4,
    fill: true,
  }],
};

export const bookingsChartData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [{
    label: 'Bookings',
    data: [12, 19, 15, 22, 18, 32, 28],
    backgroundColor: 'rgba(197, 157, 95, 0.8)',
    borderRadius: 6,
  }],
};
