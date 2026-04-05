import { transactions } from '../data/mockData';

export default function Payments() {
  const totalRevenue = transactions.reduce((sum, t) => sum + t.amount, 0);
  const totalCommission = transactions.reduce((sum, t) => sum + t.commission, 0);

  return (
    <div className="fade-in">
      <div className="topbar">
        <h1>Payments</h1>
        <div className="right">
          <button className="btn btn-sm btn-outline">📥 Export CSV</button>
        </div>
      </div>
      <div className="content">
        {/* Revenue Cards */}
        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="stat-card">
            <div className="icon">💰</div>
            <div className="value">₹{totalRevenue.toLocaleString()}</div>
            <div className="label">Total Revenue</div>
          </div>
          <div className="stat-card">
            <div className="icon">🏦</div>
            <div className="value">₹{totalCommission.toLocaleString()}</div>
            <div className="label">Commission Earned</div>
          </div>
          <div className="stat-card">
            <div className="icon">📊</div>
            <div className="value">20%</div>
            <div className="label">Commission Rate</div>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="table-card">
          <div className="table-header">
            <h3>Transactions</h3>
          </div>
          <table>
            <thead>
              <tr><th>Transaction ID</th><th>Customer</th><th>Amount</th><th>Commission</th><th>Barber Payout</th><th>Method</th><th>Date</th><th>Status</th></tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id}>
                  <td style={{ fontWeight: 600 }}>{t.id}</td>
                  <td>{t.user}</td>
                  <td style={{ fontWeight: 600 }}>₹{t.amount}</td>
                  <td style={{ color: '#C59D5F', fontWeight: 600 }}>₹{t.commission}</td>
                  <td style={{ color: '#34C759', fontWeight: 600 }}>₹{t.barberPayout}</td>
                  <td>{t.method}</td>
                  <td>{t.date}</td>
                  <td><span className={`badge badge-${t.status}`}>{t.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
