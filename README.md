# Airbnb Listing Page — Pixel-Perfect Clone

A pixel-perfect clone of a real Airbnb listing page and its two overlay views,
built to match the reference at
[airbnb-clone-umber-two.vercel.app](https://airbnb-clone-umber-two.vercel.app)
visually and behaviourally (desktop only).

**Three views are implemented:**

| View | What it is |
|------|------------|
| **Listing page** | The full property page: header, hero gallery, overview, "Where you'll sleep", amenities, availability calendar, reviews (rating breakdown + topic chips + guest reviews), map/location, "Meet your host", and a "More stays nearby" carousel, plus a sticky booking column. |
| **Photo Tour** | Full-screen gallery opened from *Show all photos* or any hero image (~30 photos). Category thumbnails jump to per-room sections, and each room's title stays pinned beside its photos while you scroll. |
| **Lightbox** | Single-photo viewer opened from any Photo Tour image. Prev/next arrows, `←`/`→` keyboard navigation, `Esc` to close, and a `n / total` counter. |

---

## Tech stack

- **Frontend:** React 18 + Vite (plain JavaScript, no TypeScript), plain CSS with
  design tokens — no UI framework, so every pixel is under direct control.
- **Backend:** Node.js + Express — a small REST API (listing, live pricing quotes,
  reservations, paginated reviews, availability) with request logging and central
  error handling.
- **Database:** none required — the app shows a single listing, so the data lives
  in one plain-data file. It is structured so it could move to PostgreSQL by
  changing a single import (see [Architecture](#architecture)).
- **Icons:** hand-written inline SVGs (no icon library or web fonts).

> **Images:** the reference site is behind a bot checkpoint, so its exact photos
> could not be scraped. As agreed, close-matching **free stock photos**
> (Unsplash / pravatar) are used as stand-ins. Layout, spacing, typography, and
> all interactions match the reference; only the exact photos differ. To swap in
> the real photos, drop them into `frontend/public/images/rooms` using the same
> file names and re-run `node backend/export-json.js`.

---

## Running locally

Two terminals (backend + frontend):

```bash
# 1. Backend API (http://localhost:4000)
cd backend
npm install
npm start

# 2. Frontend (http://localhost:5173)
cd frontend
npm install
npm run dev
```

Then open **http://localhost:5173**. The Vite dev server proxies `/api/*` to the
backend automatically.

### Backend API

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/health` | Health check (status + uptime) |
| GET | `/api/listing` | The full listing |
| GET | `/api/listings` | Nearby listings (list) |
| GET | `/api/listings/:id` | A single listing by id |
| GET | `/api/search?maxPrice=&q=` | Filter nearby listings |
| GET | `/api/reviews?page=&limit=` | Paginated guest reviews |
| GET | `/api/availability` | Blocked dates + min-nights |
| GET | `/api/promos/:code` | Validate a promo code |
| GET | `/api/quote?checkIn=&checkOut=&guests=&promo=` | Live price breakdown (validated) |
| POST | `/api/reservations` | Create a reservation (checks conflicts) |
| GET | `/api/reservations` | List reservations |
| GET | `/api/reservations/:code` | Look up a reservation |

**What the backend actually does (not just CRUD):**
- **Pricing engine** (`lib/pricing.js`) — validates dates/guests and returns a
  full breakdown (nightly × nights + cleaning + service, a 10% weekly discount
  for 7+ nights, and promo codes). The booking card's price comes from here.
- **Promo codes** (`lib/promos.js`) — the "Get 10% off … Claim" card applies
  `WELCOME10`; the price drops live and the button shows "Applied ✓".
- **Booking conflict detection** — `POST /api/reservations` rejects stays that
  overlap a blocked date or an existing reservation (**409**), and enforces a
  minimum-nights rule (**400**).
- **Rate limiting** (`lib/rateLimit.js`) — per-IP fixed window; returns **429 +
  Retry-After** and `X-RateLimit-*` headers.
- **Request logging** + **central error handling** (typed HTTP errors → JSON).

Everything degrades gracefully to the bundled data if the API is offline.

---

## Deployment (full-stack)

The frontend calls the backend via `VITE_API_URL`; in dev it's empty (Vite
proxies `/api`), in production it points at the hosted backend.

**1. Backend → Render** (free tier)
- Push the repo to GitHub.
- Render → **New → Blueprint** and pick the repo (it reads [`render.yaml`](render.yaml)),
  or **New → Web Service** with Root = `backend`, Build = `npm install`,
  Start = `npm start`.
- Copy the resulting URL, e.g. `https://airbnb-clone-api.onrender.com`.

**2. Frontend → Vercel**
- Vercel → **New Project** → import the repo.
- Set **Root Directory = `frontend`** (framework auto-detects as Vite).
- Add an env var **`VITE_API_URL`** = the Render URL from step 1.
- Deploy → you get `https://your-app.vercel.app`.

CORS is already enabled on the API, so the Vercel frontend can call the Render
backend. If the backend is asleep/cold, the frontend falls back to the bundled
`listing.json` so the page still renders.

If you only want to run the frontend, it falls back to a bundled
`frontend/public/listing.json` when the backend is not running, so the page still
renders.

---

## Project structure & file summaries

```
Airbnb-Project/
├── backend/
│   ├── server.js          Express app + all API routes, logging, 404/error handling
│   ├── lib/
│   │   ├── pricing.js     Pricing engine: validates dates/guests → price breakdown
│   │   ├── promos.js      Promo/coupon codes (percentage discounts)
│   │   ├── rateLimit.js   Per-IP rate-limiting middleware (429 + Retry-After)
│   │   ├── dates.js       Date parsing, nights-between, range-overlap helpers
│   │   └── httpError.js   Small helper for HTTP-status-carrying errors
│   ├── data/
│   │   ├── listing.js     Single source of truth for ALL page content (plain data)
│   │   └── reservations.js  In-memory reservations store + conflict detection
│   ├── export-json.js     Writes data to frontend/public/listing.json (static fallback)
│   └── package.json
│
├── frontend/
│   ├── index.html         HTML shell
│   ├── vite.config.js     Vite config + /api proxy to the backend
│   ├── public/
│   │   ├── favicon.svg     Airbnb "belo" favicon
│   │   ├── listing.json    Static fallback copy of the listing data
│   │   └── images/         Room photos + host/co-host avatars
│   └── src/
│       ├── main.jsx        React entry point
│       ├── App.jsx         Loads data; owns Photo Tour + Lightbox overlay state
│       ├── api.js          fetchListing(): API first, static JSON fallback
│       ├── hooks.js        useLockBodyScroll, useScrollSpy, useScrolledPast
│       ├── components/
│       │   ├── Icons.jsx          All inline SVG icons + amenity/category lookups
│       │   ├── Header.jsx         Top nav: logo, search pill, host/globe/menu
│       │   ├── StickyNav.jsx      Compact section nav that slides in on scroll (scroll-spy)
│       │   ├── TitleBar.jsx       H1 title + Share / Save
│       │   ├── Gallery.jsx        Hero photo grid (1 large + 2x2); opens Photo Tour
│       │   ├── Overview.jsx       Type/capacity, Guest-favourite card, host row, highlights
│       │   ├── Description.jsx    Listing description with "Show more/less" + translated banner
│       │   ├── Sleep.jsx          "Where you'll sleep" cards
│       │   ├── Amenities.jsx      "What this place offers" (preview + Show-all trigger)
│       │   ├── AmenitiesModal.jsx Full amenities list, grouped by category (dialog)
│       │   ├── Availability.jsx   Calendar section heading
│       │   ├── Calendar.jsx       Two-month date-range picker (selectable)
│       │   ├── BookingColumn.jsx  Sticky right column: offer card + booking card + report
│       │   ├── Reviews.jsx        Guest-favourite score, breakdown bars, review cards
│       │   ├── LocationSection.jsx  Map placeholder + neighbourhood highlights
│       │   ├── Host.jsx           "Meet your host": profile card, co-hosts, host facts + details
│       │   ├── ThingsToKnow.jsx   Cancellation policy / House rules / Safety & property
│       │   ├── NearbyListings.jsx "More stays nearby" carousel with pager + arrows
│       │   ├── Footer.jsx         Minimal footer
│       │   ├── PhotoTour.jsx      Full-screen gallery overlay (modal)
│       │   └── Lightbox.jsx       Single-photo viewer overlay (modal)
│       └── styles/          One CSS file per component + global tokens
│
├── docs/
│   └── architecture.html   Production-scale architecture diagram (open in a browser)
│
├── render.yaml             Render blueprint for deploying the backend
└── ARCHITECTURE.md         Notes explaining the production architecture
```

Every source file starts with a short comment explaining what it does, so the
code is easy to follow top-to-bottom.

---

## Fidelity & behaviour highlights

- **Layout / type / colour** match the reference: Airbnb pink `#FF385C`, the
  Reserve gradient, 1120px content width, section spacing, and font stack.
- **Animations & motion:** hero/photo hover zoom + darken, sticky-nav slide-in,
  Photo Tour slide-up, Lightbox fade, button press states, smooth-scroll tabs.
- **Interaction & accessibility:**
  - Overlays are dialogs (`role="dialog"`, `aria-modal`) with **focus moved in on
    open and restored on close**, a **Tab focus trap**, and background scroll lock.
  - **Keyboard:** `Esc` closes overlays; `←`/`→` navigate the Lightbox.
  - Visible focus rings for keyboard users only; ARIA labels on icon buttons.
  - The sticky sub-nav uses **scroll-spy** to highlight the section in view and
    smooth-scrolls to sections.
- **Working calendar → live pricing:** selecting a date range updates the shared
  state, and the booking card's price + nights **recompute via the backend
  `/api/quote`** (e.g. 5 nights → ₹28,499, 3 nights → ₹18,501).
- **All amenities modal:** "Show all 50 amenities" opens a grouped dialog
  (Bathroom, Kitchen and dining, …) — a focus-trapped, Escape-closable modal.
