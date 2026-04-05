import { useState } from 'react';
import { allBookings } from '../data/mockData';

export default function Bookings() {
  const [filter, setFilter] = useState('all');

  const filtered = allBookings.filter((b) => filter === 'all' || b.status === filter);

  return (
    <div className="fade-in">
      <div className="topbar">
        <h1>Bookings</h1>
        <div className="right">
          <input className="search-input" placeholder="🔍 Search booking ID..." />
        </div>
      </div>
      <div className="content">
        <div className="table-card">
          <div className="table-header">
            <h3>{filtered.length} Bookings</h3>
            <div className="table-filters">
              {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((f) => (
                <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <table>
            <thead>
              <tr><th>Booking ID</th><th>Customer</th><th>Barber</th><th>Service</th><th>Date</th><th>Amount</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 600 }}>{b.id}</td>
                  <td>{b.user}</td>
                  <td>{b.barber}</td>
                  <td>{b.service}</td>
                  <td>{b.date}, {b.time}</td>
                  <td style={{ fontWeight: 600 }}>₹{b.amount}</td>
                  <td><span className={`badge badge-${b.status}`}>{b.status}</span></td>
                  <td>
                    <div className="action-btns">
                      <button className="btn btn-sm btn-outline">View</button>
                      {b.status !== 'cancelled' && b.status !== 'completed' && (
                        <button className="btn btn-sm btn-danger">Cancel</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
