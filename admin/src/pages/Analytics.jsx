import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

const revenueData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [{
    label: 'Revenue (₹)',
    data: [28000, 35000, 42000, 38000, 48000, 55000],
    borderColor: '#C59D5F',
    backgroundColor: 'rgba(197, 157, 95, 0.1)',
    tension: 0.4,
    fill: true,
  }],
};

const bookingsData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [{
    label: 'Bookings',
    data: [12, 19, 15, 22, 18, 32, 28],
    backgroundColor: [
      'rgba(197,157,95,0.9)', 'rgba(197,157,95,0.8)', 'rgba(197,157,95,0.7)',
      'rgba(197,157,95,0.9)', 'rgba(197,157,95,0.8)', 'rgba(197,157,95,1)',
      'rgba(197,157,95,0.9)',
    ],
    borderRadius: 8,
  }],
};

const servicesData = {
  labels: ['Haircut', 'Beard', 'Facial', 'Hair Spa', 'Color'],
  datasets: [{
    data: [45, 25, 15, 10, 5],
    backgroundColor: ['#C59D5F', '#A8834A', '#D4B07A', '#1A1A1A', '#E8E8E8'],
    borderWidth: 0,
  }],
};

const chartOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.04)' } }, x: { grid: { display: false } } } };
const doughnutOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { padding: 16, font: { size: 12 } } } } };

export default function Analytics() {
  return (
    <div className="fade-in">
      <div className="topbar">
        <h1>Analytics</h1>
        <div className="right">
          <button className="btn btn-sm btn-outline">This Month</button>
        </div>
      </div>
      <div className="content">
        {/* Stats */}
        <div className="stats-grid">
          {[
            { icon: '📈', label: 'Growth Rate', value: '+23%', change: '+5%', dir: 'up' },
            { icon: '👥', label: 'Active Users', value: '1,847', change: '+12%', dir: 'up' },
            { icon: '💈', label: 'Active Barbers', value: '89', change: '+8%', dir: 'up' },
            { icon: '⭐', label: 'Avg Rating', value: '4.6', change: '+0.2', dir: 'up' },
          ].map((s, i) => (
            <div key={i} className="stat-card">
              <div className="icon">{s.icon}</div>
              <div className="value">{s.value}</div>
              <div className="label">{s.label}</div>
              <span className={`change ${s.dir}`}>{s.change}</span>
            </div>
          ))}
        </div>

        {/* Revenue Chart */}
        <div className="chart-card" style={{ marginBottom: 16 }}>
          <h3>Revenue Growth</h3>
          <div className="chart-container" style={{ height: 280 }}>
            <Line data={revenueData} options={chartOpts} />
          </div>
        </div>

        {/* Bottom Charts */}
        <div className="chart-row">
          <div className="chart-card">
            <h3>Daily Bookings</h3>
            <div className="chart-container">
              <Bar data={bookingsData} options={chartOpts} />
            </div>
          </div>
          <div className="chart-card">
            <h3>Popular Services</h3>
            <div className="chart-container">
              <Doughnut data={servicesData} options={doughnutOpts} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
