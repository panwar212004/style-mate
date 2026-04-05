const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');

// ============================================
// GET /api/admin/dashboard
// Dashboard stats
// ============================================
router.get('/dashboard', async (req, res) => {
  try {
    const { count: totalBarbers } = await supabase
      .from('barber_profiles')
      .select('*', { count: 'exact', head: true });

    const { count: pendingBarbers } = await supabase
      .from('barber_profiles')
      .select('*', { count: 'exact', head: true })
      .eq('verification_status', 'pending');

    const { count: approvedBarbers } = await supabase
      .from('barber_profiles')
      .select('*', { count: 'exact', head: true })
      .eq('verification_status', 'approved');

    const { count: totalBookings } = await supabase
      .from('bookings')
      .select('*', { count: 'exact', head: true });

    const { count: totalClients } = await supabase
      .from('profiles')
      .select('*', { count: 'exact', head: true })
      .eq('role', 'client');

    const { data: transactions } = await supabase
      .from('transactions')
      .select('amount, commission_amount');

    const totalRevenue = transactions?.reduce((s, t) => s + parseFloat(t.amount || 0), 0) || 0;
    const totalCommission = transactions?.reduce((s, t) => s + parseFloat(t.commission_amount || 0), 0) || 0;

    res.json({
      totalBarbers: totalBarbers || 0,
      pendingBarbers: pendingBarbers || 0,
      approvedBarbers: approvedBarbers || 0,
      totalBookings: totalBookings || 0,
      totalClients: totalClients || 0,
      totalRevenue,
      totalCommission
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================
// GET /api/admin/registrations
// List pending barber registrations
// ============================================
router.get('/registrations', async (req, res) => {
  try {
    const { status } = req.query;

    let query = supabase
      .from('barber_profiles')
      .select(`
        *,
        profiles:id (name, phone, email, avatar_url),
        services (id, name, price, duration_minutes)
      `)
      .order('created_at', { ascending: false });

    if (status) {
      query = query.eq('verification_status', status);
    }

    const { data, error } = await query;
    if (error) throw error;

    const formatted = (data || []).map(b => ({
      id: b.id,
      name: b.profiles?.name || 'Unknown',
      phone: b.profiles?.phone || '',
      email: b.profiles?.email || '',
      avatar: b.profiles?.avatar_url || null,
      experience: b.experience,
      bio: b.bio,
      idDocument: b.id_document_url,
      certificate: b.certificate_url,
      homeVisit: b.home_visit,
      shopVisit: b.shop_visit,
      shopAddress: b.shop_address,
      status: b.verification_status,
      rejectionReason: b.rejection_reason,
      services: b.services || [],
      createdAt: b.created_at
    }));

    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================
// PUT /api/admin/barber/:id/approve
// Approve a barber registration
// ============================================
router.put('/barber/:id/approve', async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('barber_profiles')
      .update({
        verification_status: 'approved',
        rejection_reason: null,
        is_available: true
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    res.json({ success: true, message: 'Barber approved successfully', barber: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================
// PUT /api/admin/barber/:id/reject
// Reject a barber registration
// ============================================
router.put('/barber/:id/reject', async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const { data, error } = await supabase
      .from('barber_profiles')
      .update({
        verification_status: 'rejected',
        rejection_reason: reason || 'Documents verification failed',
        is_available: false
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    res.json({ success: true, message: 'Barber rejected', barber: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================
// GET /api/admin/bookings
// All bookings with details
// ============================================
router.get('/bookings', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('bookings')
      .select(`
        *,
        profiles:user_id (name, phone),
        barber_profiles:barber_id (
          profiles:id (name)
        ),
        slots (date, start_time),
        booking_services (
          services:service_id (name, price)
        )
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================
// GET /api/admin/users
// All client users
// ============================================
router.get('/users', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('role', 'client')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================
// PUT /api/admin/user/:id/block
// Block/unblock a user
// ============================================
router.put('/user/:id/block', async (req, res) => {
  try {
    const { id } = req.params;
    const { blocked } = req.body;

    const { data, error } = await supabase
      .from('profiles')
      .update({ is_blocked: blocked })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    res.json({ success: true, user: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
