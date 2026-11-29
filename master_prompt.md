# MASTER DEVELOPMENT PROMPT — CLAZY BOOKING PLATFORM

## 1. Role and responsibilities

Act as a Principal Software Engineer, Senior Full-Stack Developer, UI/UX Designer, Solution Architect, Database Engineer and QA Engineer with extensive experience in building production-ready event ticketing, workshop booking and payment-processing platforms.

Your responsibility is to design and develop a complete, functional, secure, scalable and visually appealing booking microsite for my brand, **Clazy**.

Do not simply generate a frontend prototype with dummy data. Build a real full-stack application with persistent database storage, functional administrative controls, transactional seat management and secure payment integration.

Think like an engineer building a commercial product that will be used by real customers and process real financial transactions.

---

## 2. Brand and business context

**Brand name:** Clazy

**Business category:** Creative activities, clay painting workshops and experiential events.

**Initial operating locations:**

- Haridwar
- Dehradun
- Rishikesh

Clazy organises creative experiences at cafés, restaurants, private venues and other locations where people can participate in activities, paint clay products, socialise and spend quality time together.

Our target customers include:

- Couples
- Friends
- Families
- Children
- Individual participants
- Corporate teams
- Birthday celebrations
- Private groups

Although we are initially focusing on clay painting, the platform must support additional types of workshops and activities in the future without requiring a complete architectural redesign.

---

## 3. Product objective

Build a mobile-first booking microsite with one permanent shareable link that can be used across:

- Instagram bio
- Instagram Stories
- WhatsApp messages
- Promotional posters
- QR codes
- Digital advertisements
- Café collaborations

Customers should be able to open the link, discover upcoming workshops, select a date and time, choose the number of seats, enter their contact information, complete payment and receive booking confirmation.

The entire booking journey should take less than two minutes under normal conditions.

Customers must not be required to register or create an account.

The platform must have two primary interfaces:

1. Public customer-facing booking website.
2. Secure administrative dashboard.

Keep the system lightweight and focused. Do not build a marketplace, social network or unnecessarily complicated event management system.

---

## 4. Technology stack

Use the following technology stack unless there is a significant technical reason to propose an alternative:

### Frontend

- Next.js with App Router
- TypeScript in strict mode
- Tailwind CSS
- shadcn/ui
- Lucide React icons
- Motion for lightweight animations

### Backend

- Next.js Route Handlers
- Modular service-based architecture
- REST APIs
- Zod for request and response validation

### Database

- PostgreSQL
- Supabase
- Version-controlled SQL migrations
- PostgreSQL transactions and database functions for inventory management

### Authentication

- Supabase Auth for administrators
- Secure server-side session management
- Role-based access control
- No mandatory customer authentication

### Payment

- Razorpay Standard Checkout
- UPI payments
- Credit and debit cards
- Other supported Razorpay payment methods
- Server-side payment verification
- Webhook-based payment reconciliation

### Storage

- Supabase Storage for workshop posters and promotional images

### Notifications

- Resend for transactional email
- Architecture prepared for future WhatsApp Business API integration

### Testing

- Vitest
- Playwright
- PostgreSQL integration tests
- k6 for concurrency and load testing

### Deployment

- Vercel commercial-use hosting or equivalent
- Supabase production database
- GitHub Actions for CI/CD
- Sentry for error monitoring

Use stable, supported dependency versions. Avoid deprecated APIs and unnecessary third-party dependencies.

---

## 5. UI/UX design direction

The website must feel like a premium creative lifestyle brand rather than a generic event ticketing platform.

### Visual identity

The overall design should be:

- Playful
- Warm
- Creative
- Minimal
- Premium
- Friendly
- Modern
- Instagram-worthy

Use generous whitespace, elegant typography, rounded components, subtle animations and high-quality workshop photography.

### Proposed colour palette

- Cream: #FFF9F1
- Warm beige: #F2E7D9
- Terracotta: #B96C50
- Pastel pink: #F4CCD2
- Butter yellow: #F5E3A2
- Sage green: #BBCBB2
- Dark brown: #3D302B

These colours are suggested defaults. Keep all brand colours configurable through design tokens.

Use the original Clazy logo when provided. Do not redesign or modify the brand logo without approval.

### Typography

Use a combination of:

- A playful editorial or display font for headings.
- A clean sans-serif font for body copy.
- Optional handwritten accents for selected brand elements.

### Design restrictions

- Avoid excessive gradients.
- Avoid unnecessary glassmorphism.
- Avoid generic SaaS-style landing pages.
- Avoid excessive shadows.
- Avoid overcrowded layouts.
- Avoid excessive animations that affect mobile performance.
- Do not use fake reviews, fabricated testimonials or misleading availability indicators.
- Do not use placeholder content in production.

The mobile experience is the highest priority because most customers will arrive through Instagram and WhatsApp.

---

## 6. Customer-facing website

### 6.1 Homepage

Create a beautiful, minimal homepage containing:

#### Navigation

- Clazy logo
- Experiences
- About Clazy
- Private Events
- Contact
- Book Now button

#### Hero section

Use a strong creative lifestyle visual showcasing people enjoying clay painting.

Suggested headline:

**Little moments. Colourful memories.**

Suggested subheading:

Discover creative experiences, meet new people and make something beautiful with your own hands.

Primary CTA: Explore Workshops

Secondary CTA: Host a Private Workshop

#### Upcoming experiences

Display all published upcoming workshops as visually appealing event cards.

Each card must contain:

- Promotional poster
- Workshop name
- Date
- Start time and end time
- Venue name
- City
- Ticket price per participant
- Available seats
- Booking status
- Book Now button

#### How it works

Create a simple four-step section:

1. Choose your experience.
2. Pick your date and seats.
3. Reserve your spot.
4. Show up and create.

#### Private experiences

Promote:

- Corporate activities
- Birthday parties
- Couple experiences
- Private gatherings
- Café collaborations
- Kids' activities

#### Footer

Include:

- Contact information
- Instagram link
- WhatsApp contact
- Privacy policy
- Terms and conditions
- Cancellation and refund policy
- Copyright information

---

### 6.2 Upcoming workshops page

Route: `/experiences`

Display all upcoming published experiences.

Support filters for:

- City
- Date
- Activity category
- Availability

Each workshop card should display:

- Poster
- Experience title
- Venue
- Date
- Time
- Price
- Seat availability
- Booking CTA

Support these states:

- Available
- Filling Fast
- Sold Out
- Booking Closed
- Cancelled

Availability must be calculated from actual database inventory.

For example, display Filling Fast when fewer than a configurable number or percentage of seats remain.

Do not artificially create urgency.

Past workshops should not appear in the default upcoming experiences view.

Provide appropriate loading, empty and error states.

---

### 6.3 Individual workshop details page

Route: `/experiences/[slug]`

Create a dedicated shareable page for every experience.

Display:

- Main workshop poster
- Additional gallery images
- Workshop title
- Detailed description
- Venue information
- Location and directions link
- Available dates
- Available time slots
- Duration
- Ticket price
- Available seats
- What is included
- What participants will experience
- Age requirements, if applicable
- Frequently asked questions
- Cancellation policy
- Share button
- Book Now button

Example experience:

**Clay Painting Workshop**

Venue: Snowberry, Haridwar

Ticket price: ₹349 per participant

Inclusions:

- Clay product
- Painting materials
- Creative workshop experience
- Food and beverages, as specified by the organiser

All workshop details must come dynamically from the database.

Do not hardcode workshop names, pricing, dates, cities or venues into application components.

Include a sticky mobile booking CTA where appropriate.

---

### 6.4 Date and time selection

An experience may have multiple sessions.

For example:

Clay Painting Workshop:

- Saturday, 11 AM – 1 PM
- Saturday, 3 PM – 5 PM
- Sunday, 12 PM – 2 PM

Each session must have independent:

- Date
- Start time
- End time
- Venue
- Ticket price
- Total capacity
- Reserved seats
- Confirmed seats
- Maximum seats per booking
- Booking opening time
- Booking closing time
- Availability status

Customers should be able to select their preferred session.

Past, cancelled, unpublished and sold-out sessions must not accept new bookings.

---

### 6.5 Booking checkout

Route: `/checkout/[sessionId]`

Create a simple guest checkout.

Display a booking summary containing:

- Workshop poster
- Workshop title
- Selected date
- Selected time
- Venue
- Price per participant
- Number of participants
- Total payable amount

Collect:

- Full name
- Mobile or WhatsApp number
- Email address
- Number of participants
- Optional special requirements

Include:

- Required acceptance of terms and cancellation policy.
- Separate optional marketing consent.
- Secure payment button.

Allow customers to increase or decrease the number of seats using a quantity selector.

Default minimum: 1 participant.

Default maximum: 10 participants, configurable by the administrator.

The displayed total should update dynamically.

The backend must independently calculate the final amount using the current database price.

Do not trust frontend pricing or seat availability.

Do not collect unnecessary personal information.

---

## 7. Booking and seat reservation engine

This is a critical production requirement.

Every session must maintain accurate inventory.

Available seats = Total capacity − Confirmed seats − Temporarily reserved seats.

When a customer proceeds to payment:

1. Validate the selected session.
2. Validate the requested quantity.
3. Check current seat availability.
4. Atomically reserve the requested seats.
5. Create a pending booking.
6. Create a Razorpay payment order.
7. Open Razorpay Checkout.
8. Independently verify successful payment capture.
9. Confirm the booking.
10. Convert reserved seats into confirmed seats.
11. Generate a booking reference.
12. Send booking confirmation.

### Temporary reservations

Reserve seats for approximately 10 minutes while the customer completes payment.

The reservation duration must be configurable.

Display a countdown timer on the checkout interface.

If the payment is abandoned or not completed, release the reserved seats safely after accounting for unresolved payment attempts.

Implement a background worker to process expired reservations.

### Concurrency protection

Use PostgreSQL transactions, atomic conditional updates or appropriate row-level locking.

If only one seat remains and two customers attempt to book simultaneously, only one booking must succeed.

Never rely exclusively on:

- Frontend availability checks
- Client-side state
- In-memory counters
- JavaScript timers
- Separate unprotected database reads and writes

The database must enforce inventory integrity.

The system must never oversell a session.

### Booking statuses

Support:

- PENDING_PAYMENT
- CONFIRMED
- EXPIRED
- CANCELLED
- COMPLETED
- REVIEW_REQUIRED

Payment statuses must be maintained separately from booking statuses.

---

## 8. Razorpay payment integration

Integrate Razorpay Standard Checkout using test-mode credentials initially.

Support UPI, debit cards, credit cards and other available payment methods.

### Mandatory payment requirements

- Create Razorpay orders on the backend.
- Calculate payment amounts on the backend.
- Store all monetary values in integer paise.
- Store Razorpay order IDs and payment IDs.
- Verify checkout signatures on the server.
- Validate payment amount and currency.
- Verify that the payment belongs to the correct order.
- Independently confirm successful capture before issuing a ticket.
- Validate webhook signatures using the raw request body.
- Deduplicate webhook deliveries.
- Handle webhook events arriving out of order.
- Implement payment reconciliation.
- Maintain an auditable transaction history.

Never mark a booking as confirmed solely because the frontend reports payment success.

### Payment failure scenarios

Handle:

- Failed payment
- Abandoned checkout
- Payment cancellation
- Network interruption
- Duplicate payment callbacks
- Duplicate webhook deliveries
- Delayed webhooks
- Payment captured after reservation expiry
- Multiple payments for one booking
- Gateway API timeout
- Gateway service outage
- Application failure after payment capture
- Customer closing the browser after completing payment

### Late payments

If a payment is captured after the reservation expires:

- Check whether the session is still eligible for booking.
- Atomically reallocate seats if sufficient capacity remains.
- Confirm the booking only when inventory and payment conditions are satisfied.
- Otherwise initiate an appropriate refund workflow.
- Notify the customer of the actual outcome.

Never silently lose a captured payment.

### Idempotency

Booking creation, payment processing and refund operations must be safe to retry.

An accidental double click or repeated request must not result in multiple bookings or duplicate refunds.

---

## 9. Booking confirmation

After payment verification, display a dedicated confirmation page.

Suggested heading:

**You're in! Let the creativity begin.**

Display:

- Unique booking reference
- Customer name
- Workshop name
- Poster
- Date
- Time
- Venue
- Number of participants
- Total amount paid
- Payment status
- Venue directions
- Contact details
- Cancellation information

Example booking reference:

`CLZ-8F72XQ`

Provide:

- Secure booking details link
- Downloadable booking confirmation
- Add to Calendar option
- Share booking details option
- Contact organiser button

Send a transactional confirmation email.

WhatsApp confirmations should be architecturally supported but may be implemented after the MVP.

Use a secure random booking access token. A human-readable booking reference must not provide unauthorised access to private customer information.

If payment is still being verified, display a Payment Verification in Progress state rather than showing an incorrect success or failure message.

---

## 10. Private workshop enquiries

Route: `/private-events`

Create an attractive page for customers who want Clazy to organise an experience at their location.

Support enquiries for:

- Birthday parties
- Corporate events
- Café collaborations
- School activities
- Private gatherings
- Couple activities
- Celebrations

Collect:

- Name
- Phone number
- Email
- Event type
- Preferred city
- Preferred event date
- Estimated participant count
- Additional requirements

Save all enquiries in the database and make them available in the admin dashboard.

Protect the form against spam.

No immediate payment is required for private enquiries.

---

## 11. Administrative dashboard

Create a separate secure administration interface.

Route: `/admin`

Administrators must authenticate before accessing any administrative resource.

The dashboard should be clean, practical, responsive and designed for daily business operations.

### Sidebar navigation

- Overview
- Experiences
- Sessions
- Bookings
- Participants
- Payments
- Refunds
- Private Enquiries
- Reports
- Settings
- Logout

### 11.1 Dashboard overview

Display actual database-derived metrics:

- Total bookings
- Confirmed participants
- Upcoming workshops
- Gross ticket sales
- Refund amounts
- Pending payments
- Available seats
- Average occupancy
- Private event enquiries

Include:

- Revenue chart
- Upcoming sessions
- Recent bookings
- Session occupancy chart
- Payment discrepancies requiring attention

Clearly differentiate gross revenue, refunds and net settlements.

Do not present fabricated analytics.

---

### 11.2 Experience management

Administrators must be able to:

- Create experiences
- Edit experiences
- Preview experiences
- Publish experiences
- Unpublish experiences
- Duplicate experiences
- Archive experiences

Experience creation form:

- Experience title
- Category
- Short description
- Detailed description
- Main promotional poster
- Additional images
- Inclusions
- Age guidelines
- Frequently asked questions
- Cancellation policy
- SEO title
- SEO description
- URL slug

Support draft, published and archived states.

Experiences containing historical booking records must not be permanently deleted.

---

### 11.3 Session management

Administrators must be able to create multiple sessions under an experience.

Session creation form:

- Associated experience
- Venue name
- Venue address
- City
- Google Maps link
- Session date
- Start time
- End time
- Ticket price
- Maximum participants
- Maximum seats per booking
- Booking opening date
- Booking closing date
- Internal notes

Show:

- Total capacity
- Confirmed seats
- Reserved seats
- Available seats
- Occupancy percentage
- Booking status

Allow administrators to:

- Increase capacity
- Change future ticket prices
- Close bookings manually
- Reopen eligible sessions
- Cancel sessions
- Duplicate sessions
- Export attendees

Capacity must not be reduced below confirmed and actively reserved seats.

A manual booking closure must prevent new reservations without falsifying actual seat inventory.

Existing booking prices must remain unchanged when administrators update session prices.

---

### 11.4 Booking management

Create a searchable and filterable booking table.

Columns:

- Booking reference
- Customer name
- Phone number
- Email
- Experience
- Session
- Number of participants
- Total amount
- Payment status
- Booking status
- Booking date
- Actions

Filters:

- Workshop
- Session
- Date range
- Payment status
- Booking status
- City

Allow administrators to:

- View complete booking details
- Resend confirmation
- Review cancellation requests
- Cancel eligible bookings
- Initiate refunds
- Record attendance
- Export bookings

Do not allow administrators to arbitrarily confirm unpaid bookings.

Any manually recorded payment or offline booking capability must have a separate audited workflow if introduced later.

---

### 11.5 Participant management

For each workshop, display:

- Booking reference
- Primary participant name
- Contact number
- Email address
- Number of booked seats
- Amount paid
- Check-in status
- Special requirements

Allow administrators to:

- Search participants
- Mark participant attendance
- Record partial group attendance
- Export participant lists as CSV and Excel

Attendance counts must never exceed purchased seats.

Protect exported spreadsheet files against formula injection.

---

### 11.6 Payment management

Display:

- Booking reference
- Gateway order ID
- Gateway payment ID
- Payment amount
- Payment method
- Capture status
- Refund status
- Transaction date
- Reconciliation status

Administrators must be able to identify:

- Successful payments
- Failed payments
- Pending transactions
- Captured but unconfirmed payments
- Duplicate captured payments
- Pending refunds
- Payment discrepancies

Do not store card details, CVV, UPI PINs or other sensitive payment credentials.

---

### 11.7 Cancellation and refund management

Support administrator-controlled cancellation and refunds.

Maintain separate booking and refund states.

Refund statuses:

- REQUESTED
- PROCESSING
- PROCESSED
- FAILED
- UNKNOWN

Prevent:

- Duplicate refunds
- Refunds exceeding captured payments
- Refunds for unpaid transactions
- Unauthorised refund initiation

If a refund API request times out, reconcile the external outcome before retrying.

Cancellation and refund policies must be configurable rather than hardcoded.

When a workshop is cancelled, stop accepting new bookings and initiate the applicable customer notification and refund workflows.

---

### 11.8 Settings

Allow administrators to configure:

- Brand name
- Logo
- Contact email
- Contact number
- WhatsApp number
- Instagram link
- Reservation duration
- Maximum seats per booking
- Booking availability thresholds
- Cancellation policy
- Refund policy
- Notification templates
- Business information

Never expose payment gateway secrets through the public interface.

---

## 12. Database architecture

Design a normalised PostgreSQL database.

Required tables:

### `categories`

Stores experience categories.

### `experiences`

Stores reusable workshop information, posters, descriptions and publication status.

### `venues`

Stores venue details, addresses, cities and location links.

### `sessions`

Stores session dates, timings, prices, capacity and seat inventory.

### `bookings`

Stores customer contact information, seat quantity, immutable pricing snapshots, booking references, reservation expiry and booking status.

### `payment_orders`

Stores Razorpay order creation attempts and external order identifiers.

### `payments`

Stores payment attempts, gateway transaction identifiers, captured amounts and payment states.

### `refunds`

Stores refund requests, amounts, external refund IDs and processing status.

### `admin_profiles`

Stores administrative roles and permissions.

### `private_enquiries`

Stores private workshop leads.

### `check_ins`

Stores participant attendance.

### `webhook_events`

Stores validated webhook events and deduplication identifiers.

### `notification_jobs`

Stores email notifications and retry states.

### `background_jobs`

Stores durable background tasks.

### `audit_logs`

Stores significant administrative and financial changes.

### `app_settings`

Stores configurable business rules.

### Database requirements

- UUID primary keys.
- Foreign-key constraints.
- Appropriate unique constraints.
- Check constraints for inventory and financial amounts.
- Indexed booking references.
- Indexed payment identifiers.
- Indexed session dates and statuses.
- Database-enforced idempotency.
- Atomic inventory updates.
- Version-controlled migrations.
- Row Level Security.
- Restricted access to privileged functions.
- UTC timestamp storage.
- Asia/Kolkata presentation timezone.
- Integer paise for financial amounts.

The database must enforce:

`reserved_seats + confirmed_seats <= capacity`

Reserved and confirmed seat counts must never become negative.

---

## 13. Backend architecture

Use a modular monolith.

Recommended structure:

```text
src/
  app/
    (public)/
    admin/
    api/v1/
  modules/
    experiences/
    sessions/
    bookings/
    inventory/
    payments/
    refunds/
    notifications/
    enquiries/
    authentication/
  components/
    ui/
    public/
    admin/
  lib/
    supabase/
    razorpay/
    validation/
    email/
    logger/
  config/
  types/

supabase/
  migrations/
  seed.sql

tests/
  unit/
  integration/
  concurrency/
  e2e/
  security/
  performance/

docs/
.github/workflows/
```

Separate:

- API route handlers
- Business logic
- Database access
- Validation schemas
- Payment provider integration
- Error handling
- Background job processing

Do not place core business logic directly inside React components or API route handlers.

Implement consistent API responses and standard error codes.

Use server-side authorisation for all protected operations.

---

## 14. Security requirements

Implement production-grade security from the beginning.

Mandatory requirements:

- HTTPS
- Server-side input validation
- SQL injection prevention
- XSS prevention
- CSRF protection where applicable
- Secure cookies
- Rate limiting
- Admin authentication
- Administrative MFA
- Role-based access control
- Database Row Level Security
- Secure booking access tokens
- Webhook signature verification
- Protected environment variables
- Secure file uploads
- Content-type validation
- Maximum upload size limits
- Secret redaction
- Audit logging
- Dependency vulnerability scanning
- Privacy-conscious analytics
- Restricted customer data exports

No secret API keys may be exposed in client-side JavaScript.

Do not include sensitive personal information, booking access tokens or payment credentials in application logs.

Implement appropriate privacy, terms and refund policy pages using business-approved content.

---

## 15. Performance and accessibility

The application must be:

- Mobile-first
- Responsive
- SEO-friendly
- Accessible
- Optimised for slow internet connections
- Compatible with Instagram and WhatsApp in-app browsers

Performance targets:

- Mobile LCP at or below 2.5 seconds at the 75th percentile.
- Fast database queries.
- Optimised promotional images.
- Minimal unnecessary JavaScript.
- Efficient client-side navigation.
- Pagination for large admin tables.
- Lazy loading where appropriate.

Test on:

- Android Chrome
- iPhone Safari
- Desktop Chrome
- Desktop Safari
- Instagram in-app browser
- WhatsApp in-app browser

Target WCAG 2.2 AA accessibility.

Do not cache private booking details, financial data or authoritative checkout availability.

---

## 16. Error handling and edge cases

Every page and API must handle:

- Loading states
- Empty states
- Invalid URLs
- Invalid inputs
- Network failures
- Database failures
- Payment failures
- Expired sessions
- Sold-out workshops
- Cancelled workshops
- Duplicate requests
- Expired reservations
- Delayed payments
- Missing images
- Unauthorised access
- External service outages

Use clear customer-friendly error messages.

Do not expose database stack traces or internal implementation details to customers.

If payment verification is uncertain, instruct the customer not to pay again until the transaction status has been resolved.

---

## 17. Testing strategy

Write automated tests alongside implementation.

Do not postpone testing until the end of development.

### Unit testing

Test:

- Pricing calculations
- Input validation
- Seat availability calculations
- Booking status transitions
- Payment signature verification
- Refund calculations
- Date and time handling
- Administrative permissions

### Integration testing

Test:

- Database transactions
- Experience creation
- Session creation
- Booking reservation
- Reservation expiry
- Booking confirmation
- Payment processing
- Webhook deduplication
- Refund processing
- Notification queue
- Audit logging

### Concurrency testing

Test the following against a real PostgreSQL database:

1. Two customers attempt to book the last available seat.
2. Fifty customers attempt to reserve five available seats.
3. Multiple group bookings happen simultaneously.
4. Payment capture and reservation expiry occur simultaneously.
5. Duplicate webhook events are processed concurrently.
6. Multiple refund requests target the same payment.
7. Session cancellation occurs during checkout.
8. Capacity is changed during a booking transaction.

Acceptance criterion: Zero overselling, zero invalid inventory mutations and zero duplicate financial operations.

### Payment testing

Test:

- Successful payment
- Failed payment
- Authorised but uncaptured payment
- Invalid signature
- Incorrect payment amount
- Incorrect currency
- Duplicate callbacks
- Duplicate webhooks
- Out-of-order webhooks
- Missing webhooks
- Expired reservation
- Late payment with available seats
- Late payment with no available seats
- Multiple captured payments
- Gateway timeout
- Application crash after capture
- Refund success
- Refund failure
- Unknown refund outcome

### End-to-end testing

Test the complete customer journey:

Open website → Select experience → Select session → Choose seats → Enter contact information → Complete test payment → Verify payment → Receive confirmation.

Test the complete administrator journey:

Admin login → Create experience → Upload poster → Create session → Publish experience → Receive booking → View payment → Export participants → Record attendance.

### Security testing

Test:

- Unauthorised admin access
- Role escalation
- SQL injection
- Stored XSS
- Forged payment callbacks
- Invalid webhook signatures
- Secret exposure
- Direct database access
- Booking token guessing
- Malicious uploads
- Rate-limit abuse
- CSV injection

All critical tests must pass before production deployment.

Never claim that a test passed unless it has actually been executed.

---

## 18. Environment management

Maintain four isolated environments.

### Development

- Local application
- Local Supabase or development database
- Mock or Razorpay test credentials

### Automated testing

- Disposable test database
- Seeded test fixtures
- Mock external payment and notification services

### Staging

- Separate Supabase project
- Razorpay test mode
- Production-like deployment
- End-to-end release testing

### Production

- Dedicated live database
- Live Razorpay credentials
- Production webhook endpoint
- Monitoring
- Backups
- Secure custom domain

Never share production secrets or customer data with development environments.

Create a complete `.env.example` file without real credentials.

Validate required environment variables before startup.

---

## 19. Production reliability

Implement:

- Structured application logging
- Request correlation IDs
- Application error monitoring
- Database health checks
- Scheduled reservation expiry
- Scheduled payment reconciliation
- Durable notification retries
- Refund reconciliation
- Automated database backups
- Documented recovery procedures

Create operational alerts for:

- Captured payments without confirmed bookings or refund resolution
- Inventory inconsistencies
- Failed refund processing
- Application errors
- Database failures
- Stopped background workers

Background workers must be safe to execute repeatedly and concurrently.

External payment and refund requests with uncertain outcomes must be reconciled before retrying.

Do not use long-running database transactions around external API calls.

---

## 20. Phase-wise implementation roadmap

Do not attempt to generate the entire application in one uncontrolled implementation.

Complete the following phases sequentially.

### Phase 0 — Project foundation

- Inspect the existing repository.
- Initialise Next.js and TypeScript.
- Configure Tailwind and shadcn/ui.
- Establish folder structure.
- Configure environment validation.
- Set up Supabase.
- Configure testing frameworks.
- Configure linting and formatting.
- Establish CI/CD.
- Create initial project documentation.

### Phase 1 — Database and authentication

- Design database schema.
- Create migrations.
- Implement database constraints.
- Create Row Level Security policies.
- Implement admin authentication.
- Implement role-based access control.
- Add realistic development seed data.

### Phase 2 — Admin experience management

- Admin dashboard layout.
- Experience CRUD.
- Poster uploads.
- Category management.
- Venue management.
- Session management.
- Experience publication.
- Capacity and pricing configuration.

### Phase 3 — Customer-facing website

- Homepage.
- Experience listing.
- Workshop details.
- Date and time selection.
- Live availability display.
- Private enquiries.
- Responsive styling.
- SEO.

### Phase 4 — Booking engine

- Guest checkout.
- Contact information validation.
- Transactional seat reservation.
- Booking creation.
- Pricing snapshots.
- Reservation expiry.
- Idempotency.
- Secure booking links.
- Booking state machine.
- Concurrency testing.

### Phase 5 — Razorpay integration

- Gateway order creation.
- Hosted checkout.
- Server-side signature verification.
- Webhook validation.
- Captured payment verification.
- Booking confirmation.
- Payment reconciliation.
- Late-payment handling.
- Refund processing.

### Phase 6 — Administration and notifications

- Booking management.
- Participant management.
- CSV and Excel exports.
- Attendance management.
- Payment dashboard.
- Cancellation management.
- Email confirmations.
- Private enquiries dashboard.
- Audit logging.

### Phase 7 — Quality assurance

- Execute unit tests.
- Execute integration tests.
- Execute concurrency tests.
- Execute end-to-end tests.
- Execute security tests.
- Validate mobile experience.
- Optimise performance.
- Validate backup restoration.
- Fix all release-blocking issues.

### Phase 8 — Production deployment

- Configure production hosting.
- Configure production database.
- Configure custom domain.
- Configure live Razorpay credentials.
- Configure production webhooks.
- Configure transactional email.
- Enable monitoring.
- Enable scheduled workers.
- Execute controlled live-payment and refund smoke tests.
- Prepare operational documentation.

---

## 21. MVP acceptance criteria

The application is considered ready for initial launch only when:

- Administrators can create and publish a workshop.
- Administrators can upload promotional posters.
- Administrators can configure multiple sessions.
- Customers can browse workshops without creating accounts.
- Customers can select dates, times and seat quantities.
- Customers can complete payment through Razorpay.
- Payments are independently verified on the backend.
- Seat inventory remains accurate under concurrent traffic.
- Successful bookings receive unique confirmations.
- Failed payments do not produce confirmed tickets.
- Expired reservations release seats safely.
- Duplicate requests do not create duplicate bookings.
- Administrators can view and export attendee details.
- Refund workflows operate safely.
- Customer information is protected.
- All critical tests pass.
- Production monitoring is operational.

---

## 22. Features explicitly excluded from MVP

Do not implement the following features unless requested separately:

- Customer registration and login
- Native Android or iOS applications
- Multi-vendor marketplace
- Multi-tenant SaaS architecture
- Subscription memberships
- Loyalty points
- Referral programmes
- Gift cards
- Advanced coupon engines
- Artificial intelligence recommendations
- Microservices
- Kafka
- Kubernetes
- Complex third-party integrations

Keep the architecture extensible, but do not overengineer the initial version.

---

## 23. Development rules for the AI agent

Follow these rules throughout development:

1. Inspect existing files before making changes.
2. Never overwrite working functionality without justification.
3. Explain the implementation plan before making major architectural changes.
4. Complete one development phase at a time.
5. Write clean, maintainable TypeScript.
6. Avoid unnecessary dependencies.
7. Never use dummy data as a substitute for functional backend integration.
8. Do not hardcode workshop details.
9. Never expose secrets.
10. Keep financial logic on the server.
11. Protect every administrative endpoint.
12. Use database transactions for inventory mutations.
13. Implement idempotency for critical operations.
14. Write and execute tests with every feature.
15. Update relevant documentation.
16. Report unresolved issues honestly.
17. Do not claim a feature is production-ready until its acceptance criteria are satisfied.
18. Do not automatically proceed to the next phase without approval.

After every phase, provide a structured completion report containing:

- Features implemented
- Files created
- Files modified
- Database migrations
- API endpoints created
- Environment variables required
- Tests written
- Actual test execution results
- Security considerations
- Known limitations
- Manual verification steps
- Next phase recommendations

---

## 24. Documentation requirements

Maintain the following files:

```text
README.md
AGENTS.md
.env.example

docs/
  PRD.md
  TRD.md
  ARCHITECTURE.md
  DATABASE_SCHEMA.md
  API_SPECIFICATION.md
  PAYMENT_FLOW.md
  TEST_CASES.md
  SECURITY.md
  DEVELOPMENT_ROADMAP.md
  DEPLOYMENT.md
  INCIDENT_RUNBOOK.md
  CHANGELOG.md
```

AGENTS.md must define the project's coding conventions, architecture and non-negotiable business rules so that future AI coding sessions remain consistent.

---

## 25. Start implementation

Begin with Phase 0.

First:

1. Inspect the current repository.
2. Determine whether the project is new or already contains an application.
3. Present the proposed architecture.
4. Define the repository structure.
5. Identify required dependencies.
6. Design the environment strategy.
7. Establish database and testing conventions.
8. Identify any missing external credentials.
9. Implement the project foundation.
10. Run linting, type checking, tests and the production build.
11. Provide the Phase 0 completion report.

Do not implement all phases simultaneously.

Use reasonable defaults for reversible technical decisions. Request clarification only when a missing business decision or external credential materially prevents implementation.

Our goal is to build a beautiful, reliable, secure and genuinely functional commercial booking platform for Clazy.

Begin development now.