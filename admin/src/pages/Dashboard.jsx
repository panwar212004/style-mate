import { Line, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { dashboardStats, recentBookings, revenueData, bookingsChartData } from '../data/mockData';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

const chartOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.04)' } }, x: { grid: { display: false } } } };

export default function Dashboard() {
  return (
    <div className="fade-in">
      <div className="topbar">
        <h1>Dashboard</h1>
        <div className="right">
          <input className="search-input" placeholder="🔍 Search..." />
          <div className="notif">🔔</div>
        </div>
      </div>

      <div className="content">
        {/* Stats */}
        <div className="stats-grid">
          {dashboardStats.map((s, i) => (
            <div key={i} className="stat-card slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="icon">{s.icon}</div>
              <div className="value">{s.value}</div>
              <div className="label">{s.label}</div>
              <span className={`change ${s.dir}`}>{s.change}</span>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="chart-row">
          <div className="chart-card">
            <h3>Revenue Overview</h3>
            <div className="chart-container">
              <Line data={revenueData} options={chartOptions} />
            </div>
          </div>
          <div className="chart-card">
            <h3>Daily Bookings</h3>
            <div className="chart-container">
              <Bar data={bookingsChartData} options={chartOptions} />
            </div>
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="table-card">
          <div className="table-header">
            <h3>Recent Bookings</h3>
          </div>
          <table>
            <thead>
              <tr>
                <th>ID</th><th>Customer</th><th>Barber</th><th>Service</th><th>Time</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((b) => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 600 }}>{b.id}</td>
                  <td>{b.user}</td>
                  <td>{b.barber}</td>
                  <td>{b.service}</td>
                  <td>{b.time}</td>
                  <td><span className={`badge badge-${b.status}`}>{b.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
