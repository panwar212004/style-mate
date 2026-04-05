import { useState } from 'react';
import { users as userData } from '../data/mockData';

export default function Users() {
  const [users, setUsers] = useState(userData);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = users.filter((u) => {
    const matchFilter = filter === 'all' || u.status === filter;
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const toggleBlock = (id) => {
    setUsers(users.map((u) => u.id === id ? { ...u, status: u.status === 'blocked' ? 'active' : 'blocked' } : u));
  };

  return (
    <div className="fade-in">
      <div className="topbar">
        <h1>Users Management</h1>
        <div className="right">
          <input className="search-input" placeholder="🔍 Search users..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>
      <div className="content">
        <div className="table-card">
          <div className="table-header">
            <h3>{filtered.length} Users</h3>
            <div className="table-filters">
              {['all', 'active', 'blocked'].map((f) => (
                <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <table>
            <thead>
              <tr><th>Name</th><th>Phone</th><th>Bookings</th><th>Joined</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id}>
                  <td style={{ fontWeight: 600 }}>{u.name}</td>
                  <td>{u.phone}</td>
                  <td>{u.bookings}</td>
                  <td>{u.joined}</td>
                  <td><span className={`badge badge-${u.status}`}>{u.status}</span></td>
                  <td>
                    <div className="action-btns">
                      <button className="btn btn-sm btn-outline">View</button>
                      <button className={`btn btn-sm ${u.status === 'blocked' ? 'btn-success' : 'btn-danger'}`} onClick={() => toggleBlock(u.id)}>
                        {u.status === 'blocked' ? 'Unblock' : 'Block'}
                      </button>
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
