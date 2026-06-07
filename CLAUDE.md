# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Root (runs both apps concurrently)
```bash
npm install          # install all workspace dependencies
npm run dev          # start backend (:3001) + frontend (:3000)
npm run build        # build both apps
```

### Backend (`cd backend`)
```bash
npm run dev          # NestJS watch mode
npm run build        # compile to dist/
npm run db:migrate   # run Prisma migrations (requires DATABASE_URL)
npm run db:generate  # regenerate Prisma client after schema changes
npm run db:studio    # open Prisma Studio GUI
```

### Frontend (`cd frontend`)
```bash
npm run dev          # Next.js dev server on :3000
npm run build        # production build
npm run lint         # ESLint
```

### Stripe webhook testing (local)
```bash
stripe listen --forward-to localhost:3001/webhooks/stripe
```

## Environment setup

Copy and fill in before running:
- `backend/.env.example` → `backend/.env`
- `frontend/.env.local.example` → `frontend/.env.local`

## Architecture

**Monorepo** with npm workspaces: `frontend/` (Next.js 14, App Router) and `backend/` (NestJS 10).

### Payment flow
1. `frontend/src/app/checkout/page.tsx` renders `<CheckoutForm>` with a fixed $29.99 amount.
2. `CheckoutForm` (client component) POSTs to `POST /payments/create-intent` on mount to get a Stripe `clientSecret`.
3. Stripe's `<Elements>` + `<PaymentElement>` render the hosted payment form.
4. On submit, `stripe.confirmPayment()` redirects to `/success` (or returns an error to display inline).
5. Stripe fires a webhook to `POST /webhooks/stripe`; the backend verifies the signature and updates the `Payment` row status to `"succeeded"` or `"failed"`.

### Backend modules
- `src/prisma/` — global `PrismaService` (extends `PrismaClient`), available to all modules.
- `src/payments/` — `POST /payments/create-intent`: validates DTO, calls Stripe, inserts a `Payment` row with `status: "pending"`, returns `clientSecret`.
- `src/webhooks/` — `POST /webhooks/stripe`: receives raw Buffer body (see below), verifies Stripe signature, handles `payment_intent.succeeded` and `payment_intent.payment_failed`.

### Raw body for webhooks
Stripe signature verification requires the exact raw request body. In `main.ts`, `bodyParser: false` disables NestJS's default body parser. `express.raw({ type: 'application/json' })` is applied only to `/webhooks/stripe` before the global `express.json()`, so that route receives a Buffer while all others parse JSON normally.

### Database
Single `Payment` model in `backend/prisma/schema.prisma`. `amount` is stored in cents (integer). `status` transitions: `pending` → `succeeded` | `failed`.
