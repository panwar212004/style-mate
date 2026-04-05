const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');

// ============================================
// GET /api/client/barbers
// List approved barbers (location based)
// ============================================
router.get('/barbers', async (req, res) => {
  try {
    // Get all approved barber profiles
    const { data: barbers, error } = await supabase
      .from('barber_profiles')
      .select(`
        *,
        profiles:id (name, phone, avatar_url),
        services (id, name, price, duration_minutes)
      `)
      .eq('verification_status', 'approved')
      .eq('is_available', true);

    if (error) throw error;

    // Transform to client-friendly format
    const formatted = (barbers || []).map(b => ({
      id: b.id,
      name: b.profiles?.name || 'Barber',
      phone: b.profiles?.phone,
      avatar: b.profiles?.avatar_url || '💈',
      rating: 4.5, // TODO: calculate from reviews
      reviews: 0,
      experience: b.experience || 0,
      bio: b.bio || '',
      distance: '2.0 km', // TODO: calculate from lat/lng
      deliveryTime: '25 min',
      homeVisit: b.home_visit || false,
      shopVisit: b.shop_visit || false,
      shopAddress: b.shop_address || '',
      tags: [
        ...(b.home_visit ? ['Home Visit'] : []),
        ...(b.experience >= 5 ? ['Experienced'] : []),
      ],
      services: (b.services || []).map(s => ({
        id: s.id,
        name: s.name,
        price: parseFloat(s.price),
        duration: s.duration_minutes,
        category: 'General',
        popular: false
      }))
    }));

    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================
// GET /api/client/barber/:id
// Get single barber with full menu
// ============================================
router.get('/barber/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data: barber } = await supabase
      .from('barber_profiles')
      .select(`
        *,
        profiles:id (name, phone, avatar_url),
        services (id, name, price, duration_minutes)
      `)
      .eq('id', id)
      .single();

    if (!barber) return res.status(404).json({ error: 'Barber not found' });

    // Get average rating
    const { data: reviews } = await supabase
      .from('reviews')
      .select('rating')
      .eq('barber_id', id);

    const avgRating = reviews?.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : 4.5;

    res.json({
      id: barber.id,
      name: barber.profiles?.name || 'Barber',
      avatar: barber.profiles?.avatar_url || '💈',
      rating: parseFloat(avgRating),
      reviews: reviews?.length || 0,
      experience: barber.experience || 0,
      bio: barber.bio || '',
      homeVisit: barber.home_visit || false,
      shopVisit: barber.shop_visit || false,
      shopAddress: barber.shop_address || '',
      tags: [
        ...(barber.home_visit ? ['Home Visit'] : []),
        ...(barber.experience >= 5 ? ['Experienced'] : []),
      ],
      services: (barber.services || []).map(s => ({
        id: s.id,
        name: s.name,
        price: parseFloat(s.price),
        duration: s.duration_minutes,
        category: 'General',
        popular: false
      }))
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================
// GET /api/client/slots/:barberId?date=
// Get available slots with live capacity
// ============================================
router.get('/slots/:barberId', async (req, res) => {
  try {
    const { barberId } = req.params;
    const { date } = req.query;

    let query = supabase
      .from('slots')
      .select('*')
      .eq('barber_id', barberId)
      .eq('is_available', true)
      .order('start_time', { ascending: true });

    if (date) query = query.eq('date', date);

    const { data: slots, error } = await query;
    if (error) throw error;

    // Format with availability info
    const formatted = (slots || []).map(s => ({
      id: s.id,
      date: s.date,
      time: s.start_time,
      endTime: s.end_time,
      maxBookings: s.max_bookings || 1,
      currentBookings: s.current_bookings || 0,
      spotsLeft: (s.max_bookings || 1) - (s.current_bookings || 0),
      isFull: (s.current_bookings || 0) >= (s.max_bookings || 1),
      isAvailable: s.is_available && (s.current_bookings || 0) < (s.max_bookings || 1)
    }));

    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================
// POST /api/client/booking
// Create booking — auto-checks capacity, disables if full
// ============================================
router.post('/booking', async (req, res) => {
  try {
    const {
      user_phone, barber_id, slot_id,
      services, total_amount,
      payment_method, service_type, address
    } = req.body;

    // 1. Check slot capacity
    const { data: slot } = await supabase
      .from('slots')
      .select('*')
      .eq('id', slot_id)
      .single();

    if (!slot) return res.status(404).json({ error: 'Slot not found' });
    if (slot.current_bookings >= slot.max_bookings) {
      return res.status(400).json({
        error: 'Slot is full',
        message: 'This time slot is fully booked. Chat with barber to negotiate.',
        isFull: true
      });
    }

    // 2. Find or create user profile
    let { data: user } = await supabase
      .from('profiles')
      .select('id')
      .eq('phone', user_phone)
      .single();

    if (!user) {
      const { data: newUser } = await supabase
        .from('profiles')
        .insert({ phone: user_phone, role: 'client' })
        .select()
        .single();
      user = newUser;
    }

    // 3. Save address if home visit
    let address_id = null;
    if (service_type === 'home' && address) {
      const { data: addr } = await supabase
        .from('addresses')
        .insert({
          user_id: user.id,
          label: 'Home',
          address_line: address
        })
        .select()
        .single();
      address_id = addr?.id;
    }

    // 4. Create booking
    const { data: booking, error: bookErr } = await supabase
      .from('bookings')
      .insert({
        user_id: user.id,
        barber_id,
        slot_id,
        total_amount: parseFloat(total_amount),
        payment_method: payment_method || 'cod',
        address_id,
        status: 'pending'
      })
      .select()
      .single();

    if (bookErr) throw bookErr;

    // 5. Create booking_services
    if (services && services.length > 0) {
      const svcRows = services.map(s => ({
        booking_id: booking.id,
        service_id: s.id,
        price: parseFloat(s.price)
      }));
      await supabase.from('booking_services').insert(svcRows);
    }

    // 6. Increment slot bookings + disable if full
    const newCount = (slot.current_bookings || 0) + 1;
    await supabase
      .from('slots')
      .update({
        current_bookings: newCount,
        is_available: newCount < slot.max_bookings
      })
      .eq('id', slot_id);

    // 7. Create transaction
    const commission = parseFloat(total_amount) * 0.20;
    await supabase.from('transactions').insert({
      booking_id: booking.id,
      amount: parseFloat(total_amount),
      commission_amount: commission,
      barber_payout: parseFloat(total_amount) - commission,
      status: 'pending'
    });

    res.json({
      success: true,
      booking_id: booking.id,
      message: 'Booking confirmed!',
      spotsLeft: slot.max_bookings - newCount
    });
  } catch (err) {
    console.error('Booking error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ============================================
// POST /api/client/chat
// Send chat message to barber for slot negotiation
// ============================================
router.post('/chat', async (req, res) => {
  try {
    const { sender_phone, barber_id, message, slot_id } = req.body;

    // Find sender
    let { data: sender } = await supabase
      .from('profiles')
      .select('id, name')
      .eq('phone', sender_phone)
      .single();

    const { data, error } = await supabase
      .from('chat_messages')
      .insert({
        sender_id: sender?.id || null,
        barber_id,
        slot_id: slot_id || null,
        message,
        sender_name: sender?.name || sender_phone,
        is_read: false
      })
      .select()
      .single();

    if (error) throw error;
    res.json({ success: true, message: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================
// GET /api/client/chat/:barberId
// Get chat messages with a barber
// ============================================
router.get('/chat/:barberId', async (req, res) => {
  try {
    const { barberId } = req.params;
    const { sender_phone } = req.query;

    let { data: sender } = await supabase
      .from('profiles')
      .select('id')
      .eq('phone', sender_phone)
      .single();

    const { data, error } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('barber_id', barberId)
      .or(`sender_id.eq.${sender?.id},sender_id.eq.${barberId}`)
      .order('created_at', { ascending: true });

    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
