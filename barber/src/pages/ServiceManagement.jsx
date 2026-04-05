import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { barberServices } from '../data/mockData';

export default function ServiceManagement() {
  const navigate = useNavigate();
  const [services, setServices] = useState(barberServices);
  const [showAdd, setShowAdd] = useState(false);
  const [newService, setNewService] = useState({ name: '', price: '', duration: '' });

  const addService = () => {
    if (!newService.name || !newService.price) return;
    setServices([...services, { id: `new-${Date.now()}`, name: newService.name, price: Number(newService.price), duration: Number(newService.duration) || 30 }]);
    setNewService({ name: '', price: '', duration: '' });
    setShowAdd(false);
  };

  const deleteService = (id) => {
    setServices(services.filter((s) => s.id !== id));
  };

  return (
    <div className="page fade-in">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>←</button>
        <h2 style={{ flex: 1 }}>My Services</h2>
        <button className="btn btn-sm btn-primary" onClick={() => setShowAdd(!showAdd)}>+ Add</button>
      </div>

      {/* Add Service Form */}
      {showAdd && (
        <div style={{ padding: '0 20px 16px', animation: 'slideUp 0.3s ease' }}>
          <div style={{ background: '#F5F5F5', borderRadius: 12, padding: 16 }}>
            <input className="input" placeholder="Service name" style={{ marginBottom: 8 }} value={newService.name} onChange={(e) => setNewService({ ...newService, name: e.target.value })} />
            <div style={{ display: 'flex', gap: 8 }}>
              <input className="input" placeholder="Price ₹" type="number" value={newService.price} onChange={(e) => setNewService({ ...newService, price: e.target.value })} />
              <input className="input" placeholder="Min" type="number" value={newService.duration} onChange={(e) => setNewService({ ...newService, duration: e.target.value })} />
            </div>
            <button className="btn btn-primary btn-block" style={{ marginTop: 10 }} onClick={addService}>Add Service</button>
          </div>
        </div>
      )}

      {/* Services List */}
      <div style={{ padding: '0 20px' }}>
        {services.map((s) => (
          <div key={s.id} className="service-manage-item">
            <div className="info">
              <h4>{s.name}</h4>
              <span>{s.duration} min</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="price">₹{s.price}</span>
              <button className="edit-btn">Edit</button>
              <button className="edit-btn" style={{ color: '#FF3B30' }} onClick={() => deleteService(s.id)}>✕</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
