-- ============================================================================
-- CLAZY BOOKING PLATFORM — DEVELOPMENT & STAGING SEED DATA
-- File: supabase/seed.sql
-- ============================================================================

-- Clean up any previous test seed data (in reverse dependency order)
DELETE FROM public.audit_logs;
DELETE FROM public.webhook_events;
DELETE FROM public.check_ins;
DELETE FROM public.refunds;
DELETE FROM public.payments;
DELETE FROM public.payment_orders;
DELETE FROM public.bookings;
DELETE FROM public.sessions;
DELETE FROM public.experiences;
DELETE FROM public.venues;
DELETE FROM public.categories;
DELETE FROM public.app_settings;

-- ============================================================================
-- 1. CATEGORIES
-- ============================================================================
INSERT INTO public.categories (id, name, slug, description, sort_order)
VALUES
    ('c0000000-0000-0000-0000-000000000001', 'Clay Painting', 'clay-painting', 'Paint handcrafted clay products, socialize and take your masterpiece home.', 1),
    ('c0000000-0000-0000-0000-000000000002', 'Pottery & Craft', 'pottery-craft', 'Hands-on molding and sculpting creative clay objects.', 2),
    ('c0000000-0000-0000-0000-000000000003', 'Art & Coffee', 'art-coffee', 'Relaxed weekend painting sessions at handpicked local cafés.', 3);

-- ============================================================================
-- 2. VENUES (Haridwar, Dehradun, Rishikesh)
-- ============================================================================
INSERT INTO public.venues (id, name, address, city, maps_link, contact_person, contact_phone)
VALUES
    (
        'v0000000-0000-0000-0000-000000000001',
        'Snowberry Café',
        'Shivalik Nagar, BHEL Road, Haridwar, Uttarakhand 249403',
        'Haridwar',
        'https://maps.google.com/?q=Snowberry+Cafe+Haridwar',
        'Amit Verma',
        '+919876543210'
    ),
    (
        'v0000000-0000-0000-0000-000000000002',
        'The Mountain Brew',
        'Rajpur Road, Near Jakhan, Dehradun, Uttarakhand 248001',
        'Dehradun',
        'https://maps.google.com/?q=The+Mountain+Brew+Dehradun',
        'Pooja Sharma',
        '+919876543211'
    ),
    (
        'v0000000-0000-0000-0000-000000000003',
        'Ganga View Terrace Lounge',
        'Tapovan, Near Laxman Jhula, Rishikesh, Uttarakhand 249192',
        'Rishikesh',
        'https://maps.google.com/?q=Ganga+View+Terrace+Rishikesh',
        'Rohan Negi',
        '+919876543212'
    );

-- ============================================================================
-- 3. EXPERIENCES
-- ============================================================================
INSERT INTO public.experiences (
    id,
    category_id,
    title,
    slug,
    short_description,
    description,
    poster_url,
    gallery_urls,
    inclusions,
    age_guidelines,
    faqs,
    cancellation_policy,
    seo_title,
    seo_description,
    status
)
VALUES
    (
        'e0000000-0000-0000-0000-000000000001',
        'c0000000-0000-0000-0000-000000000001',
        'Clay Painting Workshop — Weekend Special',
        'clay-painting-workshop',
        'Pick a raw clay product, splash your colours, sip your coffee, and create unforgettable memories.',
        'Join us for a relaxing 2-hour clay painting workshop at Snowberry Café, Haridwar. Whether you are an absolute beginner or an experienced hobbyist, this guided session gives you everything you need to unwind and make something beautiful. All materials, guided tips, and a complimentary beverage are included. Take home your finished artwork!',
        'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1200&q=80',
        '["https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80"]'::jsonb,
        '["1 handcrafted clay product to paint & keep", "All painting supplies, acrylics, brushes & aprons", "Step-by-step guidance by our host", "Complimentary café beverage / snack", "Safe packaging to carry your artwork home"]'::jsonb,
        'Suitable for ages 8 and above. Children under 12 must be accompanied by an adult.',
        '[
            {"question": "Do I need any prior painting experience?", "answer": "None at all! Our workshops are designed to be fun, beginner-friendly and therapeutic."},
            {"question": "What should I wear?", "answer": "Wear clothes you don't mind getting a tiny bit of paint on. We provide aprons, but acrylics can be adventurous!"},
            {"question": "Can I take my painted piece home?", "answer": "Yes, absolutely! We provide protective packaging so you can take your piece home immediately after it dries."}
        ]'::jsonb,
        'Full refund if cancelled at least 48 hours before the workshop session. 50% refund up to 24 hours prior. No refunds within 24 hours of session start.',
        'Clay Painting Workshop in Haridwar | Clazy',
        'Book your spot for the Weekend Clay Painting Workshop in Haridwar. All materials and complimentary café beverage included.',
        'PUBLISHED'
    ),
    (
        'e0000000-0000-0000-0000-000000000002',
        'c0000000-0000-0000-0000-000000000001',
        'Couple Clay Painting & Coffee Date',
        'couple-clay-painting-coffee',
        'A dreamy creative date night with clay products, coffee, and laughter in Dehradun.',
        'Looking for something special beyond the usual dinner date? Experience a warm, intimate afternoon painting matching clay pieces side by side. Includes 2 clay products, special date-themed prompts, and two specialty coffees at The Mountain Brew, Rajpur Road.',
        'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80',
        '["https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80"]'::jsonb,
        '["2 handcrafted clay pieces", "Premium paints, brushes & palettes", "2 specialty coffees or smoothies", "Polaroid photo souvenir"]'::jsonb,
        'Ages 16 and above.',
        '[
            {"question": "Is the price per person or per couple?", "answer": "Bookings are per participant (single seat). Book 2 seats for a couple!"}
        ]'::jsonb,
        'Full refund if cancelled 48 hours prior to the session start time.',
        'Couple Clay Painting Date in Dehradun | Clazy',
        'A creative and cozy date experience at The Mountain Brew, Dehradun. Book your seats now.',
        'PUBLISHED'
    ),
    (
        'e0000000-0000-0000-0000-000000000003',
        'c0000000-0000-0000-0000-000000000003',
        'Rishikesh Sunset Clay Jam',
        'rishikesh-sunset-clay-jam',
        'Paint by the river as the sun sets over the Ganga foothills in Tapovan.',
        'An enchanting evening of art, river breeze, and acoustic vibes. Gather on the terrace overlooking the Ganga as we guide you through painting spiritual and contemporary clay motifs.',
        'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80',
        '[]'::jsonb,
        '["Handmade terracotta dish or planter", "Vibrant waterproof acrylic paints", "Herbal tea and light cookies", "Sunset terrace seating"]'::jsonb,
        'All ages welcome.',
        '[]'::jsonb,
        'Standard 48-hour cancellation policy applies.',
        'Sunset Clay Jam in Rishikesh | Clazy',
        'Paint clay art by the Ganga river during sunset in Rishikesh. Perfect for travellers and locals.',
        'PUBLISHED'
    );

-- ============================================================================
-- 4. SESSIONS
-- ============================================================================
INSERT INTO public.sessions (
    id,
    experience_id,
    venue_id,
    session_date,
    start_time,
    end_time,
    price_in_paise,
    max_participants,
    confirmed_seats,
    reserved_seats,
    max_seats_per_booking,
    status
)
VALUES
    -- Haridwar: Upcoming Saturday Morning
    (
        's0000000-0000-0000-0000-000000000001',
        'e0000000-0000-0000-0000-000000000001',
        'v0000000-0000-0000-0000-000000000001',
        CURRENT_DATE + INTERVAL '5 days',
        '11:00:00',
        '13:00:00',
        34900, -- ₹349
        20,
        14, -- 14 confirmed
        2,  -- 2 reserved -> 4 available (Filling Fast)
        6,
        'BOOKING_OPEN'
    ),
    -- Haridwar: Upcoming Saturday Afternoon
    (
        's0000000-0000-0000-0000-000000000002',
        'e0000000-0000-0000-0000-000000000001',
        'v0000000-0000-0000-0000-000000000001',
        CURRENT_DATE + INTERVAL '5 days',
        '15:00:00',
        '17:00:00',
        34900, -- ₹349
        20,
        4,
        0,
        6,
        'BOOKING_OPEN'
    ),
    -- Dehradun: Upcoming Sunday Afternoon
    (
        's0000000-0000-0000-0000-000000000003',
        'e0000000-0000-0000-0000-000000000002',
        'v0000000-0000-0000-0000-000000000002',
        CURRENT_DATE + INTERVAL '6 days',
        '14:00:00',
        '16:30:00',
        49900, -- ₹499
        24,
        8,
        0,
        4,
        'BOOKING_OPEN'
    ),
    -- Rishikesh: Next Weekend Sunset
    (
        's0000000-0000-0000-0000-000000000004',
        'e0000000-0000-0000-0000-000000000003',
        'v0000000-0000-0000-0000-000000000003',
        CURRENT_DATE + INTERVAL '12 days',
        '16:30:00',
        '18:30:00',
        39900, -- ₹399
        18,
        0,
        0,
        6,
        'BOOKING_OPEN'
    );

-- ============================================================================
-- 5. APP SETTINGS
-- ============================================================================
INSERT INTO public.app_settings (key, value, description)
VALUES
    ('brand', '{"name": "Clazy", "tagline": "Little moments. Colourful memories.", "support_phone": "+919876543210", "support_email": "hello@clazy.in", "instagram": "https://instagram.com/clazy.in"}'::jsonb, 'General brand settings'),
    ('booking_policy', '{"reservation_duration_minutes": 10, "max_seats_per_booking": 10, "filling_fast_threshold_percent": 20}'::jsonb, 'Booking policy rules');
