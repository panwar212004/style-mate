import { useState } from 'react';

export default function BarberRegistrations() {
  const [filter, setFilter] = useState('pending');
  const [rejectReason, setRejectReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(null);
  const [expandedId, setExpandedId] = useState(null);

  // Mock data for now — will connect to GET /api/admin/registrations
  const [registrations, setRegistrations] = useState([
    {
      id: '1', name: 'Ravi Kumar', phone: '+91 98765 43210', email: 'ravi@email.com',
      experience: 5, bio: 'Expert barber with 5 years experience in Delhi NCR.',
      idDocument: true, certificate: true, homeVisit: true, shopVisit: true,
      shopAddress: '42 Block C, CP, Delhi', status: 'pending',
      services: [
        { name: 'Haircut', price: 200, duration_minutes: 30 },
        { name: 'Beard Trim', price: 100, duration_minutes: 20 },
        { name: 'Hair Color', price: 500, duration_minutes: 60 },
      ],
      createdAt: '2026-03-28T10:00:00Z'
    },
    {
      id: '2', name: 'Suresh Patel', phone: '+91 87654 32109', email: '',
      experience: 2, bio: 'New barber learning modern styles.',
      idDocument: true, certificate: false, homeVisit: true, shopVisit: false,
      shopAddress: '', status: 'pending',
      services: [
        { name: 'Haircut', price: 150, duration_minutes: 25 },
        { name: 'Beard Trim', price: 70, duration_minutes: 15 },
      ],
      createdAt: '2026-03-29T08:00:00Z'
    },
    {
      id: '3', name: 'Manoj Singh', phone: '+91 76543 21098', email: 'manoj@email.com',
      experience: 8, bio: 'Premium stylist, celebrity grooming specialist.',
      idDocument: true, certificate: true, homeVisit: false, shopVisit: true,
      shopAddress: 'Khan Market, Delhi', status: 'approved',
      services: [
        { name: 'Premium Haircut', price: 500, duration_minutes: 45 },
        { name: 'Hair Spa', price: 800, duration_minutes: 60 },
      ],
      createdAt: '2026-03-25T14:00:00Z'
    },
  ]);

  const handleApprove = async (id) => {
    // In production: await fetch(`http://localhost:3001/api/admin/barber/${id}/approve`, { method: 'PUT' });
    setRegistrations(registrations.map(r => r.id === id ? { ...r, status: 'approved' } : r));
  };

  const handleReject = async (id) => {
    // In production: await fetch(`http://localhost:3001/api/admin/barber/${id}/reject`, { method: 'PUT', body: JSON.stringify({ reason }) });
    setRegistrations(registrations.map(r => r.id === id ? { ...r, status: 'rejected', rejectionReason: rejectReason } : r));
    setShowRejectModal(null);
    setRejectReason('');
  };

  const filtered = registrations.filter(r => filter === 'all' || r.status === filter);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800 }}>Barber Registrations</h2>
        <div style={{
          background: '#C59D5F', color: 'white', padding: '4px 12px', borderRadius: 20,
          fontSize: 13, fontWeight: 700
        }}>
          {registrations.filter(r => r.status === 'pending').length} Pending
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {['pending', 'approved', 'rejected', 'all'].map((f) => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: '8px 16px', borderRadius: 20,
            background: filter === f ? '#C59D5F' : 'white',
            color: filter === f ? 'white' : '#666',
            border: `1.5px solid ${filter === f ? '#C59D5F' : '#E8E8E8'}`,
            fontSize: 13, fontWeight: 600, cursor: 'pointer',
            textTransform: 'capitalize', fontFamily: 'Inter, sans-serif'
          }}>{f}</button>
        ))}
      </div>

      {/* Registration Cards */}
      {filtered.map((reg) => (
        <div key={reg.id} style={{
          background: 'white', border: '1px solid #F0F0F0', borderRadius: 16,
          marginBottom: 16, overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{
            padding: '16px 20px', display: 'flex', alignItems: 'center',
            justifyContent: 'space-between', cursor: 'pointer',
            borderBottom: expandedId === reg.id ? '1px solid #F5F5F5' : 'none'
          }} onClick={() => setExpandedId(expandedId === reg.id ? null : reg.id)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 44, height: 44, borderRadius: '50%',
                background: 'linear-gradient(135deg, #C59D5F, #A8834A)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, color: 'white', fontWeight: 700
              }}>
                {reg.name.charAt(0)}
              </div>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700 }}>{reg.name}</h3>
                <p style={{ fontSize: 12, color: '#888' }}>{reg.phone} • {reg.experience}y exp</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{
                padding: '4px 10px', borderRadius: 12, fontSize: 11, fontWeight: 700,
                textTransform: 'uppercase',
                background: reg.status === 'pending' ? 'rgba(255,149,0,0.1)' :
                  reg.status === 'approved' ? 'rgba(52,199,89,0.1)' : 'rgba(255,59,48,0.1)',
                color: reg.status === 'pending' ? '#FF9500' :
                  reg.status === 'approved' ? '#34C759' : '#FF3B30'
              }}>
                {reg.status}
              </span>
              <span style={{ fontSize: 18, transition: 'transform 0.3s', transform: expandedId === reg.id ? 'rotate(180deg)' : 'rotate(0deg)' }}>▾</span>
            </div>
          </div>

          {/* Expanded Details */}
          {expandedId === reg.id && (
            <div style={{ padding: '16px 20px', animation: 'fadeIn 0.3s ease' }}>
              {/* Documents */}
              <div style={{ marginBottom: 16 }}>
                <h4 style={{ fontSize: 12, fontWeight: 700, color: '#666', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>Documents</h4>
                <div style={{ display: 'flex', gap: 10 }}>
                  <div style={{
                    flex: 1, padding: 12, borderRadius: 10, textAlign: 'center',
                    background: reg.idDocument ? 'rgba(52,199,89,0.06)' : 'rgba(255,59,48,0.06)',
                    border: `1px solid ${reg.idDocument ? 'rgba(52,199,89,0.2)' : 'rgba(255,59,48,0.2)'}`
                  }}>
                    <div style={{ fontSize: 20, marginBottom: 4 }}>{reg.idDocument ? '✅' : '❌'}</div>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>Government ID</span>
                  </div>
                  <div style={{
                    flex: 1, padding: 12, borderRadius: 10, textAlign: 'center',
                    background: reg.certificate ? 'rgba(52,199,89,0.06)' : 'rgba(255,149,0,0.06)',
                    border: `1px solid ${reg.certificate ? 'rgba(52,199,89,0.2)' : 'rgba(255,149,0,0.2)'}`
                  }}>
                    <div style={{ fontSize: 20, marginBottom: 4 }}>{reg.certificate ? '✅' : '⚠️'}</div>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>Certificate</span>
                  </div>
                </div>
              </div>

              {/* Services */}
              <div style={{ marginBottom: 16 }}>
                <h4 style={{ fontSize: 12, fontWeight: 700, color: '#666', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>Services ({reg.services.length})</h4>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {reg.services.map((s, i) => (
                    <span key={i} style={{
                      padding: '4px 10px', borderRadius: 8, fontSize: 12, fontWeight: 500,
                      background: '#F5F5F5', color: '#1A1A1A'
                    }}>
                      {s.name} — ₹{s.price}
                    </span>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div style={{ marginBottom: 16 }}>
                <h4 style={{ fontSize: 12, fontWeight: 700, color: '#666', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>Service Location</h4>
                <div style={{ display: 'flex', gap: 10 }}>
                  <span style={{
                    padding: '4px 10px', borderRadius: 8, fontSize: 12,
                    background: reg.homeVisit ? 'rgba(0,122,255,0.1)' : '#F5F5F5',
                    color: reg.homeVisit ? '#007AFF' : '#999', fontWeight: 600
                  }}>
                    🏠 Home Visit: {reg.homeVisit ? 'Yes' : 'No'}
                  </span>
                  <span style={{
                    padding: '4px 10px', borderRadius: 8, fontSize: 12,
                    background: reg.shopVisit ? 'rgba(0,122,255,0.1)' : '#F5F5F5',
                    color: reg.shopVisit ? '#007AFF' : '#999', fontWeight: 600
                  }}>
                    💈 Shop: {reg.shopVisit ? 'Yes' : 'No'}
                  </span>
                </div>
                {reg.shopAddress && (
                  <p style={{ fontSize: 12, color: '#888', marginTop: 6 }}>📍 {reg.shopAddress}</p>
                )}
              </div>

              {/* Bio */}
              {reg.bio && (
                <div style={{ marginBottom: 16 }}>
                  <h4 style={{ fontSize: 12, fontWeight: 700, color: '#666', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>Bio</h4>
                  <p style={{ fontSize: 13, color: '#666', lineHeight: 1.5 }}>{reg.bio}</p>
                </div>
              )}

              {/* Action Buttons */}
              {reg.status === 'pending' && (
                <div style={{ display: 'flex', gap: 10, paddingTop: 12, borderTop: '1px solid #F5F5F5' }}>
                  <button onClick={() => handleApprove(reg.id)} style={{
                    flex: 1, padding: '12px', borderRadius: 10, border: 'none',
                    background: '#34C759', color: 'white', fontSize: 14,
                    fontWeight: 700, cursor: 'pointer', fontFamily: 'Inter, sans-serif'
                  }}>✓ Approve</button>
                  <button onClick={() => setShowRejectModal(reg.id)} style={{
                    flex: 1, padding: '12px', borderRadius: 10,
                    border: '2px solid #FF3B30', background: 'white', color: '#FF3B30',
                    fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'Inter, sans-serif'
                  }}>✕ Reject</button>
                </div>
              )}

              {reg.status === 'approved' && (
                <div style={{ padding: 12, background: 'rgba(52,199,89,0.06)', borderRadius: 10, border: '1px solid rgba(52,199,89,0.15)' }}>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#34C759' }}>✅ Barber is approved and can accept bookings</p>
                </div>
              )}

              {reg.status === 'rejected' && (
                <div style={{ padding: 12, background: 'rgba(255,59,48,0.06)', borderRadius: 10, border: '1px solid rgba(255,59,48,0.15)' }}>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#FF3B30' }}>❌ Rejected: {reg.rejectionReason || 'Documents verification failed'}</p>
                </div>
              )}
            </div>
          )}
        </div>
      ))}

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: 40, color: '#888' }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
          <p style={{ fontSize: 14 }}>No {filter} registrations</p>
        </div>
      )}

      {/* Reject Modal */}
      {showRejectModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', display: 'flex',
          alignItems: 'center', justifyContent: 'center', zIndex: 200
        }}>
          <div style={{
            background: 'white', borderRadius: 16, padding: 24,
            width: '90%', maxWidth: 400
          }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Reject Registration</h3>
            <p style={{ fontSize: 13, color: '#888', marginBottom: 16 }}>Please provide a reason for rejection:</p>
            <textarea
              placeholder="e.g., Documents not clear, ID expired..."
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              style={{
                width: '100%', padding: 12, border: '2px solid #E8E8E8',
                borderRadius: 10, fontSize: 13, minHeight: 80, resize: 'none',
                outline: 'none', fontFamily: 'Inter, sans-serif', marginBottom: 16
              }}
            />
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => handleReject(showRejectModal)} style={{
                flex: 1, padding: 12, borderRadius: 10, border: 'none',
                background: '#FF3B30', color: 'white', fontSize: 14,
                fontWeight: 700, cursor: 'pointer', fontFamily: 'Inter, sans-serif'
              }}>Confirm Reject</button>
              <button onClick={() => { setShowRejectModal(null); setRejectReason(''); }} style={{
                flex: 1, padding: 12, borderRadius: 10,
                border: '2px solid #E8E8E8', background: 'white', color: '#666',
                fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'Inter, sans-serif'
              }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
