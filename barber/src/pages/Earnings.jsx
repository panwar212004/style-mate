import { useNavigate } from 'react-router-dom';
import { earningsList } from '../data/mockData';

export default function Earnings() {
  const navigate = useNavigate();

  return (
    <div className="page fade-in">
      <div className="page-header">
        <h2 style={{ flex: 1 }}>Earnings</h2>
      </div>

      {/* Today Card */}
      <div className="earning-card">
        <div className="top">
          <div>
            <div className="period">Today's Earnings</div>
            <div className="amount">₹500</div>
          </div>
          <div>
            <div className="period">This Week</div>
            <div className="amount" style={{ fontSize: 20 }}>₹3,500</div>
          </div>
        </div>
        <button className="btn btn-primary btn-block btn-sm">Withdraw</button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, padding: '0 20px', marginBottom: 20 }}>
        <div style={{ background: '#F5F5F5', borderRadius: 12, padding: 16, textAlign: 'center' }}>
          <div style={{ fontSize: 20, fontWeight: 800 }}>₹48,500</div>
          <div style={{ fontSize: 11, color: '#888' }}>Total Earnings</div>
        </div>
        <div style={{ background: '#F5F5F5', borderRadius: 12, padding: 16, textAlign: 'center' }}>
          <div style={{ fontSize: 20, fontWeight: 800 }}>324</div>
          <div style={{ fontSize: 11, color: '#888' }}>Total Jobs</div>
        </div>
      </div>

      {/* Transaction List */}
      <div style={{ padding: '0 20px' }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#666', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 12 }}>
          Recent Transactions
        </h3>
        <div className="earning-list" style={{ padding: 0 }}>
          {earningsList.map((e) => (
            <div key={e.id} className="earning-item">
              <div>
                <div className="service">{e.service}</div>
                <div className="date">{e.customer} • {e.date}</div>
              </div>
              <div className="amount">+₹{e.amount}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
