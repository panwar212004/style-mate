import { useNavigate, useLocation } from 'react-router-dom';

export default function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { barber, cart, cartTotal, cartDuration, date, time, serviceType } = location.state || {};

  const platformFee = 15;
  const gst = Math.round((cartTotal || 0) * 0.05);
  const grandTotal = (cartTotal || 0) + platformFee + gst;

  return (
    <div className="page fade-in" style={{ paddingBottom: 120 }}>
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>←</button>
        <h2>Checkout</h2>
      </div>

      <div style={{ padding: '0 20px' }}>
        {/* Barber & Booking Info */}
        <div style={{
          background: '#F5F5F5', borderRadius: 14, padding: 16, marginBottom: 16
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <div style={{
              width: 48, height: 48, borderRadius: '50%',
              background: 'linear-gradient(135deg, #C59D5F, #A8834A)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24
            }}>
              {barber?.avatar || '💈'}
            </div>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700 }}>{barber?.name || 'Barber'}</h3>
              <p style={{ fontSize: 12, color: '#888' }}>
                {serviceType === 'home' ? '🏠 Home Visit' : '💈 At Shop'} • {date?.day}, {date?.date} • {time}
              </p>
            </div>
          </div>

          {/* Appointment Details */}
          <div style={{
            display: 'flex', justifyContent: 'space-around', padding: '10px 0',
            borderTop: '1px solid rgba(0,0,0,0.06)', borderBottom: '1px solid rgba(0,0,0,0.06)'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{date?.day}, {date?.date}</div>
              <div style={{ fontSize: 11, color: '#888' }}>Date</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{time}</div>
              <div style={{ fontSize: 11, color: '#888' }}>Time</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{cartDuration} min</div>
              <div style={{ fontSize: 11, color: '#888' }}>Duration</div>
            </div>
          </div>
        </div>

        {/* Cart Items — Itemized Bill */}
        <div style={{
          background: 'white', border: '1px solid #F0F0F0', borderRadius: 14,
          padding: 16, marginBottom: 16
        }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>📋 Order Summary</h3>

          {cart?.map((s) => (
            <div key={s.id} style={{
              display: 'flex', justifyContent: 'space-between', padding: '10px 0',
              borderBottom: '1px solid #F8F8F8', fontSize: 14
            }}>
              <div>
                <span style={{ fontWeight: 500 }}>{s.name}</span>
                <span style={{ fontSize: 12, color: '#888', marginLeft: 8 }}>{s.duration} min</span>
              </div>
              <span style={{ fontWeight: 600 }}>₹{s.price}</span>
            </div>
          ))}

          <div style={{
            display: 'flex', justifyContent: 'space-between', padding: '10px 0',
            borderBottom: '1px solid #F8F8F8', fontSize: 13, color: '#888'
          }}>
            <span>Platform Fee</span>
            <span>₹{platformFee}</span>
          </div>

          <div style={{
            display: 'flex', justifyContent: 'space-between', padding: '10px 0',
            borderBottom: '1px solid #F8F8F8', fontSize: 13, color: '#888'
          }}>
            <span>GST (5%)</span>
            <span>₹{gst}</span>
          </div>

          <div style={{
            display: 'flex', justifyContent: 'space-between', padding: '12px 0 0',
            fontSize: 16, fontWeight: 800
          }}>
            <span>Total</span>
            <span style={{ color: '#C59D5F' }}>₹{grandTotal}</span>
          </div>
        </div>

        {/* Address (for home visit) */}
        {serviceType === 'home' && (
          <div style={{
            background: 'rgba(0,122,255,0.04)', border: '1px solid rgba(0,122,255,0.15)',
            borderRadius: 14, padding: 16, marginBottom: 16
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <span style={{ fontSize: 18 }}>🏠</span>
              <h3 style={{ fontSize: 14, fontWeight: 700 }}>Home Visit Address</h3>
            </div>
            <input
              placeholder="Enter your delivery address"
              style={{
                width: '100%', padding: '12px 14px', border: '2px solid #E8E8E8',
                borderRadius: 10, fontSize: 13, outline: 'none', fontFamily: 'Inter, sans-serif'
              }}
              defaultValue="42 Block C, CP, New Delhi"
            />
          </div>
        )}

        {/* Payment Method */}
        <div style={{
          background: 'white', border: '1px solid #F0F0F0', borderRadius: 14,
          padding: 16, marginBottom: 16
        }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>💳 Payment Method</h3>
          {[
            { id: 'upi', label: 'UPI / Google Pay', icon: '📱', selected: true },
            { id: 'cod', label: 'Cash on Delivery', icon: '💵', selected: false },
          ].map((pm) => (
            <div key={pm.id} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0',
              borderBottom: '1px solid #F8F8F8'
            }}>
              <div style={{
                width: 20, height: 20, borderRadius: '50%',
                border: `2px solid ${pm.selected ? '#C59D5F' : '#E8E8E8'}`,
                background: pm.selected ? '#C59D5F' : 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                {pm.selected && <span style={{ color: 'white', fontSize: 10 }}>●</span>}
              </div>
              <span style={{ fontSize: 18 }}>{pm.icon}</span>
              <span style={{ fontSize: 14, fontWeight: pm.selected ? 600 : 400 }}>{pm.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={{
        position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        width: '100%', maxWidth: 430, zIndex: 100
      }}>
        <div style={{
          margin: '0 16px 20px', borderRadius: 16,
          background: 'linear-gradient(135deg, #1A1A1A, #0F0F0F)',
          padding: '14px 18px', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
        }}>
          <div>
            <div style={{ color: 'white', fontSize: 18, fontWeight: 800 }}>₹{grandTotal}</div>
            <div style={{ color: '#999', fontSize: 11 }}>Total bill</div>
          </div>
          <button onClick={() => navigate('/confirmation', { state: { barber, cart, cartTotal: grandTotal, date, time, serviceType } })} style={{
            background: 'linear-gradient(135deg, #C59D5F, #A8834A)',
            color: 'white', border: 'none', padding: '14px 28px',
            borderRadius: 12, fontSize: 15, fontWeight: 700,
            cursor: 'pointer', fontFamily: 'Inter, sans-serif'
          }}>
            Place Order 🎉
          </button>
        </div>
      </div>
    </div>
  );
}
