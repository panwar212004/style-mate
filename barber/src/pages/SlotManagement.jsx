import { useState } from 'react';

export default function SlotManagement() {
  const [slots, setSlots] = useState([
    { id: 1, time: '09:00 AM', maxBookings: 3, currentBookings: 1, enabled: true },
    { id: 2, time: '09:30 AM', maxBookings: 3, currentBookings: 0, enabled: true },
    { id: 3, time: '10:00 AM', maxBookings: 2, currentBookings: 2, enabled: true },
    { id: 4, time: '10:30 AM', maxBookings: 3, currentBookings: 0, enabled: true },
    { id: 5, time: '11:00 AM', maxBookings: 3, currentBookings: 3, enabled: true },
    { id: 6, time: '11:30 AM', maxBookings: 2, currentBookings: 0, enabled: true },
    { id: 7, time: '12:00 PM', maxBookings: 3, currentBookings: 1, enabled: false },
    { id: 8, time: '01:00 PM', maxBookings: 3, currentBookings: 0, enabled: true },
    { id: 9, time: '02:00 PM', maxBookings: 2, currentBookings: 0, enabled: true },
    { id: 10, time: '03:00 PM', maxBookings: 3, currentBookings: 0, enabled: true },
    { id: 11, time: '04:00 PM', maxBookings: 2, currentBookings: 1, enabled: true },
    { id: 12, time: '05:00 PM', maxBookings: 3, currentBookings: 0, enabled: true },
  ]);

  const [showAddSlot, setShowAddSlot] = useState(false);
  const [newSlotTime, setNewSlotTime] = useState('');
  const [newSlotMax, setNewSlotMax] = useState('3');
  const [selectedDate, setSelectedDate] = useState(0);

  const dates = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push({
      day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()],
      date: d.getDate(),
    });
  }

  const toggleSlot = (id) => {
    setSlots(slots.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
  };

  const updateMaxBookings = (id, max) => {
    setSlots(slots.map(s => s.id === id ? { ...s, maxBookings: parseInt(max) || 1 } : s));
  };

  const addNewSlot = () => {
    if (!newSlotTime) return;
    setSlots([...slots, {
      id: Date.now(),
      time: newSlotTime,
      maxBookings: parseInt(newSlotMax) || 1,
      currentBookings: 0,
      enabled: true
    }]);
    setNewSlotTime('');
    setNewSlotMax('3');
    setShowAddSlot(false);
  };

  const deleteSlot = (id) => {
    setSlots(slots.filter(s => s.id !== id));
  };

  const totalSlots = slots.filter(s => s.enabled).length;
  const fullSlots = slots.filter(s => s.enabled && s.currentBookings >= s.maxBookings).length;
  const totalCapacity = slots.filter(s => s.enabled).reduce((sum, s) => sum + s.maxBookings, 0);
  const totalBooked = slots.reduce((sum, s) => sum + s.currentBookings, 0);

  return (
    <div className="page fade-in" style={{ paddingBottom: 80 }}>
      <div className="page-header">
        <h2>⏰ Slot Management</h2>
      </div>

      {/* Stats Strip */}
      <div style={{ padding: '0 20px 16px' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8
        }}>
          <div style={{ background: '#F5F5F5', borderRadius: 12, padding: '12px 8px', textAlign: 'center' }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#C59D5F' }}>{totalSlots}</div>
            <div style={{ fontSize: 10, color: '#888', fontWeight: 600 }}>Active Slots</div>
          </div>
          <div style={{ background: '#F5F5F5', borderRadius: 12, padding: '12px 8px', textAlign: 'center' }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#34C759' }}>{totalBooked}/{totalCapacity}</div>
            <div style={{ fontSize: 10, color: '#888', fontWeight: 600 }}>Booked</div>
          </div>
          <div style={{ background: '#F5F5F5', borderRadius: 12, padding: '12px 8px', textAlign: 'center' }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: fullSlots > 0 ? '#FF3B30' : '#34C759' }}>{fullSlots}</div>
            <div style={{ fontSize: 10, color: '#888', fontWeight: 600 }}>Full Slots</div>
          </div>
        </div>
      </div>

      {/* Date Picker */}
      <div style={{ padding: '0 0 16px' }}>
        <div style={{ display: 'flex', gap: 8, padding: '0 20px', overflowX: 'auto', scrollbarWidth: 'none' }}>
          {dates.map((d, i) => (
            <button key={i} onClick={() => setSelectedDate(i)} style={{
              minWidth: 52, padding: '10px 8px', borderRadius: 10,
              background: selectedDate === i ? 'linear-gradient(135deg, #C59D5F, #A8834A)' : 'white',
              color: selectedDate === i ? 'white' : '#1A1A1A',
              border: `1.5px solid ${selectedDate === i ? '#C59D5F' : '#E8E8E8'}`,
              cursor: 'pointer', textAlign: 'center', fontFamily: 'Inter, sans-serif'
            }}>
              <div style={{ fontSize: 10, fontWeight: 600, opacity: 0.8 }}>{d.day}</div>
              <div style={{ fontSize: 16, fontWeight: 800, marginTop: 2 }}>{d.date}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Slot List */}
      <div style={{ padding: '0 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700 }}>Time Slots</h3>
          <button onClick={() => setShowAddSlot(true)} style={{
            background: '#C59D5F', color: 'white', border: 'none',
            padding: '6px 14px', borderRadius: 8, fontSize: 12,
            fontWeight: 700, cursor: 'pointer', fontFamily: 'Inter, sans-serif'
          }}>+ Add Slot</button>
        </div>

        {/* Add New Slot Form */}
        {showAddSlot && (
          <div style={{ background: '#F5F5F5', borderRadius: 12, padding: 14, marginBottom: 12 }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
              <input type="time" value={newSlotTime} onChange={(e) => setNewSlotTime(e.target.value)}
                style={{ flex: 2, padding: '10px', border: '2px solid #E8E8E8', borderRadius: 8, fontSize: 13, outline: 'none', fontFamily: 'Inter, sans-serif' }} />
              <div style={{ flex: 1, position: 'relative' }}>
                <input type="number" value={newSlotMax} onChange={(e) => setNewSlotMax(e.target.value)} min="1" max="10"
                  style={{ width: '100%', padding: '10px', border: '2px solid #E8E8E8', borderRadius: 8, fontSize: 13, outline: 'none', textAlign: 'center', fontFamily: 'Inter, sans-serif' }} />
                <span style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', fontSize: 10, color: '#888' }}>max</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={addNewSlot}>Add Slot</button>
              <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={() => setShowAddSlot(false)}>Cancel</button>
            </div>
          </div>
        )}

        {/* Slot Cards */}
        {slots.map((slot) => {
          const isFull = slot.currentBookings >= slot.maxBookings;
          const percentage = slot.maxBookings > 0 ? (slot.currentBookings / slot.maxBookings) * 100 : 0;

          return (
            <div key={slot.id} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '14px 0',
              borderBottom: '1px solid #F5F5F5', opacity: slot.enabled ? 1 : 0.5
            }}>
              {/* Toggle */}
              <button onClick={() => toggleSlot(slot.id)} style={{
                width: 20, height: 20, borderRadius: 4,
                border: `2px solid ${slot.enabled ? '#C59D5F' : '#E8E8E8'}`,
                background: slot.enabled ? '#C59D5F' : 'white',
                color: 'white', fontSize: 11, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>{slot.enabled && '✓'}</button>

              {/* Time + Capacity Bar */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 14, fontWeight: 700 }}>{slot.time}</span>
                  {isFull && slot.enabled && (
                    <span style={{ fontSize: 9, fontWeight: 700, background: '#FF3B30', color: 'white', padding: '1px 6px', borderRadius: 4, textTransform: 'uppercase' }}>FULL</span>
                  )}
                </div>
                {/* Capacity Progress Bar */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ flex: 1, height: 6, borderRadius: 3, background: '#E8E8E8', overflow: 'hidden' }}>
                    <div style={{
                      width: `${percentage}%`, height: '100%', borderRadius: 3,
                      background: isFull ? '#FF3B30' : percentage > 60 ? '#FF9500' : '#34C759',
                      transition: 'width 0.3s ease'
                    }} />
                  </div>
                  <span style={{ fontSize: 11, color: '#888', fontWeight: 600, minWidth: 35 }}>
                    {slot.currentBookings}/{slot.maxBookings}
                  </span>
                </div>
              </div>

              {/* Max Bookings Input */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: 10, color: '#888' }}>Max:</span>
                <input type="number" min="1" max="10" value={slot.maxBookings}
                  onChange={(e) => updateMaxBookings(slot.id, e.target.value)}
                  style={{
                    width: 40, padding: '4px', border: '2px solid #E8E8E8',
                    borderRadius: 6, fontSize: 13, fontWeight: 700, textAlign: 'center',
                    outline: 'none', fontFamily: 'Inter, sans-serif'
                  }} />
              </div>

              {/* Delete */}
              <button onClick={() => deleteSlot(slot.id)} style={{
                width: 28, height: 28, borderRadius: 6, border: 'none',
                background: 'rgba(255,59,48,0.1)', color: '#FF3B30',
                fontSize: 12, cursor: 'pointer', display: 'flex',
                alignItems: 'center', justifyContent: 'center'
              }}>✕</button>
            </div>
          );
        })}
      </div>

      {/* Info Card */}
      <div style={{ padding: '16px 20px' }}>
        <div style={{
          background: 'rgba(0,122,255,0.04)', border: '1px solid rgba(0,122,255,0.12)',
          borderRadius: 12, padding: 14
        }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#007AFF', marginBottom: 4 }}>💡 How capacity works</p>
          <p style={{ fontSize: 12, color: '#888', lineHeight: 1.6 }}>
            Set <strong>Max bookings</strong> per slot — e.g., max 3 means 3 customers can book the same time.
            When all spots fill up, the slot auto-disables for new customers. Customers with full slots can
            still chat with you to negotiate.
          </p>
        </div>
      </div>
    </div>
  );
}
