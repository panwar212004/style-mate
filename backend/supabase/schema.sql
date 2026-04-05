-- StyleMate Database Schema (Updated)
-- Run this in Supabase SQL Editor

-- ============================================
-- 1. PROFILES (extends Supabase auth.users or standalone)
-- ============================================
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT,
  phone TEXT UNIQUE,
  email TEXT,
  role TEXT CHECK (role IN ('client', 'barber', 'admin')) DEFAULT 'client',
  avatar_url TEXT,
  is_blocked BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 2. BARBER PROFILES (with home visit + docs)
-- ============================================
CREATE TABLE IF NOT EXISTS barber_profiles (
  id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  experience INTEGER DEFAULT 0,
  bio TEXT,
  -- Documents
  id_document_url TEXT,
  certificate_url TEXT,
  -- Verification
  verification_status TEXT CHECK (verification_status IN ('pending', 'approved', 'rejected')) DEFAULT 'pending',
  rejection_reason TEXT,
  -- Service location
  home_visit BOOLEAN DEFAULT FALSE,
  shop_visit BOOLEAN DEFAULT FALSE,
  shop_address TEXT,
  -- Geolocation
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 3. SERVICES
-- ============================================
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  barber_id UUID REFERENCES barber_profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  duration_minutes INTEGER DEFAULT 30,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 4. ADDRESSES
-- ============================================
CREATE TABLE IF NOT EXISTS addresses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  label TEXT DEFAULT 'Home',
  address_line TEXT NOT NULL,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 5. SLOTS (with capacity management)
-- ============================================
CREATE TABLE IF NOT EXISTS slots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  barber_id UUID REFERENCES barber_profiles(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  max_bookings INTEGER DEFAULT 1,
  current_bookings INTEGER DEFAULT 0,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 6. BOOKINGS
-- ============================================
CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  barber_id UUID REFERENCES barber_profiles(id),
  slot_id UUID REFERENCES slots(id),
  status TEXT CHECK (status IN ('pending', 'accepted', 'on_the_way', 'completed', 'cancelled')) DEFAULT 'pending',
  total_amount NUMERIC(10,2) DEFAULT 0,
  payment_method TEXT CHECK (payment_method IN ('upi', 'cod')) DEFAULT 'cod',
  payment_status TEXT CHECK (payment_status IN ('pending', 'paid', 'failed')) DEFAULT 'pending',
  service_type TEXT CHECK (service_type IN ('home', 'shop')) DEFAULT 'shop',
  address_id UUID REFERENCES addresses(id),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 7. BOOKING SERVICES (junction table)
-- ============================================
CREATE TABLE IF NOT EXISTS booking_services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE,
  service_id UUID REFERENCES services(id),
  price NUMERIC(10,2) NOT NULL
);

-- ============================================
-- 8. REVIEWS
-- ============================================
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id),
  barber_id UUID REFERENCES barber_profiles(id),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 9. TRANSACTIONS
-- ============================================
CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES bookings(id),
  amount NUMERIC(10,2) NOT NULL,
  commission_amount NUMERIC(10,2) DEFAULT 0,
  barber_payout NUMERIC(10,2) DEFAULT 0,
  status TEXT CHECK (status IN ('pending', 'completed', 'withdrawn')) DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 10. CHAT MESSAGES (slot negotiation)
-- ============================================
CREATE TABLE IF NOT EXISTS chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID REFERENCES profiles(id),
  barber_id UUID REFERENCES barber_profiles(id),
  slot_id UUID REFERENCES slots(id),
  sender_name TEXT,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 11. SETTINGS
-- ============================================
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO settings (key, value) VALUES ('commission_percent', '20') ON CONFLICT DO NOTHING;
INSERT INTO settings (key, value) VALUES ('platform_fee', '15') ON CONFLICT DO NOTHING;
INSERT INTO settings (key, value) VALUES ('gst_percent', '5') ON CONFLICT DO NOTHING;

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE barber_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Profiles
CREATE POLICY "Public profiles" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users update own" ON profiles FOR UPDATE USING (true);
CREATE POLICY "Insert profiles" ON profiles FOR INSERT WITH CHECK (true);

-- Barber profiles
CREATE POLICY "Public barber read" ON barber_profiles FOR SELECT USING (true);
CREATE POLICY "Insert barber" ON barber_profiles FOR INSERT WITH CHECK (true);
CREATE POLICY "Update barber" ON barber_profiles FOR UPDATE USING (true);

-- Services
CREATE POLICY "Public services" ON services FOR SELECT USING (true);
CREATE POLICY "Insert services" ON services FOR INSERT WITH CHECK (true);

-- Slots
CREATE POLICY "Public slots" ON slots FOR SELECT USING (true);
CREATE POLICY "Manage slots" ON slots FOR ALL USING (true);

-- Bookings
CREATE POLICY "All bookings" ON bookings FOR ALL USING (true);

-- Booking services
CREATE POLICY "All booking services" ON booking_services FOR ALL USING (true);

-- Reviews
CREATE POLICY "Public reviews" ON reviews FOR ALL USING (true);

-- Transactions
CREATE POLICY "All transactions" ON transactions FOR ALL USING (true);

-- Chat
CREATE POLICY "All chat" ON chat_messages FOR ALL USING (true);

-- Settings
CREATE POLICY "Public settings" ON settings FOR SELECT USING (true);
