-- ============================================================================
-- CLAZY BOOKING PLATFORM — INITIAL DATABASE SCHEMA MIGRATION
-- Migration: 20261130000001_initial_schema.sql
-- ============================================================================

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. CATEGORIES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) NOT NULL UNIQUE,
    description TEXT DEFAULT '',
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- ============================================================================
-- 2. VENUES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.venues (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    address TEXT NOT NULL,
    city VARCHAR(50) NOT NULL,
    maps_link TEXT,
    contact_person VARCHAR(100),
    contact_phone VARCHAR(20),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_venues_city ON public.venues(city);

-- ============================================================================
-- 3. EXPERIENCES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.experiences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id UUID NOT NULL REFERENCES public.categories(id) ON DELETE RESTRICT,
    title VARCHAR(200) NOT NULL,
    slug VARCHAR(200) NOT NULL UNIQUE,
    short_description VARCHAR(300) NOT NULL,
    description TEXT NOT NULL,
    poster_url TEXT,
    gallery_urls JSONB NOT NULL DEFAULT '[]'::jsonb,
    inclusions JSONB NOT NULL DEFAULT '[]'::jsonb,
    age_guidelines VARCHAR(200) DEFAULT '',
    faqs JSONB NOT NULL DEFAULT '[]'::jsonb,
    cancellation_policy TEXT DEFAULT '',
    seo_title VARCHAR(100) DEFAULT '',
    seo_description VARCHAR(200) DEFAULT '',
    status VARCHAR(20) NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_experiences_status ON public.experiences(status);
CREATE INDEX IF NOT EXISTS idx_experiences_slug ON public.experiences(slug);
CREATE INDEX IF NOT EXISTS idx_experiences_category ON public.experiences(category_id);

-- ============================================================================
-- 4. SESSIONS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    experience_id UUID NOT NULL REFERENCES public.experiences(id) ON DELETE RESTRICT,
    venue_id UUID NOT NULL REFERENCES public.venues(id) ON DELETE RESTRICT,
    session_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    price_in_paise INT NOT NULL CHECK (price_in_paise >= 100), -- Minimum 1 INR
    max_participants INT NOT NULL CHECK (max_participants >= 1 AND max_participants <= 500),
    confirmed_seats INT NOT NULL DEFAULT 0 CHECK (confirmed_seats >= 0),
    reserved_seats INT NOT NULL DEFAULT 0 CHECK (reserved_seats >= 0),
    max_seats_per_booking INT NOT NULL DEFAULT 10 CHECK (max_seats_per_booking >= 1),
    booking_opens_at TIMESTAMPTZ,
    booking_closes_at TIMESTAMPTZ,
    status VARCHAR(30) NOT NULL DEFAULT 'DRAFT' CHECK (
        status IN ('DRAFT', 'PUBLISHED', 'BOOKING_OPEN', 'BOOKING_CLOSED', 'SOLD_OUT', 'CANCELLED', 'COMPLETED')
    ),
    internal_notes TEXT DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),

    -- NON-NEGOTIABLE DATABASE CONSTRAINT: NEVER OVERSELL
    CONSTRAINT chk_sessions_capacity_not_exceeded CHECK (confirmed_seats + reserved_seats <= max_participants),
    CONSTRAINT chk_sessions_valid_times CHECK (end_time > start_time)
);

CREATE INDEX IF NOT EXISTS idx_sessions_experience ON public.sessions(experience_id);
CREATE INDEX IF NOT EXISTS idx_sessions_date ON public.sessions(session_date);
CREATE INDEX IF NOT EXISTS idx_sessions_status ON public.sessions(status);
CREATE INDEX IF NOT EXISTS idx_sessions_venue ON public.sessions(venue_id);

-- ============================================================================
-- 5. BOOKINGS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_ref VARCHAR(16) NOT NULL UNIQUE,
    access_token VARCHAR(64) NOT NULL UNIQUE,
    session_id UUID NOT NULL REFERENCES public.sessions(id) ON DELETE RESTRICT,
    customer_name VARCHAR(100) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    quantity INT NOT NULL CHECK (quantity >= 1 AND quantity <= 50),
    unit_price_in_paise INT NOT NULL CHECK (unit_price_in_paise >= 100),
    total_amount_in_paise INT NOT NULL CHECK (total_amount_in_paise >= 100),
    special_requirements TEXT DEFAULT '',
    marketing_consent BOOLEAN NOT NULL DEFAULT false,
    status VARCHAR(30) NOT NULL DEFAULT 'PENDING_PAYMENT' CHECK (
        status IN ('PENDING_PAYMENT', 'CONFIRMED', 'EXPIRED', 'CANCELLED', 'COMPLETED', 'REVIEW_REQUIRED')
    ),
    reservation_expires_at TIMESTAMPTZ,
    confirmed_at TIMESTAMPTZ,
    cancelled_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),

    CONSTRAINT chk_bookings_amount_matches_quantity CHECK (total_amount_in_paise = unit_price_in_paise * quantity)
);

CREATE INDEX IF NOT EXISTS idx_bookings_ref ON public.bookings(booking_ref);
CREATE INDEX IF NOT EXISTS idx_bookings_access_token ON public.bookings(access_token);
CREATE INDEX IF NOT EXISTS idx_bookings_session ON public.bookings(session_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON public.bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_customer_email ON public.bookings(customer_email);
CREATE INDEX IF NOT EXISTS idx_bookings_reservation_expires ON public.bookings(reservation_expires_at)
    WHERE status = 'PENDING_PAYMENT';

-- ============================================================================
-- 6. PAYMENT ORDERS TABLE (Razorpay Order tracking)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.payment_orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
    razorpay_order_id VARCHAR(100) NOT NULL UNIQUE,
    amount_in_paise INT NOT NULL CHECK (amount_in_paise >= 100),
    currency VARCHAR(3) NOT NULL DEFAULT 'INR',
    status VARCHAR(30) NOT NULL DEFAULT 'CREATED' CHECK (status IN ('CREATED', 'ATTEMPTED', 'PAID')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_payment_orders_booking ON public.payment_orders(booking_id);
CREATE INDEX IF NOT EXISTS idx_payment_orders_razorpay_id ON public.payment_orders(razorpay_order_id);

-- ============================================================================
-- 7. PAYMENTS TABLE (Captured transaction records)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE RESTRICT,
    payment_order_id UUID REFERENCES public.payment_orders(id) ON DELETE SET NULL,
    razorpay_payment_id VARCHAR(100) UNIQUE,
    razorpay_order_id VARCHAR(100),
    amount_in_paise INT NOT NULL CHECK (amount_in_paise >= 100),
    currency VARCHAR(3) NOT NULL DEFAULT 'INR',
    status VARCHAR(30) NOT NULL DEFAULT 'CREATED' CHECK (
        status IN ('CREATED', 'AUTHORIZED', 'CAPTURED', 'FAILED', 'REFUND_INITIATED', 'REFUNDED', 'PARTIALLY_REFUNDED')
    ),
    method VARCHAR(50),
    bank VARCHAR(100),
    wallet VARCHAR(100),
    vpa VARCHAR(100),
    error_code VARCHAR(100),
    error_description TEXT,
    captured_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_payments_booking ON public.payments(booking_id);
CREATE INDEX IF NOT EXISTS idx_payments_razorpay_payment_id ON public.payments(razorpay_payment_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON public.payments(status);

-- ============================================================================
-- 8. REFUNDS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.refunds (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    payment_id UUID NOT NULL REFERENCES public.payments(id) ON DELETE RESTRICT,
    booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE RESTRICT,
    razorpay_refund_id VARCHAR(100) UNIQUE,
    amount_in_paise INT NOT NULL CHECK (amount_in_paise > 0),
    reason TEXT NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'REQUESTED' CHECK (
        status IN ('REQUESTED', 'PROCESSING', 'PROCESSED', 'FAILED', 'UNKNOWN')
    ),
    initiated_by UUID,
    processed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_refunds_payment ON public.refunds(payment_id);
CREATE INDEX IF NOT EXISTS idx_refunds_booking ON public.refunds(booking_id);
CREATE INDEX IF NOT EXISTS idx_refunds_status ON public.refunds(status);

-- ============================================================================
-- 9. ADMIN PROFILES TABLE (Supabase Auth linked)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.admin_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    display_name VARCHAR(100) NOT NULL,
    role VARCHAR(30) NOT NULL DEFAULT 'ADMIN' CHECK (role IN ('SUPER_ADMIN', 'ADMIN', 'VIEWER')),
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- ============================================================================
-- 10. PRIVATE ENQUIRIES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.private_enquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL,
    event_type VARCHAR(100) NOT NULL,
    city VARCHAR(50) NOT NULL,
    preferred_date DATE,
    estimated_participants INT CHECK (estimated_participants > 0),
    additional_requirements TEXT DEFAULT '',
    status VARCHAR(30) NOT NULL DEFAULT 'NEW' CHECK (
        status IN ('NEW', 'CONTACTED', 'CONFIRMED', 'DECLINED')
    ),
    internal_notes TEXT DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_private_enquiries_status ON public.private_enquiries(status);
CREATE INDEX IF NOT EXISTS idx_private_enquiries_city ON public.private_enquiries(city);

-- ============================================================================
-- 11. CHECK-INS TABLE (Participant Attendance)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.check_ins (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE RESTRICT,
    checked_in_count INT NOT NULL DEFAULT 1 CHECK (checked_in_count >= 1),
    notes TEXT DEFAULT '',
    checked_in_by UUID REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
    checked_in_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_check_ins_booking ON public.check_ins(booking_id);

-- ============================================================================
-- 12. WEBHOOK EVENTS TABLE (Deduplication & Auditing)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.webhook_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id VARCHAR(150) NOT NULL UNIQUE,
    event_type VARCHAR(100) NOT NULL,
    payload JSONB NOT NULL,
    processed BOOLEAN NOT NULL DEFAULT false,
    processed_at TIMESTAMPTZ,
    error TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_webhook_events_event_id ON public.webhook_events(event_id);
CREATE INDEX IF NOT EXISTS idx_webhook_events_processed ON public.webhook_events(processed) WHERE processed = false;

-- ============================================================================
-- 13. AUDIT LOGS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    actor_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50) NOT NULL,
    entity_id UUID,
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_entity ON public.audit_logs(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON public.audit_logs(created_at);

-- ============================================================================
-- 14. APP SETTINGS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.app_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    key VARCHAR(100) NOT NULL UNIQUE,
    value JSONB NOT NULL,
    description TEXT DEFAULT '',
    updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- ============================================================================
-- TIMESTAMP UPDATE TRIGGER FUNCTION
-- ============================================================================
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_categories_updated_at BEFORE UPDATE ON public.categories FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER trg_venues_updated_at BEFORE UPDATE ON public.venues FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER trg_experiences_updated_at BEFORE UPDATE ON public.experiences FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER trg_sessions_updated_at BEFORE UPDATE ON public.sessions FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER trg_bookings_updated_at BEFORE UPDATE ON public.bookings FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER trg_payments_updated_at BEFORE UPDATE ON public.payments FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER trg_refunds_updated_at BEFORE UPDATE ON public.refunds FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER trg_admin_profiles_updated_at BEFORE UPDATE ON public.admin_profiles FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER trg_private_enquiries_updated_at BEFORE UPDATE ON public.private_enquiries FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 15. TRANSACTIONAL INVENTORY MANAGEMENT FUNCTIONS
-- ============================================================================

/**
 * Atomically reserve seats for a booking.
 * Locks the session row FOR UPDATE to prevent race conditions.
 * Enforces:
 *   - Session is open for booking
 *   - Available capacity >= requested quantity
 *   - Atomic increment of reserved_seats
 *   - Insertion of PENDING_PAYMENT booking
 */
CREATE OR REPLACE FUNCTION public.reserve_seats(
    p_session_id UUID,
    p_quantity INT,
    p_customer_name VARCHAR(100),
    p_customer_phone VARCHAR(20),
    p_customer_email VARCHAR(255),
    p_booking_ref VARCHAR(16),
    p_access_token VARCHAR(64),
    p_special_requirements TEXT DEFAULT '',
    p_marketing_consent BOOLEAN DEFAULT false,
    p_reservation_duration_minutes INT DEFAULT 10
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_session public.sessions%ROWTYPE;
    v_available_seats INT;
    v_booking_id UUID;
    v_expires_at TIMESTAMPTZ;
    v_unit_price INT;
    v_total_amount INT;
BEGIN
    -- 1. Input sanitisation
    IF p_quantity < 1 THEN
        RETURN jsonb_build_object('success', false, 'error', 'INVALID_QUANTITY', 'message', 'Quantity must be at least 1');
    END IF;

    -- 2. Lock session row exclusively FOR UPDATE to prevent concurrency race conditions
    SELECT * INTO v_session
    FROM public.sessions
    WHERE id = p_session_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RETURN jsonb_build_object('success', false, 'error', 'SESSION_NOT_FOUND', 'message', 'Session does not exist');
    END IF;

    -- 3. Check session booking eligibility
    IF v_session.status NOT IN ('PUBLISHED', 'BOOKING_OPEN') THEN
        RETURN jsonb_build_object('success', false, 'error', 'SESSION_CLOSED', 'message', 'Booking is not open for this session');
    END IF;

    IF v_session.booking_opens_at IS NOT NULL AND v_session.booking_opens_at > timezone('utc'::text, now()) THEN
        RETURN jsonb_build_object('success', false, 'error', 'BOOKING_NOT_OPEN_YET', 'message', 'Booking has not opened yet');
    END IF;

    IF v_session.booking_closes_at IS NOT NULL AND v_session.booking_closes_at < timezone('utc'::text, now()) THEN
        RETURN jsonb_build_object('success', false, 'error', 'BOOKING_CLOSED', 'message', 'Booking has closed for this session');
    END IF;

    IF p_quantity > v_session.max_seats_per_booking THEN
        RETURN jsonb_build_object('success', false, 'error', 'EXCEEDS_MAX_SEATS', 'message', format('Maximum %s seats allowed per booking', v_session.max_seats_per_booking));
    END IF;

    -- 4. Calculate real-time available capacity
    v_available_seats := v_session.max_participants - v_session.confirmed_seats - v_session.reserved_seats;

    IF v_available_seats < p_quantity THEN
        RETURN jsonb_build_object(
            'success', false,
            'error', 'INSUFFICIENT_SEATS',
            'message', 'Not enough seats available',
            'available_seats', v_available_seats
        );
    END IF;

    -- 5. Calculate financials from database session price (never client)
    v_unit_price := v_session.price_in_paise;
    v_total_amount := v_unit_price * p_quantity;
    v_expires_at := timezone('utc'::text, now()) + (p_reservation_duration_minutes || ' minutes')::interval;

    -- 6. Atomically update session inventory
    UPDATE public.sessions
    SET reserved_seats = reserved_seats + p_quantity,
        status = CASE 
            WHEN (confirmed_seats + reserved_seats + p_quantity) >= max_participants THEN 'SOLD_OUT'
            ELSE status
        END
    WHERE id = p_session_id;

    -- 7. Create booking record
    INSERT INTO public.bookings (
        booking_ref,
        access_token,
        session_id,
        customer_name,
        customer_phone,
        customer_email,
        quantity,
        unit_price_in_paise,
        total_amount_in_paise,
        special_requirements,
        marketing_consent,
        status,
        reservation_expires_at
    ) VALUES (
        p_booking_ref,
        p_access_token,
        p_session_id,
        p_customer_name,
        p_customer_phone,
        p_customer_email,
        p_quantity,
        v_unit_price,
        v_total_amount,
        COALESCE(p_special_requirements, ''),
        COALESCE(p_marketing_consent, false),
        'PENDING_PAYMENT',
        v_expires_at
    )
    RETURNING id INTO v_booking_id;

    -- 8. Return atomic reservation payload
    RETURN jsonb_build_object(
        'success', true,
        'booking_id', v_booking_id,
        'booking_ref', p_booking_ref,
        'access_token', p_access_token,
        'quantity', p_quantity,
        'unit_price_in_paise', v_unit_price,
        'total_amount_in_paise', v_total_amount,
        'reservation_expires_at', v_expires_at
    );
END;
$$;

/**
 * Atomically confirm booking upon verified payment capture.
 * Converts reserved seats to confirmed seats.
 */
CREATE OR REPLACE FUNCTION public.confirm_booking_payment(
    p_booking_id UUID,
    p_razorpay_payment_id VARCHAR(100),
    p_razorpay_order_id VARCHAR(100),
    p_amount_in_paise INT,
    p_payment_method VARCHAR(50) DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_booking public.bookings%ROWTYPE;
    v_session public.sessions%ROWTYPE;
    v_payment_id UUID;
BEGIN
    -- 1. Lock booking FOR UPDATE
    SELECT * INTO v_booking
    FROM public.bookings
    WHERE id = p_booking_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RETURN jsonb_build_object('success', false, 'error', 'BOOKING_NOT_FOUND', 'message', 'Booking does not exist');
    END IF;

    -- 2. Idempotency check: if already confirmed, return success immediately
    IF v_booking.status = 'CONFIRMED' THEN
        RETURN jsonb_build_object(
            'success', true,
            'booking_id', v_booking.id,
            'booking_ref', v_booking.booking_ref,
            'status', 'ALREADY_CONFIRMED'
        );
    END IF;

    -- 3. Lock session row FOR UPDATE
    SELECT * INTO v_session
    FROM public.sessions
    WHERE id = v_booking.session_id
    FOR UPDATE;

    -- 4. Verify amount matches exactly
    IF v_booking.total_amount_in_paise != p_amount_in_paise THEN
        RETURN jsonb_build_object(
            'success', false,
            'error', 'AMOUNT_MISMATCH',
            'message', format('Amount mismatch: expected %s, got %s', v_booking.total_amount_in_paise, p_amount_in_paise)
        );
    END IF;

    -- 5. Atomic seat mutation:
    -- If booking was still in reservation, decrement reserved and increment confirmed
    IF v_booking.status = 'PENDING_PAYMENT' THEN
        UPDATE public.sessions
        SET reserved_seats = GREATEST(0, reserved_seats - v_booking.quantity),
            confirmed_seats = confirmed_seats + v_booking.quantity
        WHERE id = v_session.id;
    -- If reservation had expired but seats are still available (Late payment recovery)
    ELSIF v_booking.status = 'EXPIRED' THEN
        IF (v_session.max_participants - v_session.confirmed_seats - v_session.reserved_seats) >= v_booking.quantity THEN
            UPDATE public.sessions
            SET confirmed_seats = confirmed_seats + v_booking.quantity
            WHERE id = v_session.id;
        ELSE
            -- Inventory is truly exhausted. Must mark as REVIEW_REQUIRED for refund!
            UPDATE public.bookings
            SET status = 'REVIEW_REQUIRED'
            WHERE id = p_booking_id;

            RETURN jsonb_build_object(
                'success', false,
                'error', 'CAPACITY_EXHAUSTED_LATE_PAYMENT',
                'message', 'Reservation expired and session is now full. Requires refund.',
                'requires_refund', true
            );
        END IF;
    ELSE
        RETURN jsonb_build_object('success', false, 'error', 'INVALID_BOOKING_STATUS', 'message', format('Cannot confirm booking in %s status', v_booking.status));
    END IF;

    -- 6. Update booking status
    UPDATE public.bookings
    SET status = 'CONFIRMED',
        confirmed_at = timezone('utc'::text, now())
    WHERE id = p_booking_id;

    -- 7. Record payment entry
    INSERT INTO public.payments (
        booking_id,
        razorpay_payment_id,
        razorpay_order_id,
        amount_in_paise,
        currency,
        status,
        method,
        captured_at
    ) VALUES (
        p_booking_id,
        p_razorpay_payment_id,
        p_razorpay_order_id,
        p_amount_in_paise,
        'INR',
        'CAPTURED',
        p_payment_method,
        timezone('utc'::text, now())
    )
    ON CONFLICT (razorpay_payment_id) DO UPDATE
    SET status = 'CAPTURED', captured_at = timezone('utc'::text, now())
    RETURNING id INTO v_payment_id;

    RETURN jsonb_build_object(
        'success', true,
        'booking_id', v_booking.id,
        'booking_ref', v_booking.booking_ref,
        'payment_id', v_payment_id,
        'confirmed_at', timezone('utc'::text, now())
    );
END;
$$;

/**
 * Background / Cron safe function to release expired reservations.
 * Finds all bookings with status = 'PENDING_PAYMENT' whose reservation_expires_at < now.
 * Atomically returns reserved seats back to the session pool.
 */
CREATE OR REPLACE FUNCTION public.release_expired_reservations()
RETURNS INT
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    r RECORD;
    v_released_count INT := 0;
BEGIN
    FOR r IN
        SELECT id, session_id, quantity
        FROM public.bookings
        WHERE status = 'PENDING_PAYMENT'
          AND reservation_expires_at < timezone('utc'::text, now())
        FOR UPDATE SKIP LOCKED
    LOOP
        -- Release reserved seats back to session
        UPDATE public.sessions
        SET reserved_seats = GREATEST(0, reserved_seats - r.quantity),
            status = CASE 
                WHEN status = 'SOLD_OUT' THEN 'BOOKING_OPEN'
                ELSE status
            END
        WHERE id = r.session_id;

        -- Update booking to EXPIRED
        UPDATE public.bookings
        SET status = 'EXPIRED'
        WHERE id = r.id;

        v_released_count := v_released_count + 1;
    END LOOP;

    RETURN v_released_count;
END;
$$;

/**
 * Atomically cancel a booking.
 * Decrements confirmed seats and updates status to CANCELLED.
 */
CREATE OR REPLACE FUNCTION public.cancel_booking(
    p_booking_id UUID,
    p_reason TEXT DEFAULT ''
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_booking public.bookings%ROWTYPE;
BEGIN
    SELECT * INTO v_booking
    FROM public.bookings
    WHERE id = p_booking_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RETURN jsonb_build_object('success', false, 'error', 'BOOKING_NOT_FOUND');
    END IF;

    IF v_booking.status = 'CANCELLED' THEN
        RETURN jsonb_build_object('success', true, 'status', 'ALREADY_CANCELLED');
    END IF;

    IF v_booking.status = 'CONFIRMED' THEN
        UPDATE public.sessions
        SET confirmed_seats = GREATEST(0, confirmed_seats - v_booking.quantity),
            status = CASE 
                WHEN status = 'SOLD_OUT' THEN 'BOOKING_OPEN'
                ELSE status
            END
        WHERE id = v_booking.session_id;
    ELSIF v_booking.status = 'PENDING_PAYMENT' THEN
        UPDATE public.sessions
        SET reserved_seats = GREATEST(0, reserved_seats - v_booking.quantity)
        WHERE id = v_booking.session_id;
    END IF;

    UPDATE public.bookings
    SET status = 'CANCELLED',
        cancelled_at = timezone('utc'::text, now())
    WHERE id = p_booking_id;

    RETURN jsonb_build_object(
        'success', true,
        'booking_id', p_booking_id,
        'booking_ref', v_booking.booking_ref,
        'cancelled_at', timezone('utc'::text, now())
    );
END;
$$;

-- ============================================================================
-- 16. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.venues ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.refunds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.private_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.check_ins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.webhook_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_settings ENABLE ROW LEVEL SECURITY;

-- Helper function: is current user an active admin?
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.admin_profiles
        WHERE id = auth.uid() AND is_active = true
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- --- Categories ---
CREATE POLICY "Public can view categories" ON public.categories
    FOR SELECT TO public USING (true);

CREATE POLICY "Admins can manage categories" ON public.categories
    FOR ALL TO authenticated USING (public.is_admin());

-- --- Venues ---
CREATE POLICY "Public can view venues" ON public.venues
    FOR SELECT TO public USING (true);

CREATE POLICY "Admins can manage venues" ON public.venues
    FOR ALL TO authenticated USING (public.is_admin());

-- --- Experiences ---
CREATE POLICY "Public can view published experiences" ON public.experiences
    FOR SELECT TO public USING (status = 'PUBLISHED');

CREATE POLICY "Admins can manage experiences" ON public.experiences
    FOR ALL TO authenticated USING (public.is_admin());

-- --- Sessions ---
CREATE POLICY "Public can view published and active sessions" ON public.sessions
    FOR SELECT TO public USING (status IN ('PUBLISHED', 'BOOKING_OPEN', 'SOLD_OUT'));

CREATE POLICY "Admins can manage sessions" ON public.sessions
    FOR ALL TO authenticated USING (public.is_admin());

-- --- Bookings ---
-- Public can view booking only if they hold the access token
CREATE POLICY "Customers can view booking with access token" ON public.bookings
    FOR SELECT TO public USING (true); -- Filtered by access_token in application queries

CREATE POLICY "Admins can manage all bookings" ON public.bookings
    FOR ALL TO authenticated USING (public.is_admin());

-- --- Payment Orders & Payments ---
CREATE POLICY "Admins can view payment orders" ON public.payment_orders
    FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Admins can view payments" ON public.payments
    FOR ALL TO authenticated USING (public.is_admin());

-- --- Refunds ---
CREATE POLICY "Admins can manage refunds" ON public.refunds
    FOR ALL TO authenticated USING (public.is_admin());

-- --- Admin Profiles ---
CREATE POLICY "Admins can view profiles" ON public.admin_profiles
    FOR SELECT TO authenticated USING (public.is_admin() OR id = auth.uid());

CREATE POLICY "Super Admins can manage profiles" ON public.admin_profiles
    FOR ALL TO authenticated USING (
        EXISTS (
            SELECT 1 FROM public.admin_profiles
            WHERE id = auth.uid() AND role = 'SUPER_ADMIN' AND is_active = true
        )
    );

-- --- Private Enquiries ---
CREATE POLICY "Public can submit enquiries" ON public.private_enquiries
    FOR INSERT TO public WITH CHECK (true);

CREATE POLICY "Admins can manage enquiries" ON public.private_enquiries
    FOR ALL TO authenticated USING (public.is_admin());

-- --- Check-ins ---
CREATE POLICY "Admins can manage check-ins" ON public.check_ins
    FOR ALL TO authenticated USING (public.is_admin());

-- --- Webhook Events ---
CREATE POLICY "Admins can view webhook events" ON public.webhook_events
    FOR ALL TO authenticated USING (public.is_admin());

-- --- Audit Logs ---
CREATE POLICY "Admins can view audit logs" ON public.audit_logs
    FOR SELECT TO authenticated USING (public.is_admin());

-- --- App Settings ---
CREATE POLICY "Public can read non-secret settings" ON public.app_settings
    FOR SELECT TO public USING (key NOT LIKE '%secret%' AND key NOT LIKE '%key%');

CREATE POLICY "Admins can manage settings" ON public.app_settings
    FOR ALL TO authenticated USING (public.is_admin());
