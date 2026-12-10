# Heliant Hook — Project Guide & Walkthrough

A full-picture guide to what this project is, who it serves, how the pieces fit together, and the main use cases.

---

## What this project is

**Heliant Hook** is a made-to-order online shop for handmade crochet: bags, hats, home pieces, baby items, gifts, and custom commissions. It is not a mass-market catalog or a generic SaaS storefront. The product is a sunny, soft neo-brutalist web shop that feels like a small studio worktable — cream graph paper, plum ink borders, lilac offset shadows, and real yarn photography.

The business model is simple:

- Pieces are **handmade in small batches** (or one-of-a-kind / custom).
- Customers pay **100% in advance** before stitching starts.
- Delivery is typically **10–15 working days**.
- Payments are **online only** (no cash on delivery). Advance payments are generally non-refundable because the work is made to order.
- The live shop target is **`https://www.helianthook.store`**, with Pakistani customers and PKR settlement in mind (see `PAYMENT_RESEARCH.md` for PayFast).

This repository is the full product: a **React storefront + owner admin**, a **Django API**, and a **PostgreSQL** database, intended to run on **Railway**.

---

## Who it is for

| Audience | What they do here |
| --- | --- |
| **Shoppers** | Browse the catalog, customize colors/sizes where offered, add pieces to a bag, check out, track their own orders in an account. |
| **Gift buyers** | Order soft, ready-to-give pieces; optional gift wrap at checkout. |
| **Custom clients** | Request a piece shaped around their colors, size, and timing via `/custom`. |
| **Studio owner** | Sign in at `/admin`, manage products, orders, customers, stitch-list signups, custom requests, announcement copy, and reports. |

Customers never see the admin. Django’s built-in admin is not the product UI; the owner uses the React admin panel.

---

## What problem it solves

A small crochet studio usually lives on Instagram DMs: photos, shade notes, price confirmation, advance payment, then handmade delivery. That works until order volume, status tracking, and catalog updates become messy.

Heliant Hook turns that into a proper shop:

1. A branded catalog people can browse without asking “what’s available?”
2. A bag + checkout flow that captures details, shipping/pickup, and (soon) real payment.
3. Forms for contact, custom requests, and a “stitch list” email list for new drops.
4. An owner dashboard so the studio can see what to stitch, ship, and restock — without living only in chat threads.

Policies on the site still reflect handmade reality: variations are expected, custom pieces are not returnable for change of mind, and stitching starts after payment is confirmed.

---

## Tech stack at a glance

| Layer | Choice |
| --- | --- |
| Storefront & admin UI | React 19, React Router, Vite |
| Styling | Custom CSS (`heliant.css`) from the design system — not a generic UI kit |
| Icons | Lucide (stroke only) |
| API | Django + Django REST Framework at `/api/v1/` |
| Database | PostgreSQL |
| Auth | Customer accounts + separate owner session for `/admin` |
| Deploy | Railway (frontend rewrites unknown paths to `index.html` so deep links work) |
| Payments (planned) | PayFast hosted checkout for JazzCash, Easypaisa, cards, bank, Raast — not Stripe |

Related docs in this repo:

| File | Role |
| --- | --- |
| `HELIANT_DESIGN_SYSTEM.md` | Palette, components, feel |
| `HELIANT_DEVELOPMENT_PLAN.md` | Routes, page contracts, build phases |
| `PAYMENT_RESEARCH.md` | Why PayFast, how payment should plug in |
| `PROJECT_GUIDE.md` | This overview |

---

## Repository shape

```text
heliant/
  frontend/                 Vite + React storefront and React admin
    src/routes/             One page per URL (shop, cart, admin, …)
    src/components/         Header, footer, product card, doodles, …
    src/lib/                Catalog API helpers, bag, account, money, brand
    src/styles/heliant.css  Design tokens and shared chrome
    public/                 Logo, favicon, product images
  backend/                  Django project
    config/                 Settings, root URLs, WSGI
    catalog/                Products, categories, variants, images, seed
    studio/                 Orders, contact, custom requests, stitch list, settings, admin API
  PAYMENT_RESEARCH.md
  HELIANT_DESIGN_SYSTEM.md
  HELIANT_DEVELOPMENT_PLAN.md
  PROJECT_GUIDE.md
```

**Rule of ownership:** React owns every human URL (including `/admin/*`). Django owns `/api/v1/` and the database. Money amounts are stored in **cents/paisa** (e.g. `8400` for 84.00) and formatted for display in the UI.

---

## Product walkthrough (customer journey)

### 1. Land on home (`/`)

The first screen sells the studio, not a dashboard. Hero: “Soft things, stitched slowly.” CTAs go to the shop and about pages. Below that:

- Feature pills (fibers, made for you, ready to give)
- A preview of pieces “on the table this week”
- Three custom-order steps
- A short studio story
- A **stitch list** email signup for new drops

Shared chrome on every storefront page: announcement bar → sticky header → page → scalloped footer.

### 2. Learn the studio (`/about`)

Story of the small table and yarn, what they make (Wear, Home, Baby, Custom), and materials/care notes. Links into the shop by category or into custom orders.

### 3. Browse the shop (`/shop`)

Filter by category (All / Wear / Home / Baby / Custom), sort (Featured / Price / Newest), open any card. Cards do **not** add to bag — they open the product page so the shopper picks color, size, and quantity deliberately.

### 4. Product detail (`/shop/:slug`)

Photo gallery, price, description, color swatches, size pills, quantity, **Add to bag**. Made-to-order / custom pieces may send the shopper to `/custom?piece=…` instead. Accordions cover story, measurements, and care. Related pieces sit below.

### 5. Custom request (`/custom`)

For commissions: name, email, what they want, colors, size, timing, optional photo note. Success: “Got it. We’ll write back within two days.” Requests land in the studio backend for the owner to follow up.

### 6. Contact (`/contact`)

Topics: order, custom, wholesale, hello. Same two-day reply expectation. Studio hours and a shortcut to custom orders sit beside the form.

### 7. Bag (`/cart`)

Line items with photo, variant, quantity, remove. Optional gift wrap. Subtotal; shipping calculated at checkout. Empty bag gets a friendly empty state and a link back to the shop.

### 8. Checkout (`/checkout`)

One page, three steps in state (not three URLs):

1. **Details** — email, name, phone  
2. **Shipping** — address, or local pickup  
3. **Payment** — today this can be a **sample** path (`sample` orders); real PayFast hosted checkout is the intended replacement  

Policy: full payment before making. Card numbers must never be stored on the Heliant server when a real gateway is live.

### 9. Confirmation (`/checkout/confirmation`)

“It’s in our hands.” Order number, what happens next, link back to the shop. A browser landing here alone must **not** be treated as proof of payment once PayFast is wired; the webhook confirms money.

### 10. Account (`/account`)

Sign in / create account. Signed-in customers see their orders (status stickers, pieces, totals). Owner sessions are separate from customer sessions.

### 11. Policies (`/policies`)

How to order, customization, care, payment, refund, cancellation, shipping, delays — written for a handmade Pakistan-facing studio (advance payment, 10–15 working days, damage claims with photos within 24 hours, etc.).

---

## Owner walkthrough (admin)

Sign in at `/admin/login`. The admin uses the same color language with quieter chrome and an ink side rail.

| Route | Use |
| --- | --- |
| `/admin` | Dashboard: month revenue/orders, open orders, customers; revenue chart; status bars; latest orders; top pieces; edit announcement + gift-wrap amount + (font) studio settings |
| `/admin/products` | List, create, edit, delete/hide products and variants |
| `/admin/orders` | Filter orders; open a detail to change status (pending → stitching → shipped → delivered, or cancelled) |
| `/admin/customers` | Customer list + spend; also surfaces custom requests and stitch-list signups |
| `/admin/reports` | Date-range report, charts, order table, CSV download |

**Making status is the studio’s workflow.** When real payments arrive, “paid” should stay conceptually separate from “pending in the making queue” so the owner never stitches unpaid work.

---

## Use cases

### UC-1 — Buy a ready catalog piece

Shopper finds a bag or hat on `/shop`, chooses color and size, adds to bag, checks out with ship or pickup, pays in full, receives confirmation, waits for stitching/shipping updates reflected on their account and in admin order status.

### UC-2 — Gift someone soft

Same as UC-1, with gift wrap toggled on the bag/checkout. Packaging and tone of the brand (“Ready to give”) are part of the pitch; the owner sees the gift-wrap flag on the order.

### UC-3 — Commission a custom piece

Shopper opens `/custom` (optionally prefilled from a product). They describe colors, size, and timing. Studio replies offline (email) with price and timeline; after agreement and advance payment (today often still DM/manual until PayFast is live), the piece is made. Request is stored as a `CustomRequest` for the owner list.

### UC-4 — Ask a question or wholesale interest

`/contact` with topic `order`, `custom`, `wholesale`, or `hello`. Owner reads `ContactMessage` records and replies by email.

### UC-5 — Hear about new drops

Home stitch-list form → `StitchSignup`. Owner can see signups under customers/admin tooling and write when a new drop is ready.

### UC-6 — Run the studio day-to-day

Owner logs into admin: checks open orders, moves an order from pending to stitching when yarn is on the hook, marks shipped/delivered, hides a sold-out or retired piece without breaking old order history, tweaks the announcement bar (“Made to order… · delivery in 10–15 working days”), and downloads a CSV for the month.

### UC-7 — Local pickup instead of delivery

At checkout the customer chooses pickup. Address fields can stay empty; the order still records contact details and lines so the studio knows who is collecting what.

### UC-8 — Sample / demo checkout (current interim)

Until PayFast is integrated, placing an order can create a **sample** order so the UI and admin can be tested end-to-end without taking money. Confirmation copy should stay honest that no payment was taken. This is intentional scaffolding, not production payment.

### UC-9 — Real paid order (target with PayFast)

Checkout collects details → Django creates an unpaid order → browser goes to PayFast → customer pays with JazzCash, Easypaisa, card, bank, or Raast → PayFast webhook marks the order paid → studio only then stitches. Declined/abandoned payments never appear as work to start. See `PAYMENT_RESEARCH.md`.

---

## Domain concepts (mental model)

| Concept | Meaning |
| --- | --- |
| **Product** | A catalog piece with slug, price, story, care, images, category |
| **Variant** | Color or size option; may have stock or be made-to-order |
| **Bag / cart** | Client-side shopping bag before checkout |
| **Order** | Confirmed purchase attempt with lines, address/method, totals, status |
| **Order status** | pending → stitching → shipped → delivered (or cancelled) |
| **Custom request** | Lead for a commission, not yet an order |
| **Stitch signup** | Email list for drops |
| **Studio settings** | Announcement text, gift-wrap price, display font |
| **Sample order** | Checkout path that did not take real payment |

Categories used in the seed/catalog thinking: **Wear**, **Home**, **Baby**, **Custom**.

---

## Brand & UX principles (short)

- Feel: welcoming, handmade, a little playful — a studio, not a warehouse.
- Soft neo-brutalism: visible 2px plum borders, hard lilac offset shadows, rounded corners, cream paper background.
- No pure black, no blurry shadows, no glassmorphism, no purple-gradient SaaS look.
- Motion: hover and press only; respect reduced motion.
- Brand name **Heliant Hook** should read as a hero-level signal on branded surfaces, not only as nav text.

Full tokens and component recipes: `HELIANT_DESIGN_SYSTEM.md`. Exact page contracts: `HELIANT_DEVELOPMENT_PLAN.md`.

---

## API surface (high level)

All under `/api/v1/`. Typical capabilities the frontend already leans on:

- List / fetch products for shop and home
- Create checkout orders
- Contact messages, custom requests, stitch-list signups
- Customer account session and “my orders”
- Owner admin: products, orders, customers, reports, studio settings

Exact paths live in `backend/catalog/urls.py`, `backend/studio/urls.py`, and the helpers under `frontend/src/lib/`.

---

## What is built vs what is next

**In product today (conceptually):** full storefront routes, bag, checkout shell, account, policies, custom/contact/stitch forms, React admin for catalog and orders, Django models and APIs for catalog + studio.

**Next major piece:** replace sample payment with **PayFast hosted checkout** and webhook-confirmed paid status, without collecting raw card data on Heliant servers. Do not add Stripe for this Pakistan PKR shop.

---

## How to use this guide

- New to the project → read **What this project is**, **Use cases**, then skim the **customer** and **owner** walkthroughs.
- Implementing UI → follow `HELIANT_DEVELOPMENT_PLAN.md` page contracts and `HELIANT_DESIGN_SYSTEM.md`.
- Wiring money → follow `PAYMENT_RESEARCH.md` before touching checkout.
- Explaining the business to someone else → start with the use cases table and the handmade advance-payment policies.

---

*Heliant Hook — soft things, stitched slowly.*
