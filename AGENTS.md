# Clazy — AGENTS.md

> Coding conventions and architecture rules for AI coding sessions.

## Project

**Clazy** is a mobile-first booking microsite for creative workshops (clay painting, etc.) operating in Haridwar, Dehradun, and Rishikesh, India.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript strict
- **Styling:** Tailwind CSS v4 + shadcn/ui + Lucide icons
- **Database:** PostgreSQL via Supabase (RLS, transactions)
- **Auth:** Supabase Auth (admin only, no customer accounts)
- **Payments:** Razorpay Standard Checkout
- **Email:** Resend
- **Storage:** Supabase Storage
- **Testing:** Vitest (unit), Playwright (e2e)
- **Deployment:** Vercel + GitHub Actions CI/CD

## Architecture

Modular monolith. Business logic lives in `src/modules/`, not in React components or API route handlers.

```
src/
  app/           → Pages and API routes (thin handlers)
  modules/       → Domain logic (experiences, sessions, bookings, payments...)
  components/    → UI (ui/, public/, admin/)
  lib/           → Shared utilities (supabase, razorpay, validation, logger)
  config/        → Constants and env validation
  types/         → TypeScript type definitions
```

## Non-Negotiable Rules

1. **Never hardcode** workshop names, prices, dates, cities, or venues.
2. **All financial amounts** are stored as integer paise (₹349 = 34900).
3. **All timestamps** stored in UTC; displayed in `Asia/Kolkata`.
4. **Server-side validation** for all inputs — never trust the frontend.
5. **Database transactions** for inventory mutations — never oversell.
6. **Payment verification** must happen server-side — never confirm booking from frontend callback alone.
7. **No secrets** in client-side code or logs.
8. **No dummy data** in production — all data from database.
9. **CSV exports** must sanitise against formula injection.
10. **Idempotency** for bookings, payments, and refunds.

## Naming Conventions

- **Files:** kebab-case (`booking-service.ts`)
- **Components:** PascalCase (`WorkshopCard.tsx`)
- **Functions/variables:** camelCase
- **Database columns:** snake_case
- **API routes:** `/api/v1/resource-name`
- **Constants:** SCREAMING_SNAKE_CASE

## Testing

- Write tests alongside features, not after.
- Unit tests in `tests/unit/`, integration in `tests/integration/`
- Concurrency tests against real PostgreSQL — zero overselling tolerance.

## Commit Style

```
feat(bookings): add seat reservation with timeout
fix(payments): handle duplicate webhook delivery
docs: update API specification
test(concurrency): 50-user last-seat race condition
```
