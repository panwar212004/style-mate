const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');

// ============================================
// POST /api/barber/register
// Barber submits registration (profile + docs + services + availability)
// ============================================
router.post('/register', async (req, res) => {
  try {
    const {
      name, phone, email, experience, bio,
      idDocument, certificate, photo,
      services, homeVisit, shopVisit, shopAddress
    } = req.body;

    // 1. Create profile
    const { data: profile, error: profileErr } = await supabase
      .from('profiles')
      .insert({
        name, phone, email, role: 'barber',
        avatar_url: photo || null
      })
      .select()
      .single();

    if (profileErr) throw profileErr;

    // 2. Create barber profile (pending by default)
    const { data: barberProfile, error: barberErr } = await supabase
      .from('barber_profiles')
      .insert({
        id: profile.id,
        experience: parseInt(experience) || 0,
        bio,
        id_document_url: idDocument || null,
        certificate_url: certificate || null,
        home_visit: homeVisit || false,
        shop_visit: shopVisit || false,
        shop_address: shopAddress || null,
        verification_status: 'pending'
      })
      .select()
      .single();

    if (barberErr) throw barberErr;

    // 3. Create services
    if (services && services.length > 0) {
      const serviceRows = services
        .filter(s => s.enabled && s.price)
        .map(s => ({
          barber_id: profile.id,
          name: s.name,
          price: parseFloat(s.price),
          duration_minutes: parseInt(s.duration) || 30
        }));

      if (serviceRows.length > 0) {
        const { error: svcErr } = await supabase
          .from('services')
          .insert(serviceRows);
        if (svcErr) throw svcErr;
      }
    }

    res.json({
      success: true,
      message: 'Registration submitted! We will review and get back within 7 days.',
      barber_id: profile.id,
      status: 'pending'
    });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ============================================
// GET /api/barber/status/:phone
// Check approval status by phone
// ============================================
router.get('/status/:phone', async (req, res) => {
  try {
    const { phone } = req.params;
    const { data: profile } = await supabase
      .from('profiles')
      .select('id, name')
      .eq('phone', phone)
      .eq('role', 'barber')
      .single();

    if (!profile) return res.json({ status: 'not_found' });

    const { data: barber } = await supabase
      .from('barber_profiles')
      .select('verification_status, rejection_reason')
      .eq('id', profile.id)
      .single();

    res.json({
      id: profile.id,
      name: profile.name,
      status: barber?.verification_status || 'pending',
      rejection_reason: barber?.rejection_reason || null
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================
// GET /api/barber/profile/:id
// Get full barber profile with services
// ============================================
router.get('/profile/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', id)
      .single();

    const { data: barber } = await supabase
      .from('barber_profiles')
      .select('*')
      .eq('id', id)
      .single();

    const { data: services } = await supabase
      .from('services')
      .select('*')
      .eq('barber_id', id);

    res.json({ ...profile, ...barber, services: services || [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================
// POST /api/barber/slots
// Create slots with max_bookings capacity
// ============================================
router.post('/slots', async (req, res) => {
  try {
    const { barber_id, slots } = req.body;
    // slots = [{ date, start_time, end_time, max_bookings }]

    const slotRows = slots.map(s => ({
      barber_id,
      date: s.date,
      start_time: s.start_time,
      end_time: s.end_time,
      max_bookings: s.max_bookings || 1,
      current_bookings: 0,
      is_available: true
    }));

    const { data, error } = await supabase
      .from('slots')
      .insert(slotRows)
      .select();

    if (error) throw error;

    res.json({ success: true, slots: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================
// PUT /api/barber/slots/:id
// Update slot capacity
// ============================================
router.put('/slots/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { max_bookings, is_available } = req.body;

    const updates = {};
    if (max_bookings !== undefined) updates.max_bookings = max_bookings;
    if (is_available !== undefined) updates.is_available = is_available;

    const { data, error } = await supabase
      .from('slots')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    res.json({ success: true, slot: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================
// GET /api/barber/slots/:barberId
// Get all slots for a barber
// ============================================
router.get('/slots/:barberId', async (req, res) => {
  try {
    const { barberId } = req.params;
    const { date } = req.query;

    let query = supabase
      .from('slots')
      .select('*')
      .eq('barber_id', barberId)
      .order('date', { ascending: true })
      .order('start_time', { ascending: true });

    if (date) query = query.eq('date', date);

    const { data, error } = await query;
    if (error) throw error;

    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================
// GET /api/barber/earnings/:id
// Get earnings for a barber
// ============================================
router.get('/earnings/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data: transactions } = await supabase
      .from('transactions')
      .select('*')
      .eq('booking_id', id);

    const { data: bookings } = await supabase
      .from('bookings')
      .select('*, booking_services(*)')
      .eq('barber_id', id)
      .eq('status', 'completed');

    const totalEarnings = bookings?.reduce((sum, b) => sum + parseFloat(b.total_amount || 0), 0) || 0;

    res.json({
      total_earnings: totalEarnings,
      total_bookings: bookings?.length || 0,
      transactions: transactions || [],
      bookings: bookings || []
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
