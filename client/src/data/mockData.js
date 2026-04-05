// Mock data for StyleMate Client App (Zomato-style)

export const mockBarbers = [
  {
    id: '1',
    name: 'Rahul Sharma',
    rating: 4.8,
    reviews: 124,
    experience: 5,
    distance: '1.2 km',
    deliveryTime: '25 min',
    homeVisit: true,
    shopVisit: true,
    shopAddress: '42 Block C, CP, New Delhi',
    bio: 'Expert in modern haircuts and beard styling. 5+ years experience in premium grooming.',
    avatar: '💈',
    tags: ['Home Visit', 'Trending', 'Top Rated'],
    services: [
      { id: 's1', name: 'Haircut', price: 200, duration: 30, category: 'Hair', popular: true },
      { id: 's2', name: 'Beard Trim', price: 100, duration: 20, category: 'Beard', popular: true },
      { id: 's3', name: 'Hair Color', price: 500, duration: 60, category: 'Hair', popular: false },
      { id: 's4', name: 'Facial', price: 300, duration: 40, category: 'Skin', popular: false },
      { id: 's5', name: 'Head Massage', price: 150, duration: 20, category: 'Relaxation', popular: true },
      { id: 's6', name: 'Clean Shave', price: 80, duration: 15, category: 'Beard', popular: false },
    ]
  },
  {
    id: '2',
    name: 'Amit Verma',
    rating: 4.5,
    reviews: 89,
    experience: 3,
    distance: '2.0 km',
    deliveryTime: '30 min',
    homeVisit: true,
    shopVisit: false,
    shopAddress: '',
    bio: 'Specialized in classic cuts and clean shaves. Known for attention to detail.',
    avatar: '✂️',
    tags: ['Home Visit', 'Budget Friendly'],
    services: [
      { id: 's7', name: 'Haircut', price: 180, duration: 30, category: 'Hair', popular: true },
      { id: 's8', name: 'Beard Trim', price: 80, duration: 15, category: 'Beard', popular: true },
      { id: 's9', name: 'Head Massage', price: 150, duration: 20, category: 'Relaxation', popular: false },
      { id: 's10', name: 'Facial', price: 250, duration: 35, category: 'Skin', popular: false },
      { id: 's11', name: 'Hair Spa', price: 400, duration: 50, category: 'Hair', popular: false },
    ]
  },
  {
    id: '3',
    name: 'Vikram Singh',
    rating: 4.9,
    reviews: 201,
    experience: 8,
    distance: '3.5 km',
    deliveryTime: '40 min',
    homeVisit: false,
    shopVisit: true,
    shopAddress: '1st Floor, Khan Market, Delhi',
    bio: 'Premium stylist with international training. Celebrity grooming specialist.',
    avatar: '🪮',
    tags: ['Premium', 'Top Rated', 'Celebrity Stylist'],
    services: [
      { id: 's12', name: 'Premium Haircut', price: 350, duration: 45, category: 'Hair', popular: true },
      { id: 's13', name: 'Beard Sculpting', price: 200, duration: 30, category: 'Beard', popular: true },
      { id: 's14', name: 'Hair Spa', price: 600, duration: 60, category: 'Hair', popular: false },
      { id: 's15', name: 'Keratin Treatment', price: 1500, duration: 90, category: 'Hair', popular: false },
      { id: 's16', name: 'Luxury Facial', price: 800, duration: 50, category: 'Skin', popular: true },
      { id: 's17', name: 'Full Grooming Package', price: 2000, duration: 120, category: 'Combo', popular: true },
    ]
  },
  {
    id: '4',
    name: 'Pradeep Kumar',
    rating: 4.3,
    reviews: 56,
    experience: 2,
    distance: '1.8 km',
    deliveryTime: '20 min',
    homeVisit: true,
    shopVisit: true,
    shopAddress: '15 Rajouri Garden, Delhi',
    bio: 'Fresh talent with modern styling skills. Affordable premium grooming.',
    avatar: '💇',
    tags: ['Home Visit', 'Budget Friendly', 'New'],
    services: [
      { id: 's18', name: 'Haircut', price: 150, duration: 25, category: 'Hair', popular: true },
      { id: 's19', name: 'Beard Trim', price: 70, duration: 15, category: 'Beard', popular: true },
      { id: 's20', name: 'Facial', price: 200, duration: 30, category: 'Skin', popular: false },
      { id: 's21', name: 'Head Massage', price: 100, duration: 15, category: 'Relaxation', popular: false },
    ]
  },
];

export const categories = [
  { id: 'all', label: '✨ All' },
  { id: 'haircut', label: '✂️ Haircut' },
  { id: 'beard', label: '🧔 Beard' },
  { id: 'facial', label: '🧖 Facial' },
  { id: 'massage', label: '💆 Massage' },
  { id: 'color', label: '🎨 Color' },
];

export const mockBookings = [
  {
    id: 'b1',
    barberName: 'Rahul Sharma',
    services: ['Haircut', 'Beard Trim'],
    date: '29 Mar, 2 PM',
    amount: 300,
    status: 'upcoming',
  },
  {
    id: 'b2',
    barberName: 'Amit Verma',
    services: ['Haircut'],
    date: '25 Mar, 11 AM',
    amount: 180,
    status: 'completed',
  },
  {
    id: 'b3',
    barberName: 'Vikram Singh',
    services: ['Premium Haircut', 'Hair Spa'],
    date: '20 Mar, 4 PM',
    amount: 950,
    status: 'completed',
  },
];

export const generateDates = () => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push({
      id: i,
      day: days[d.getDay()],
      date: d.getDate(),
      full: d.toISOString().split('T')[0],
    });
  }
  return dates;
};

export const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '1:00 PM', '2:00 PM', '2:30 PM', '3:00 PM',
  '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM',
];
