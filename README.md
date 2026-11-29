# Clazy 🎨

**Little moments. Colourful memories.**

A mobile-first booking platform for creative workshops and experiential events. Built for [Clazy](https://clazy.in) — organising clay painting workshops and creative experiences in Haridwar, Dehradun, and Rishikesh.

---

## ✨ Features

### Customer-Facing
- 🎨 Browse upcoming creative workshops
- 📅 Select dates, times, and seat quantity
- 💳 Secure payment via Razorpay (UPI, cards)
- 🎟️ Instant booking confirmation
- 🔗 Single shareable link for Instagram/WhatsApp
- 📱 Mobile-first, no account required

### Admin Dashboard
- 📊 Revenue analytics and booking metrics
- 🎭 Experience and session management
- 👥 Participant tracking and attendance
- 💰 Payment reconciliation and refund processing
- 📋 CSV/Excel exports
- 🔒 Role-based access control

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui |
| Backend | Next.js Route Handlers, Zod validation |
| Database | PostgreSQL via Supabase |
| Auth | Supabase Auth (admin only) |
| Payments | Razorpay Standard Checkout |
| Email | Resend |
| Storage | Supabase Storage |
| Testing | Vitest, Playwright |
| CI/CD | GitHub Actions |
| Hosting | Vercel |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- npm 10+
- Supabase account (free tier works)
- Razorpay test account

### Setup

```bash
# Clone the repository
git clone https://github.com/your-org/clazy.git
cd clazy

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your credentials

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |
| `npm run test` | Run unit tests |
| `npm run test:e2e` | Run Playwright E2E tests |
| `npm run typecheck` | TypeScript type checking |

---

## 📁 Project Structure

```
src/
├── app/              # Next.js pages and API routes
│   ├── (public)/     # Customer-facing pages
│   ├── admin/        # Admin dashboard
│   └── api/v1/       # REST API endpoints
├── modules/          # Domain business logic
│   ├── bookings/     # Booking engine
│   ├── experiences/  # Workshop management
│   ├── sessions/     # Session scheduling
│   ├── inventory/    # Seat management
│   ├── payments/     # Razorpay integration
│   └── ...
├── components/       # React components
│   ├── ui/           # shadcn/ui primitives
│   ├── public/       # Customer-facing components
│   └── admin/        # Admin components
├── lib/              # Shared utilities
├── config/           # Constants and env validation
└── types/            # TypeScript definitions

supabase/
├── migrations/       # SQL migrations
└── seed.sql          # Development seed data

tests/
├── unit/             # Vitest unit tests
├── integration/      # Database integration tests
├── concurrency/      # Race condition tests
├── e2e/              # Playwright end-to-end tests
└── security/         # Security tests
```

---

## 🏗 Development Phases

- [x] Phase 0 — Project Foundation
- [ ] Phase 1 — Database & Authentication
- [ ] Phase 2 — Admin Experience Management
- [ ] Phase 3 — Customer-Facing Website
- [ ] Phase 4 — Booking Engine
- [ ] Phase 5 — Razorpay Integration
- [ ] Phase 6 — Administration & Notifications
- [ ] Phase 7 — Quality Assurance
- [ ] Phase 8 — Production Deployment

---

## 📄 License

Private. All rights reserved.
