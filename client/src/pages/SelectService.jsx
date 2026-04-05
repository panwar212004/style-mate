import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockBarbers } from '../data/mockData';

export default function SelectService() {
  const { id } = useParams();
  const navigate = useNavigate();
  const barber = mockBarbers.find((b) => b.id === id);
  const [selected, setSelected] = useState([]);

  if (!barber) return null;

  const toggleService = (serviceId) => {
    setSelected((prev) =>
      prev.includes(serviceId)
        ? prev.filter((s) => s !== serviceId)
        : [...prev, serviceId]
    );
  };

  const selectedServices = barber.services.filter((s) => selected.includes(s.id));
  const total = selectedServices.reduce((sum, s) => sum + s.price, 0);

  return (
    <div className="page fade-in">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>←</button>
        <h2>Select Services</h2>
      </div>

      <div style={{ padding: '0 20px' }}>
        {barber.services.map((service) => (
          <label key={service.id} className="service-check">
            <input
              type="checkbox"
              checked={selected.includes(service.id)}
              onChange={() => toggleService(service.id)}
            />
            <div className="service-info">
              <h4>{service.name}</h4>
              <span>{service.duration} min</span>
            </div>
            <div className="service-price" style={{ fontWeight: 700, color: '#C59D5F' }}>
              ₹{service.price}
            </div>
          </label>
        ))}

        {selected.length > 0 && (
          <>
            <div className="service-total">
              <span>Total</span>
              <span className="amount">₹{total}</span>
            </div>
            <button
              className="btn btn-primary btn-block"
              onClick={() => {
                const serviceIds = selected.join(',');
                navigate(`/slot-booking/${id}?services=${serviceIds}&total=${total}`);
              }}
            >
              Continue
            </button>
          </>
        )}

        {selected.length === 0 && (
          <div style={{ textAlign: 'center', padding: 40, color: '#999', fontSize: 14 }}>
            Select at least one service to continue
          </div>
        )}
      </div>
    </div>
  );
}
