import { useState } from 'react';
import { barbers as barberData } from '../data/mockData';

export default function Barbers() {
  const [barbers, setBarbers] = useState(barberData);
  const [filter, setFilter] = useState('all');

  const filtered = barbers.filter((b) => filter === 'all' || b.status === filter);

  const updateStatus = (id, status) => {
    setBarbers(barbers.map((b) => b.id === id ? { ...b, status } : b));
  };

  return (
    <div className="fade-in">
      <div className="topbar">
        <h1>Barber Management</h1>
        <div className="right">
          <input className="search-input" placeholder="🔍 Search barbers..." />
        </div>
      </div>
      <div className="content">
        <div className="table-card">
          <div className="table-header">
            <h3>{filtered.length} Barbers</h3>
            <div className="table-filters">
              {['all', 'approved', 'pending', 'rejected'].map((f) => (
                <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <table>
            <thead>
              <tr><th>Name</th><th>Experience</th><th>Rating</th><th>Earnings</th><th>Docs</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 600 }}>{b.name}</td>
                  <td>{b.experience} yrs</td>
                  <td>{b.rating > 0 ? `⭐ ${b.rating}` : '—'}</td>
                  <td>{b.earnings}</td>
                  <td>{b.docs ? '✅' : '❌'}</td>
                  <td><span className={`badge badge-${b.status}`}>{b.status}</span></td>
                  <td>
                    <div className="action-btns">
                      <button className="btn btn-sm btn-outline">View</button>
                      {b.status === 'pending' && (
                        <>
                          <button className="btn btn-sm btn-success" onClick={() => updateStatus(b.id, 'approved')}>Approve</button>
                          <button className="btn btn-sm btn-danger" onClick={() => updateStatus(b.id, 'rejected')}>Reject</button>
                        </>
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
