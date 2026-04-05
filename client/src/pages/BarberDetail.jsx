import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockBarbers } from '../data/mockData';

export default function BarberDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const barber = mockBarbers.find((b) => b.id === id) || mockBarbers[0];
  const [cart, setCart] = useState([]);

  const addToCart = (service) => {
    if (cart.find((c) => c.id === service.id)) return;
    setCart([...cart, service]);
  };

  const removeFromCart = (serviceId) => {
    setCart(cart.filter((c) => c.id !== serviceId));
  };

  const isInCart = (serviceId) => cart.some((c) => c.id === serviceId);
  const cartTotal = cart.reduce((sum, s) => sum + s.price, 0);
  const cartDuration = cart.reduce((sum, s) => sum + s.duration, 0);

  // Group services by category
  const grouped = {};
  barber.services.forEach((s) => {
    if (!grouped[s.category]) grouped[s.category] = [];
    grouped[s.category].push(s);
  });

  const popularServices = barber.services.filter((s) => s.popular);

  return (
    <div className="page fade-in" style={{ paddingBottom: cart.length > 0 ? 140 : 20 }}>
      {/* Hero Header */}
      <div style={{ position: 'relative' }}>
        <div style={{
          height: 180, background: 'linear-gradient(135deg, #0F0F0F, #2A2A2A)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60
        }}>
          {barber.avatar}
        </div>
        <button onClick={() => navigate(-1)} style={{
          position: 'absolute', top: 16, left: 16, width: 36, height: 36,
          borderRadius: '50%', background: 'rgba(0,0,0,0.5)', border: 'none',
          color: 'white', fontSize: 18, cursor: 'pointer', display: 'flex',
          alignItems: 'center', justifyContent: 'center'
        }}>←</button>
      </div>

      {/* Barber Info */}
      <div style={{ padding: '16px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800 }}>{barber.name}</h1>
            <p style={{ fontSize: 13, color: '#888', margin: '4px 0' }}>
              {barber.experience} years experience • {barber.distance}
            </p>
          </div>
          <div style={{
            background: barber.rating >= 4.5 ? '#34C759' : '#C59D5F', color: 'white',
            padding: '6px 10px', borderRadius: 8, fontSize: 14, fontWeight: 700,
            display: 'flex', alignItems: 'center', gap: 4
          }}>
            ⭐ {barber.rating}
          </div>
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
          {barber.tags.map((tag, i) => (
            <span key={i} style={{
              padding: '4px 10px', borderRadius: 12, fontSize: 11, fontWeight: 600,
              background: tag === 'Home Visit' ? 'rgba(0,122,255,0.1)' :
                tag === 'Top Rated' ? 'rgba(52,199,89,0.1)' :
                tag === 'Premium' ? 'rgba(197,157,95,0.1)' : 'rgba(0,0,0,0.05)',
              color: tag === 'Home Visit' ? '#007AFF' :
                tag === 'Top Rated' ? '#34C759' :
                tag === 'Premium' ? '#C59D5F' : '#666'
            }}>
              {tag}
            </span>
          ))}
        </div>

        {/* Delivery Info Strip */}
        <div style={{
          display: 'flex', gap: 16, padding: '12px 0', marginTop: 8,
          borderTop: '1px solid #F5F5F5', borderBottom: '1px solid #F5F5F5'
        }}>
          {barber.homeVisit && (
            <div style={{ fontSize: 12, color: '#666' }}>
              🏠 <strong>Home Visit</strong> • {barber.deliveryTime}
            </div>
          )}
          {barber.shopVisit && (
            <div style={{ fontSize: 12, color: '#666' }}>
              💈 <strong>At Shop</strong>
            </div>
          )}
          <div style={{ fontSize: 12, color: '#888', marginLeft: 'auto' }}>
            {barber.reviews} reviews
          </div>
        </div>
      </div>

      {/* ============ POPULAR / RECOMMENDED ============ */}
      {popularServices.length > 0 && (
        <div style={{ padding: '0 20px 16px' }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
            🔥 Most Popular
          </h3>
          {popularServices.map((s) => (
            <ServiceRow key={s.id} service={s} isInCart={isInCart(s.id)} onAdd={() => addToCart(s)} onRemove={() => removeFromCart(s.id)} />
          ))}
        </div>
      )}

      {/* ============ SERVICE MENU (Categorized) ============ */}
      <div style={{ padding: '0 20px' }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>📋 Full Menu</h3>
        <p style={{ fontSize: 12, color: '#888', marginBottom: 16 }}>Select services to add to cart</p>

        {Object.entries(grouped).map(([category, items]) => (
          <div key={category} style={{ marginBottom: 16 }}>
            <h4 style={{
              fontSize: 12, fontWeight: 700, color: '#999', textTransform: 'uppercase',
              letterSpacing: 0.5, marginBottom: 10, paddingBottom: 6,
              borderBottom: '1px solid #F5F5F5'
            }}>
              {category}
            </h4>
            {items.map((s) => (
              <ServiceRow key={s.id} service={s} isInCart={isInCart(s.id)} onAdd={() => addToCart(s)} onRemove={() => removeFromCart(s.id)} />
            ))}
          </div>
        ))}
      </div>

      {/* ============ CART BOTTOM BAR (Zomato-style) ============ */}
      {cart.length > 0 && (
        <div style={{
          position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
          width: '100%', maxWidth: 430, zIndex: 100,
          animation: 'slideUp 0.3s ease'
        }}>
          <div style={{
            margin: '0 16px 20px', borderRadius: 16,
            background: 'linear-gradient(135deg, #1A1A1A, #0F0F0F)',
            padding: '14px 18px', display: 'flex', alignItems: 'center',
            justifyContent: 'space-between', boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
          }}>
            <div>
              <div style={{ color: 'white', fontSize: 15, fontWeight: 700 }}>
                {cart.length} item{cart.length > 1 ? 's' : ''} • ₹{cartTotal}
              </div>
              <div style={{ color: '#999', fontSize: 11, marginTop: 2 }}>
                Total: {cartDuration} min
              </div>
            </div>
            <button
              onClick={() => navigate('/slot', { state: { barber, cart, cartTotal, cartDuration } })}
              style={{
                background: 'linear-gradient(135deg, #C59D5F, #A8834A)',
                color: 'white', border: 'none', padding: '12px 24px',
                borderRadius: 12, fontSize: 14, fontWeight: 700,
                cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                display: 'flex', alignItems: 'center', gap: 6
              }}
            >
              Book Now →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ServiceRow({ service, isInCart, onAdd, onRemove }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 0', borderBottom: '1px solid rgba(0,0,0,0.04)'
    }}>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 14, fontWeight: 600 }}>{service.name}</span>
          {service.popular && (
            <span style={{
              fontSize: 9, fontWeight: 700, background: '#FF9500', color: 'white',
              padding: '1px 5px', borderRadius: 4, textTransform: 'uppercase'
            }}>
              POPULAR
            </span>
          )}
        </div>
        <div style={{ fontSize: 12, color: '#888', marginTop: 3 }}>
          {service.duration} min
        </div>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#C59D5F', marginTop: 2 }}>
          ₹{service.price}
        </div>
      </div>

      {isInCart ? (
        <button onClick={onRemove} style={{
          background: 'rgba(255,59,48,0.1)', color: '#FF3B30', border: '2px solid #FF3B30',
          borderRadius: 8, padding: '8px 16px', fontSize: 12, fontWeight: 700,
          cursor: 'pointer', fontFamily: 'Inter, sans-serif',
          transition: 'all 0.2s ease'
        }}>
          ✕ Remove
        </button>
      ) : (
        <button onClick={onAdd} style={{
          background: 'white', color: '#34C759', border: '2px solid #34C759',
          borderRadius: 8, padding: '8px 16px', fontSize: 12, fontWeight: 700,
          cursor: 'pointer', fontFamily: 'Inter, sans-serif',
          transition: 'all 0.2s ease'
        }}>
          + ADD
        </button>
      )}
    </div>
  );
}
