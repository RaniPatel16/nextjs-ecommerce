# VelvetCart — Full-Stack Next.js E-Commerce Web App

A full-stack e-commerce storefront and admin management panel built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **MongoDB + Mongoose**, **Auth.js (NextAuth)**, **Zustand**, **React Hook Form**, and **Zod**.

---

## Features

### Storefront (User Side)
- Browse products with server-side search, pagination, sorting (`newest`, `price_asc`, `price_desc`, `rating`), and sidebar filters (`category`, `subCategory`, `brand`, `minPrice`, `maxPrice`).
- Nested category browsing (`/categories`, `/categories/[...slug]`).
- Product detail pages with variant selection, stock availability, wishlist toggle, related products, and verified-buyer reviews.
- Guest shopping cart persisted in `localStorage` via Zustand; automatically synced and merged into MongoDB on login.
- Cash on Delivery (COD) checkout with server-side price, active status, and stock verification.
- Order history (`/orders`), detailed status timeline (`/orders/[id]`), order cancellation (`PENDING` / `CONFIRMED`), and 7-day return requests (`DELIVERED`).

### Admin Panel (`/admin`)
- Visually distinct dark-slate admin layout protected by server-side `ADMIN` role checks.
- Dashboard (`/admin`) powered by MongoDB `countDocuments` and `aggregate` pipelines: order status metrics, revenue ledger cards (`Today`, `Yesterday`, `This Week`, `Last Week`), recent orders, and low-stock alerts (`stock <= 5`).
- Order management (`/admin/orders`, `/admin/orders/[id]`): defaults to `PENDING` tab, status filters, search by order number or customer email, and controlled status transition buttons.
- Product CRUD (`/admin/products`, `/new`, `/[id]/edit`) with React Hook Form + Zod, automatic storefront revalidation, and soft-archiving (`isActive: false`) when a product is referenced by existing orders.
- Customer overview (`/admin/users`) and review moderation (`/admin/reviews`).

---

## Tech Stack
- **Framework**: Next.js 16 (App Router), TypeScript, Tailwind CSS
- **Database**: MongoDB & Mongoose
- **Authentication**: Auth.js (NextAuth v5) — Credentials (`bcryptjs`) + Google OAuth
- **Client State**: Zustand (`persist` middleware)
- **Forms & Validation**: Server Actions, React Hook Form, `@hookform/resolvers/zod`, Zod
- **Backend**: Server Actions & App Router Route Handlers sharing a service layer (`src/lib/services/`)

---

## Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and fill in your values:
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/ecommerce_store
   AUTH_SECRET=replace-with-a-long-random-secret
   AUTH_GOOGLE_ID=
   AUTH_GOOGLE_SECRET=
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```
   *(Leave `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` blank if testing Credentials login only.)*

3. **Seed the database** (imports `scripts/product.json` and creates test Admin + User accounts):
   ```bash
   npm run seed
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Run production build**:
   ```bash
   npm run build
   npm start
   ```

---

## Test Credentials (Seeded)
- **Admin**: `admin@novamart.com` / `Admin@123`
- **Manager**: `manager@novamart.com` / `Manager@123`
- **Customer**: `user@novamart.com` / `User@123`

## Role Permissions
- **USER (Customer)**: Browse storefront, cart & wishlist sync, COD checkout, view/cancel/return own orders, verified-buyer reviews. Blocked from `/admin` and all `/api/admin/*` routes.
- **MANAGER (Staff)**: Assigned only by an Admin via `/admin/users`. Can manage Products (`/admin/products`), Orders (`/admin/orders`), and Reviews (`/admin/reviews`), but cannot access financial revenue ledger or user role management.
- **ADMIN**: Full access to Storefront + Admin Dashboard, Revenue Ledger, Orders, Products, Review Moderation, and User Role / Block Management (`/admin/users`).

---

## Order Status Transition Table

All transitions are defined once in `src/lib/order-status.ts` and enforced on the server via atomic conditional updates (`findOneAndUpdate({ _id, status: currentStatus }, ...)`):

| From | To | Allowed Role | Notes / Rules |
| :--- | :--- | :--- | :--- |
| `PENDING` | `CONFIRMED` | Admin | Confirms COD order |
| `PENDING` | `REJECTED` | Admin | Reason required; restores stock |
| `PENDING` | `CANCELLED` | User / Admin | Reason required; restores stock |
| `CONFIRMED` | `SHIPPED` | Admin | Handed to courier |
| `CONFIRMED` | `REJECTED` | Admin | Reason required; restores stock |
| `CONFIRMED` | `CANCELLED` | User / Admin | Reason required; restores stock |
| `SHIPPED` | `DELIVERED` | Admin | Sets `deliveredAt`; records `SALE` revenue |
| `DELIVERED` | `RETURN_REQUESTED` | User | Reason required; within 7 days of `deliveredAt` |
| `RETURN_REQUESTED` | `RETURNED` | Admin | Restores stock; records `REFUND` revenue |
| `RETURN_REQUESTED` | `RETURN_REJECTED` | Admin | Reason required |

Terminal statuses (no further transitions): `CANCELLED`, `REJECTED`, `RETURNED`, `RETURN_REJECTED`.

---

## Revenue Ledger Rules
Revenue is tracked explicitly in the `RevenueEntry` collection rather than inferred from order statuses:
- When an order transitions to `DELIVERED`, a `SALE` entry with `+order.total` is recorded.
- When an order transitions to `RETURNED`, a `REFUND` entry with `-order.total` is recorded.
- `PENDING`, `CONFIRMED`, `SHIPPED`, `CANCELLED`, and `REJECTED` orders never contribute to revenue.
- Dashboard ranges (`Today`, `Yesterday`, `This Week`, `Last Week`) are computed in `src/lib/date-ranges.ts` and summed in MongoDB via `$match` + `$group`.

---

## State Management (Assignment 14 + Cart Sync)
- **Why Zustand for cart & wishlist**: Cart and wishlist state need to persist across refreshes (`persist` middleware to `localStorage`) and be readable in the navbar badge, product cards, product detail pages, and `/cart` without prop drilling.
- **Why local UI state stays local**: Ephemeral UI state such as open dropdowns, mobile menus, selected product variant, quantity picker before adding to cart, and modal/form states stay inside `useState` / React Hook Form because no other component needs them.
- **Why no React Context Provider is needed for Zustand**: Zustand stores live in module scope (`src/lib/stores/cart.store.ts`, `wishlist.store.ts`) and expose hooks that subscribe directly to slices, avoiding provider wrappers and extra re-renders.
- **Why backend product data is not the source of truth in the client store**: Prices, active flags, and stock can change on the server at any time. The Zustand cart is only a client cache and guest cart; the MongoDB `Cart` collection is the source of truth for logged-in users, and `placeOrderFromUserCart()` always recalculates prices and verifies stock directly from MongoDB `Product` documents.
- **How login cart sync works**: On login (Credentials or Google), `CartSyncManager` pushes local guest items to `PUT /api/cart` with `mode: "merge"`. The server combines matching `(productId, variant)` quantities (capped at current stock), drops inactive/deleted products, saves to MongoDB, and returns the merged list to `useCartStore.setItems()`. On logout, the local Zustand cart is cleared while the user's database cart stays preserved for the next login.

---

## Screenshots
- *Storefront Home & Product Catalog* — add screenshots after running `npm run dev`
- *Admin Dashboard & Order Management* — add screenshots after running `npm run dev`

## Live Deployment
- **Live URL**: https://nextjs-ecommerce-eta-two.vercel.app
- **Platform**: Vercel + MongoDB Atlas (configured using the variables in `.env.example`)
