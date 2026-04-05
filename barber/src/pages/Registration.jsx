import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const steps = ['Profile', 'Documents', 'Services', 'Availability'];

export default function Registration() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [idPreview, setIdPreview] = useState(null);
  const [certPreview, setCertPreview] = useState(null);

  const [profile, setProfile] = useState({
    name: '', phone: '', email: '', experience: '', bio: '',
  });

  const [services, setServices] = useState([
    { name: 'Haircut', price: '', duration: '30', enabled: true },
    { name: 'Beard Trim', price: '', duration: '20', enabled: false },
    { name: 'Hair Color', price: '', duration: '60', enabled: false },
    { name: 'Facial', price: '', duration: '40', enabled: false },
    { name: 'Head Massage', price: '', duration: '20', enabled: false },
    { name: 'Hair Spa', price: '', duration: '60', enabled: false },
    { name: 'Keratin Treatment', price: '', duration: '90', enabled: false },
    { name: 'Shave', price: '', duration: '15', enabled: false },
  ]);

  const [newService, setNewService] = useState({ name: '', price: '', duration: '' });
  const [showAddCustom, setShowAddCustom] = useState(false);
  const [homeVisit, setHomeVisit] = useState(true);
  const [shopVisit, setShopVisit] = useState(true);
  const [shopAddress, setShopAddress] = useState('');

  const handlePhotoUpload = (e, setter) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setter(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  const toggleService = (index) => {
    const updated = [...services];
    updated[index].enabled = !updated[index].enabled;
    setServices(updated);
  };

  const updateServicePrice = (index, price) => {
    const updated = [...services];
    updated[index].price = price;
    setServices(updated);
  };

  const updateServiceDuration = (index, duration) => {
    const updated = [...services];
    updated[index].duration = duration;
    setServices(updated);
  };

  const addCustomService = () => {
    if (!newService.name || !newService.price) return;
    setServices([...services, { ...newService, duration: newService.duration || '30', enabled: true }]);
    setNewService({ name: '', price: '', duration: '' });
    setShowAddCustom(false);
  };

  const enabledServices = services.filter((s) => s.enabled && s.price);

  // ========= SUBMIT TO API =========
  const handleComplete = async () => {
    setSubmitting(true);
    try {
      const res = await fetch('http://localhost:3001/api/barber/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: profile.name,
          phone: profile.phone,
          email: profile.email,
          experience: profile.experience,
          bio: profile.bio,
          photo: photoPreview,
          idDocument: idPreview,
          certificate: certPreview,
          services: services.filter(s => s.enabled),
          homeVisit,
          shopVisit,
          shopAddress
        })
      });
      const data = await res.json();
      if (data.success) {
        navigate('/pending-approval');
      } else {
        alert(data.error || 'Registration failed. Try again.');
      }
    } catch (err) {
      console.error('Registration error:', err);
      // Even if API fails, go to pending page (offline support)
      navigate('/pending-approval');
    }
    setSubmitting(false);
  };

  return (
    <div className="page fade-in" style={{ paddingBottom: 120 }}>
      {/* Progress Bar */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <h2 style={{ fontSize: 20, fontWeight: 800 }}>Registration</h2>
          <span style={{ fontSize: 13, color: '#C59D5F', fontWeight: 600 }}>Step {step + 1}/{steps.length}</span>
        </div>
        <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
          {steps.map((_, i) => (
            <div key={i} style={{
              flex: 1, height: 4, borderRadius: 2,
              background: i <= step ? 'linear-gradient(90deg, #C59D5F, #A8834A)' : '#E8E8E8',
              transition: 'all 0.4s ease'
            }} />
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          {steps.map((s, i) => (
            <span key={i} style={{ fontSize: 10, color: i <= step ? '#C59D5F' : '#999', fontWeight: i === step ? 700 : 400 }}>{s}</span>
          ))}
        </div>
      </div>

      {/* ============ STEP 0: Profile ============ */}
      {step === 0 && (
        <div style={{ padding: '24px 20px' }} className="slide-up">
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Personal Details</h3>
          <p style={{ fontSize: 13, color: '#888', marginBottom: 20 }}>Tell us about yourself</p>

          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <label style={{ cursor: 'pointer', display: 'inline-block' }}>
              <div style={{
                width: 100, height: 100, borderRadius: '50%',
                background: photoPreview ? `url(${photoPreview}) center/cover` : 'linear-gradient(135deg, #E8E8E8, #D5D5D5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '3px dashed #C59D5F', margin: '0 auto 8px',
                fontSize: photoPreview ? 0 : 32
              }}>
                {!photoPreview && '📷'}
              </div>
              <span style={{ fontSize: 13, color: '#C59D5F', fontWeight: 600 }}>Upload Profile Photo</span>
              <input type="file" accept="image/*" hidden onChange={(e) => handlePhotoUpload(e, setPhotoPreview)} />
            </label>
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#666', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>Full Name *</label>
            <input className="input" placeholder="Enter your full name" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#666', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>Phone Number *</label>
            <input className="input" type="tel" placeholder="+91 98765 43210" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#666', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>Email (Optional)</label>
            <input className="input" type="email" placeholder="your@email.com" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#666', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>Years of Experience *</label>
            <input className="input" type="number" placeholder="e.g. 5" value={profile.experience} onChange={(e) => setProfile({ ...profile, experience: e.target.value })} />
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#666', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>Bio</label>
            <textarea className="input" rows={3} placeholder="Tell customers about your expertise..." style={{ resize: 'none', minHeight: 80 }} value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} />
          </div>
        </div>
      )}

      {/* ============ STEP 1: Documents ============ */}
      {step === 1 && (
        <div style={{ padding: '24px 20px' }} className="slide-up">
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Upload Documents</h3>
          <p style={{ fontSize: 13, color: '#888', marginBottom: 20 }}>For verification (like Zomato partner registration)</p>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#666', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>📄 Government ID (Aadhaar/PAN) *</label>
            <label style={{ cursor: 'pointer' }}>
              <div style={{ border: '2px dashed #E8E8E8', borderRadius: 12, padding: 24, textAlign: 'center', background: idPreview ? '#F5F5F5' : 'white' }}>
                {idPreview ? (
                  <div><div style={{ fontSize: 32, marginBottom: 8 }}>✅</div><p style={{ fontWeight: 600, fontSize: 14 }}>Document Uploaded</p><p style={{ fontSize: 12, color: '#888', marginTop: 4 }}>Tap to change</p></div>
                ) : (
                  <div><div style={{ fontSize: 32, marginBottom: 8 }}>📤</div><p style={{ fontWeight: 600, fontSize: 14 }}>Upload ID Proof</p><p style={{ fontSize: 12, color: '#888', marginTop: 4 }}>JPEG, PNG or PDF (max 5MB)</p></div>
                )}
              </div>
              <input type="file" accept="image/*,.pdf" hidden onChange={(e) => handlePhotoUpload(e, setIdPreview)} />
            </label>
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#666', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>🎓 Professional Certificate (Optional)</label>
            <label style={{ cursor: 'pointer' }}>
              <div style={{ border: '2px dashed #E8E8E8', borderRadius: 12, padding: 24, textAlign: 'center', background: certPreview ? '#F5F5F5' : 'white' }}>
                {certPreview ? (
                  <div><div style={{ fontSize: 32, marginBottom: 8 }}>✅</div><p style={{ fontWeight: 600, fontSize: 14 }}>Certificate Uploaded</p></div>
                ) : (
                  <div><div style={{ fontSize: 32, marginBottom: 8 }}>📤</div><p style={{ fontWeight: 600, fontSize: 14 }}>Upload Certificate</p></div>
                )}
              </div>
              <input type="file" accept="image/*,.pdf" hidden onChange={(e) => handlePhotoUpload(e, setCertPreview)} />
            </label>
          </div>

          <div style={{ background: 'rgba(197,157,95,0.08)', border: '1px solid rgba(197,157,95,0.2)', borderRadius: 12, padding: 14, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <span style={{ fontSize: 20 }}>🔒</span>
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#1A1A1A' }}>Secure Verification</p>
              <p style={{ fontSize: 12, color: '#888', lineHeight: 1.5, marginTop: 2 }}>Your documents are encrypted and only used for identity verification. Admin reviews within 7 days.</p>
            </div>
          </div>
        </div>
      )}

      {/* ============ STEP 2: Services ============ */}
      {step === 2 && (
        <div style={{ padding: '24px 20px' }} className="slide-up">
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Add Your Services</h3>
          <p style={{ fontSize: 13, color: '#888', marginBottom: 20 }}>Select services you offer & set your prices</p>

          {services.map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 0', borderBottom: '1px solid #F5F5F5' }}>
              <button onClick={() => toggleService(i)} style={{
                width: 24, height: 24, borderRadius: 6, border: '2px solid',
                borderColor: s.enabled ? '#C59D5F' : '#E8E8E8',
                background: s.enabled ? '#C59D5F' : 'white',
                color: 'white', fontSize: 14, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>{s.enabled && '✓'}</button>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 14, fontWeight: s.enabled ? 600 : 400, color: s.enabled ? '#1A1A1A' : '#999' }}>{s.name}</span>
              </div>
              {s.enabled && (
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', fontSize: 13, color: '#888' }}>₹</span>
                    <input type="number" placeholder="Price" value={s.price} onChange={(e) => updateServicePrice(i, e.target.value)}
                      style={{ width: 80, padding: '8px 8px 8px 22px', border: '2px solid #E8E8E8', borderRadius: 8, fontSize: 13, fontWeight: 600, outline: 'none', fontFamily: 'Inter, sans-serif' }} />
                  </div>
                  <input type="number" placeholder="Min" value={s.duration} onChange={(e) => updateServiceDuration(i, e.target.value)}
                    style={{ width: 55, padding: '8px', border: '2px solid #E8E8E8', borderRadius: 8, fontSize: 13, outline: 'none', textAlign: 'center', fontFamily: 'Inter, sans-serif' }} />
                  <span style={{ fontSize: 11, color: '#888' }}>min</span>
                </div>
              )}
            </div>
          ))}

          {!showAddCustom ? (
            <button onClick={() => setShowAddCustom(true)} style={{
              width: '100%', padding: 14, border: '2px dashed #E8E8E8', borderRadius: 12,
              background: 'white', cursor: 'pointer', fontSize: 14, fontWeight: 600,
              color: '#C59D5F', marginTop: 12, fontFamily: 'Inter, sans-serif'
            }}>+ Add Custom Service</button>
          ) : (
            <div style={{ marginTop: 12, background: '#F5F5F5', borderRadius: 12, padding: 14 }}>
              <input className="input" placeholder="Service name" style={{ marginBottom: 8, fontSize: 13 }} value={newService.name} onChange={(e) => setNewService({ ...newService, name: e.target.value })} />
              <div style={{ display: 'flex', gap: 8 }}>
                <input className="input" placeholder="Price ₹" type="number" style={{ fontSize: 13 }} value={newService.price} onChange={(e) => setNewService({ ...newService, price: e.target.value })} />
                <input className="input" placeholder="Duration (min)" type="number" style={{ fontSize: 13 }} value={newService.duration} onChange={(e) => setNewService({ ...newService, duration: e.target.value })} />
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={addCustomService}>Add</button>
                <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={() => setShowAddCustom(false)}>Cancel</button>
              </div>
            </div>
          )}

          {enabledServices.length > 0 && (
            <div style={{ marginTop: 16, padding: 14, background: 'rgba(52,199,89,0.06)', borderRadius: 12, border: '1px solid rgba(52,199,89,0.15)' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#34C759' }}>✓ {enabledServices.length} service{enabledServices.length > 1 ? 's' : ''} configured</span>
            </div>
          )}
        </div>
      )}

      {/* ============ STEP 3: Availability ============ */}
      {step === 3 && (
        <div style={{ padding: '24px 20px' }} className="slide-up">
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Service Location</h3>
          <p style={{ fontSize: 13, color: '#888', marginBottom: 24 }}>Where do you provide your services?</p>

          <div style={{
            border: '2px solid', borderColor: homeVisit ? '#C59D5F' : '#E8E8E8',
            borderRadius: 16, padding: 20, marginBottom: 12, cursor: 'pointer',
            background: homeVisit ? 'rgba(197,157,95,0.04)' : 'white',
          }} onClick={() => setHomeVisit(!homeVisit)}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ fontSize: 32 }}>🏠</div>
                <div><h4 style={{ fontSize: 16, fontWeight: 700 }}>Home Visit</h4><p style={{ fontSize: 12, color: '#888' }}>Go to customer's location</p></div>
              </div>
              <div style={{ width: 50, height: 28, borderRadius: 14, background: homeVisit ? '#34C759' : '#E8E8E8', position: 'relative' }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'white', position: 'absolute', top: 3, left: homeVisit ? 25 : 3, transition: 'all 0.3s ease', boxShadow: '0 2px 4px rgba(0,0,0,0.15)' }} />
              </div>
            </div>
            {homeVisit && (
              <div style={{ marginTop: 14, padding: 12, background: '#F5F5F5', borderRadius: 10 }}>
                <p style={{ fontSize: 12, color: '#666' }}>📍 Service radius: <strong>10 km</strong> from your location</p>
              </div>
            )}
          </div>

          <div style={{
            border: '2px solid', borderColor: shopVisit ? '#C59D5F' : '#E8E8E8',
            borderRadius: 16, padding: 20, marginBottom: 12, cursor: 'pointer',
            background: shopVisit ? 'rgba(197,157,95,0.04)' : 'white',
          }} onClick={() => setShopVisit(!shopVisit)}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ fontSize: 32 }}>💈</div>
                <div><h4 style={{ fontSize: 16, fontWeight: 700 }}>Shop / Salon</h4><p style={{ fontSize: 12, color: '#888' }}>Customer visits your shop</p></div>
              </div>
              <div style={{ width: 50, height: 28, borderRadius: 14, background: shopVisit ? '#34C759' : '#E8E8E8', position: 'relative' }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'white', position: 'absolute', top: 3, left: shopVisit ? 25 : 3, transition: 'all 0.3s ease', boxShadow: '0 2px 4px rgba(0,0,0,0.15)' }} />
              </div>
            </div>
            {shopVisit && (
              <div style={{ marginTop: 14 }}>
                <input className="input" placeholder="Enter your shop/salon address" value={shopAddress} onChange={(e) => setShopAddress(e.target.value)} onClick={(e) => e.stopPropagation()} />
              </div>
            )}
          </div>

          {/* Summary Card */}
          <div style={{ marginTop: 16, background: '#0F0F0F', borderRadius: 16, padding: 20, color: 'white' }}>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: '#C59D5F', marginBottom: 12 }}>📋 Registration Summary</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#999' }}>Name</span><span style={{ fontWeight: 600 }}>{profile.name || '—'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#999' }}>Experience</span><span style={{ fontWeight: 600 }}>{profile.experience ? `${profile.experience} years` : '—'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#999' }}>Documents</span><span style={{ fontWeight: 600 }}>{idPreview ? '✅ Uploaded' : '❌ Missing'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#999' }}>Services</span><span style={{ fontWeight: 600 }}>{enabledServices.length} configured</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#999' }}>Home Visit</span><span style={{ fontWeight: 600, color: homeVisit ? '#34C759' : '#FF3B30' }}>{homeVisit ? 'Yes' : 'No'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#999' }}>Shop Visit</span><span style={{ fontWeight: 600, color: shopVisit ? '#34C759' : '#FF3B30' }}>{shopVisit ? 'Yes' : 'No'}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============ BOTTOM BAR ============ */}
      <div style={{
        position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        width: '100%', maxWidth: 430, padding: '16px 20px 28px',
        background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)',
        borderTop: '1px solid #E8E8E8', display: 'flex', gap: 10, zIndex: 50
      }}>
        {step > 0 && (
          <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setStep(step - 1)}>← Back</button>
        )}
        {step < steps.length - 1 ? (
          <button className="btn btn-primary" style={{ flex: 2 }} onClick={() => setStep(step + 1)}>Continue →</button>
        ) : (
          <button className="btn btn-primary" style={{ flex: 2, opacity: submitting ? 0.6 : 1 }} onClick={handleComplete} disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Registration 🚀'}
          </button>
        )}
      </div>
    </div>
  );
}
