# POLTERGEIST — Contemporary Men's Fashion E-Commerce

Production-oriented men's fashion & contemporary streetwear e-commerce platform built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Prisma**, and **PostgreSQL**.

## Local Setup

1. Configure environment variables:

```bash
cp apps/poltergeist/.env.example apps/poltergeist/.env
```

2. Push the Prisma schema & seed the catalog:

```bash
cd apps/poltergeist
npx prisma generate
npx prisma db push
node prisma/seed.ts
```

3. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## External Integration Requirements

| Integration | Environment Variables | Notes |
| --- | --- | --- |
| **PostgreSQL** | `DATABASE_URL` | Required for all catalog, cart, auth, order, and admin operations. |
| **JWT Session Auth** | `JWT_SECRET` | Replace default secret with a 64-char random string in production. |
| **Razorpay (UPI / Cards)** | `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_WEBHOOK_SECRET` | Server-side order creation (`/api/checkout`), HMAC signature verification (`/api/checkout/razorpay-verify`), and webhook reconciliation (`/api/webhooks/razorpay`). Never simulates paid online transactions without valid credentials. |
| **Shipping Aggregator** | `SHIPPING_PROVIDER`, `SHIPROCKET_EMAIL`, `SHIPROCKET_PASSWORD`, `DELHIVERY_API_TOKEN` | Delivery estimator & order tracking adapter in `src/lib/shipping.ts`. |
| **Transactional Email** | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM` | Optional SMTP for order confirmations, email verification, and password resets. |

## Seeded Accounts (Development Only)

- **Customer Demo**: `arjun@poltergeist.in` / `Customer@2026!`
- **Admin Dashboard**: `admin@poltergeist.in` / `Admin@Poltergeist2026!` (change immediately in production)
