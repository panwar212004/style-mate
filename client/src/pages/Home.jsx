import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockBarbers, categories } from '../data/mockData';

export default function Home() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = mockBarbers.filter((b) => {
    const matchSearch = b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.services.some((s) => s.name.toLowerCase().includes(search.toLowerCase()));
    return matchSearch;
  });

  return (
    <div className="page fade-in" style={{ paddingBottom: 80 }}>
      {/* Location Header */}
      <div style={{ padding: '16px 20px 8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
          <span style={{ fontSize: 14 }}>📍</span>
          <span style={{ fontSize: 14, fontWeight: 700 }}>Connaught Place</span>
          <span style={{ fontSize: 12, color: '#888' }}>, New Delhi</span>
          <span style={{ fontSize: 12, color: '#C59D5F', marginLeft: 4, cursor: 'pointer' }}>Change ▾</span>
        </div>
        <h1 style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.2 }}>
          Find your <span style={{ color: '#C59D5F' }}>Stylist</span>
        </h1>
      </div>

      {/* Search */}
      <div style={{ padding: '8px 20px 12px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          background: '#F5F5F5', borderRadius: 12, padding: '12px 16px'
        }}>
          <span style={{ fontSize: 16, color: '#999' }}>🔍</span>
          <input
            placeholder="Search barbers, services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              border: 'none', background: 'transparent', flex: 1,
              fontSize: 14, outline: 'none', fontFamily: 'Inter, sans-serif'
            }}
          />
        </div>
      </div>

      {/* Categories */}
      <div style={{ padding: '0 0 12px' }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, padding: '0 20px', marginBottom: 10 }}>Categories</h3>
        <div style={{
          display: 'flex', gap: 8, padding: '0 20px',
          overflowX: 'auto', scrollbarWidth: 'none'
        }}>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              style={{
                padding: '8px 16px', borderRadius: 20,
                background: activeCategory === c.id ? '#C59D5F' : 'white',
                color: activeCategory === c.id ? 'white' : '#666',
                border: `1.5px solid ${activeCategory === c.id ? '#C59D5F' : '#E8E8E8'}`,
                fontSize: 13, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
                fontFamily: 'Inter, sans-serif', transition: 'all 0.2s ease'
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Barber Cards — Zomato Style */}
      <div style={{ padding: '0 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700 }}>Nearby Barbers</h3>
          <span style={{ fontSize: 13, color: '#C59D5F', cursor: 'pointer' }}>See All</span>
        </div>

        {filtered.map((barber) => (
          <div
            key={barber.id}
            onClick={() => navigate(`/barber/${barber.id}`)}
            style={{
              background: 'white', borderRadius: 16, marginBottom: 16,
              boxShadow: '0 2px 12px rgba(0,0,0,0.06)', overflow: 'hidden',
              cursor: 'pointer', transition: 'all 0.3s ease'
            }}
          >
            {/* Card Image */}
            <div style={{
              height: 140, background: 'linear-gradient(135deg, #E8E8E8, #D5D5D5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 48, position: 'relative'
            }}>
              {barber.avatar}

              {/* Rating Badge */}
              <div style={{
                position: 'absolute', bottom: 8, left: 12,
                background: barber.rating >= 4.5 ? '#34C759' : barber.rating >= 4 ? '#C59D5F' : '#888',
                color: 'white', padding: '3px 8px', borderRadius: 6,
                fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 3
              }}>
                ⭐ {barber.rating}
              </div>

              {/* Home Visit Badge */}
              {barber.homeVisit && (
                <div style={{
                  position: 'absolute', top: 8, right: 8,
                  background: 'rgba(0,122,255,0.9)', color: 'white',
                  padding: '3px 8px', borderRadius: 6,
                  fontSize: 10, fontWeight: 700, textTransform: 'uppercase'
                }}>
                  🏠 Home Visit
                </div>
              )}
            </div>

            {/* Card Content */}
            <div style={{ padding: '12px 14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>{barber.name}</h3>
                <span style={{ fontSize: 12, color: '#888' }}>📍 {barber.distance}</span>
              </div>

              {/* Services Preview */}
              <div style={{
                display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap'
              }}>
                {barber.services.slice(0, 3).map((s) => (
                  <span key={s.id} style={{
                    padding: '3px 8px', fontSize: 11, fontWeight: 500,
                    background: '#F5F5F5', borderRadius: 6, color: '#666'
                  }}>
                    {s.name} ₹{s.price}
                  </span>
                ))}
                {barber.services.length > 3 && (
                  <span style={{ padding: '3px 8px', fontSize: 11, fontWeight: 600, color: '#C59D5F' }}>
                    +{barber.services.length - 3} more
                  </span>
                )}
              </div>

              {/* Bottom Strip */}
              <div style={{
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', marginTop: 10, paddingTop: 10,
                borderTop: '1px solid #F5F5F5'
              }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#C59D5F' }}>
                  From ₹{Math.min(...barber.services.map((s) => s.price))}
                </span>
                <button
                  onClick={(e) => { e.stopPropagation(); navigate(`/barber/${barber.id}`); }}
                  style={{
                    background: '#C59D5F', color: 'white', border: 'none',
                    padding: '8px 16px', borderRadius: 8, fontSize: 12,
                    fontWeight: 700, cursor: 'pointer', fontFamily: 'Inter, sans-serif'
                  }}
                >
                  View Menu →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
