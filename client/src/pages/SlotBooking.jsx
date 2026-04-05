import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { generateDates } from '../data/mockData';

// Smart slots with capacity
const smartTimeSlots = [
  { id: 1, time: '09:00 AM', maxBookings: 3, currentBookings: 1 },
  { id: 2, time: '09:30 AM', maxBookings: 3, currentBookings: 0 },
  { id: 3, time: '10:00 AM', maxBookings: 2, currentBookings: 2 },
  { id: 4, time: '10:30 AM', maxBookings: 3, currentBookings: 1 },
  { id: 5, time: '11:00 AM', maxBookings: 3, currentBookings: 3 },
  { id: 6, time: '11:30 AM', maxBookings: 2, currentBookings: 0 },
  { id: 7, time: '12:00 PM', maxBookings: 3, currentBookings: 2 },
  { id: 8, time: '01:00 PM', maxBookings: 3, currentBookings: 0 },
  { id: 9, time: '02:00 PM', maxBookings: 2, currentBookings: 1 },
  { id: 10, time: '03:00 PM', maxBookings: 3, currentBookings: 0 },
  { id: 11, time: '04:00 PM', maxBookings: 2, currentBookings: 2 },
  { id: 12, time: '05:00 PM', maxBookings: 3, currentBookings: 1 },
];

export default function SlotBooking() {
  const navigate = useNavigate();
  const location = useLocation();
  const { barber, cart, cartTotal, cartDuration } = location.state || {};
  const dates = generateDates();
  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [serviceType, setServiceType] = useState('home');
  const [showChat, setShowChat] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatSlot, setChatSlot] = useState(null);

  const handleChatWithBarber = (slot) => {
    setChatSlot(slot);
    setShowChat(true);
  };

  return (
    <div className="page fade-in" style={{ paddingBottom: 120 }}>
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>←</button>
        <h2>Select Slot</h2>
      </div>

      {/* Cart Summary */}
      {cart && cart.length > 0 && (
        <div style={{ padding: '0 20px 12px' }}>
          <div style={{ background: '#F5F5F5', borderRadius: 12, padding: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 14, fontWeight: 700 }}>{barber?.name}</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#C59D5F' }}>₹{cartTotal}</span>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {cart.map((s) => (
                <span key={s.id} style={{
                  padding: '3px 8px', fontSize: 11, fontWeight: 500,
                  background: 'white', borderRadius: 6, color: '#666'
                }}>{s.name}</span>
              ))}
            </div>
            <div style={{ fontSize: 12, color: '#888', marginTop: 6 }}>Total duration: {cartDuration} min</div>
          </div>
        </div>
      )}

      {/* Service Type */}
      {barber && (barber.homeVisit || barber.shopVisit) && (
        <div style={{ padding: '0 20px 16px' }}>
          <h3 style={{ fontSize: 13, fontWeight: 700, color: '#666', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 10 }}>Service Location</h3>
          <div style={{ display: 'flex', gap: 10 }}>
            {barber.homeVisit && (
              <button onClick={() => setServiceType('home')} style={{
                flex: 1, padding: '14px 12px', borderRadius: 12,
                border: `2px solid ${serviceType === 'home' ? '#C59D5F' : '#E8E8E8'}`,
                background: serviceType === 'home' ? 'rgba(197,157,95,0.05)' : 'white',
                cursor: 'pointer', textAlign: 'center', fontFamily: 'Inter, sans-serif'
              }}>
                <div style={{ fontSize: 24, marginBottom: 4 }}>🏠</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: serviceType === 'home' ? '#C59D5F' : '#1A1A1A' }}>Home Visit</div>
                <div style={{ fontSize: 11, color: '#888' }}>{barber.deliveryTime} away</div>
              </button>
            )}
            {barber.shopVisit && (
              <button onClick={() => setServiceType('shop')} style={{
                flex: 1, padding: '14px 12px', borderRadius: 12,
                border: `2px solid ${serviceType === 'shop' ? '#C59D5F' : '#E8E8E8'}`,
                background: serviceType === 'shop' ? 'rgba(197,157,95,0.05)' : 'white',
                cursor: 'pointer', textAlign: 'center', fontFamily: 'Inter, sans-serif'
              }}>
                <div style={{ fontSize: 24, marginBottom: 4 }}>💈</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: serviceType === 'shop' ? '#C59D5F' : '#1A1A1A' }}>At Shop</div>
                <div style={{ fontSize: 11, color: '#888' }}>{barber.distance}</div>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Calendar */}
      <div style={{ padding: '0 0 16px' }}>
        <h3 style={{ padding: '0 20px', fontSize: 13, fontWeight: 700, color: '#666', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 10 }}>Select Date</h3>
        <div style={{ display: 'flex', gap: 8, padding: '0 20px', overflowX: 'auto', scrollbarWidth: 'none' }}>
          {dates.map((d) => (
            <button key={d.id} onClick={() => setSelectedDate(d.id)} style={{
              minWidth: 56, padding: '12px 8px', borderRadius: 12,
              background: selectedDate === d.id ? 'linear-gradient(135deg, #C59D5F, #A8834A)' : 'white',
              color: selectedDate === d.id ? 'white' : '#1A1A1A',
              border: `1.5px solid ${selectedDate === d.id ? '#C59D5F' : '#E8E8E8'}`,
              cursor: 'pointer', textAlign: 'center', fontFamily: 'Inter, sans-serif',
              transition: 'all 0.2s ease'
            }}>
              <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.8 }}>{d.day}</div>
              <div style={{ fontSize: 18, fontWeight: 800, marginTop: 2 }}>{d.date}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Smart Time Slots with Capacity */}
      <div style={{ padding: '0 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <h3 style={{ fontSize: 13, fontWeight: 700, color: '#666', textTransform: 'uppercase', letterSpacing: 0.5 }}>Select Time</h3>
          <div style={{ display: 'flex', gap: 8, fontSize: 10, color: '#888' }}>
            <span>🟢 Available</span>
            <span>🟡 Filling</span>
            <span>🔴 Full</span>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {smartTimeSlots.map((slot) => {
            const isFull = slot.currentBookings >= slot.maxBookings;
            const spotsLeft = slot.maxBookings - slot.currentBookings;
            const isSelected = selectedSlot === slot.id;
            const isFilling = spotsLeft === 1;

            return (
              <button
                key={slot.id}
                onClick={() => {
                  if (isFull) {
                    handleChatWithBarber(slot);
                  } else {
                    setSelectedSlot(slot.id);
                  }
                }}
                style={{
                  padding: '10px 6px', borderRadius: 10, position: 'relative',
                  fontWeight: isSelected ? 700 : 500,
                  background: isFull ? '#F5F5F5' : isSelected ? 'linear-gradient(135deg, #C59D5F, #A8834A)' : 'white',
                  color: isFull ? '#999' : isSelected ? 'white' : '#1A1A1A',
                  border: `1.5px solid ${isFull ? '#E8E8E8' : isSelected ? '#C59D5F' : isFilling ? '#FF9500' : '#E8E8E8'}`,
                  cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                  transition: 'all 0.2s ease', opacity: isFull ? 0.65 : 1
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 600 }}>
                  {slot.time}
                </div>
                {isFull ? (
                  <div style={{
                    fontSize: 9, fontWeight: 700, color: '#FF3B30', marginTop: 2
                  }}>FULL • Chat 💬</div>
                ) : (
                  <div style={{
                    fontSize: 9, fontWeight: 600, marginTop: 2,
                    color: isSelected ? 'rgba(255,255,255,0.8)' : isFilling ? '#FF9500' : '#34C759'
                  }}>
                    {spotsLeft} spot{spotsLeft !== 1 ? 's' : ''} left
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={{
        position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        width: '100%', maxWidth: 430, padding: '16px 20px 28px',
        background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)',
        borderTop: '1px solid #E8E8E8'
      }}>
        <button
          className="btn btn-primary btn-block"
          disabled={!selectedSlot}
          style={{ opacity: selectedSlot ? 1 : 0.5 }}
          onClick={() => navigate('/checkout', {
            state: {
              barber, cart, cartTotal, cartDuration,
              date: dates[selectedDate],
              time: smartTimeSlots.find(s => s.id === selectedSlot)?.time,
              serviceType
            }
          })}
        >
          Continue to Checkout
        </button>
      </div>

      {/* Chat Modal */}
      {showChat && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', display: 'flex',
          alignItems: 'flex-end', justifyContent: 'center', zIndex: 200
        }}>
          <div style={{
            background: 'white', borderRadius: '20px 20px 0 0',
            width: '100%', maxWidth: 430, padding: 24
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700 }}>💬 Chat with {barber?.name}</h3>
              <button onClick={() => setShowChat(false)} style={{
                width: 32, height: 32, borderRadius: '50%', border: 'none',
                background: '#F5F5F5', cursor: 'pointer', fontSize: 16
              }}>✕</button>
            </div>

            <div style={{
              background: 'rgba(255,149,0,0.06)', border: '1px solid rgba(255,149,0,0.15)',
              borderRadius: 12, padding: 12, marginBottom: 16
            }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#FF9500' }}>
                ⚡ {chatSlot?.time} is fully booked ({chatSlot?.maxBookings}/{chatSlot?.maxBookings} slots)
              </p>
              <p style={{ fontSize: 12, color: '#888', marginTop: 4 }}>
                Send a message to negotiate — maybe the barber can fit you in or suggest a nearby time!
              </p>
            </div>

            <textarea
              placeholder={`Hi ${barber?.name}, I'd like to book at ${chatSlot?.time}. Is there any way to accommodate?`}
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              style={{
                width: '100%', padding: 14, border: '2px solid #E8E8E8',
                borderRadius: 12, fontSize: 14, minHeight: 80, resize: 'none',
                outline: 'none', fontFamily: 'Inter, sans-serif', marginBottom: 12
              }}
            />

            <button
              className="btn btn-primary btn-block"
              onClick={() => { setShowChat(false); setChatMessage(''); }}
            >
              Send Message 📩
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
