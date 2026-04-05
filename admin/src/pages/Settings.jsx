import { useState } from 'react';

export default function Settings() {
  const [commission, setCommission] = useState('20');

  return (
    <div className="fade-in">
      <div className="topbar">
        <h1>Settings</h1>
      </div>
      <div className="content">
        {/* Commission */}
        <div className="settings-section">
          <h3>💰 Commission Settings</h3>
          <div className="setting-row">
            <div>
              <div className="label">Commission Percentage</div>
              <div className="desc">Percentage deducted from each booking</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input className="setting-input" type="number" value={commission} onChange={(e) => setCommission(e.target.value)} />
              <span style={{ fontWeight: 600, color: '#666' }}>%</span>
            </div>
          </div>
          <div className="setting-row">
            <div>
              <div className="label">Minimum Booking Amount</div>
              <div className="desc">Minimum amount for a booking to be valid</div>
            </div>
            <input className="setting-input" type="number" defaultValue="100" />
          </div>
        </div>

        {/* App Settings */}
        <div className="settings-section">
          <h3>📱 App Configuration</h3>
          <div className="setting-row">
            <div>
              <div className="label">Maximum Booking Distance</div>
              <div className="desc">Maximum distance (km) for barber search</div>
            </div>
            <input className="setting-input" type="number" defaultValue="10" />
          </div>
          <div className="setting-row">
            <div>
              <div className="label">Cancellation Window</div>
              <div className="desc">Hours before booking to allow cancellation</div>
            </div>
            <input className="setting-input" type="number" defaultValue="2" />
          </div>
          <div className="setting-row">
            <div>
              <div className="label">Auto-assign Timeout</div>
              <div className="desc">Minutes before booking request expires</div>
            </div>
            <input className="setting-input" type="number" defaultValue="5" />
          </div>
        </div>

        {/* Notifications */}
        <div className="settings-section">
          <h3>🔔 Notification Settings</h3>
          <div className="setting-row">
            <div>
              <div className="label">New Booking Alert</div>
              <div className="desc">Notify admin on new bookings</div>
            </div>
            <button className="btn btn-sm btn-success">Enabled</button>
          </div>
          <div className="setting-row">
            <div>
              <div className="label">Barber Verification Alert</div>
              <div className="desc">Notify when new barber registers</div>
            </div>
            <button className="btn btn-sm btn-success">Enabled</button>
          </div>
          <div className="setting-row">
            <div>
              <div className="label">Low Rating Alert</div>
              <div className="desc">Notify when barber rating drops below 3.0</div>
            </div>
            <button className="btn btn-sm btn-outline">Disabled</button>
          </div>
        </div>

        <div style={{ marginTop: 16 }}>
          <button className="btn btn-primary">Save Settings</button>
        </div>
      </div>
    </div>
  );
}
