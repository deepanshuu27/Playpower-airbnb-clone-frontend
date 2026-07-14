# Production Architecture

A visual diagram lives in **[`docs/architecture.html`](docs/architecture.html)**
— open it in any browser (it is self-contained and theme-aware). This document
explains the thinking and how the shipped app maps onto it.

## What was actually built (this repo)

- **Frontend:** React + Vite SPA. Server-renderable in principle; here it's a
  static build. Loads data from the API with a static JSON fallback.
- **Backend:** a single stateless Node/Express service exposing `GET /api/listing`.
- **Data:** one plain-data module (no database needed for a single listing).

That covers the **Clients → Render** tiers plus a minimal **Listings** service in
the diagram. Everything below is how it grows to marketplace scale.

## Scaling strategy by layer

**Frontend.** Ship as a server-rendered app (Next.js) so listing pages are
SEO-friendly and fast on first paint. Serve HTML and assets from a **global CDN**;
use **ISR / edge caching** so popular listing pages are cached and revalidated,
not rendered per request. Photos go through an **image CDN** that resizes and
converts to WebP/AVIF on the fly (`srcset` on the client), which is the single
biggest bandwidth win for an image-heavy product.

**Backend.** Break the monolith into **stateless microservices** (Listings,
Search, Booking, Payments, Pricing, Reviews, Messaging, Users) running as
containers on Kubernetes, each **horizontally autoscaled** and owning its own
database. A **BFF/GraphQL** layer aggregates them into one client-shaped payload,
sitting behind an **API gateway + load balancer** that handles auth, rate
limiting, retries, and circuit breaking.

**Storage.** Polyglot persistence:
- **PostgreSQL** as the system of record — **primary + read replicas** for
  read-heavy traffic, **sharded by region** as data grows.
- **Redis** for caching, sessions, rate limits, and short-lived availability
  holds during checkout.
- **Object storage (S3)** for original photos, fronted by the image CDN.

**Search.** A dedicated **OpenSearch/Elasticsearch** cluster powers geo + full-text
listing search with filters, facets, and ranking. It is kept in sync
**asynchronously**: services publish change events to **Kafka**, and an indexer
consumer updates the search index — so search never sits on the write path.

**Async & intelligence.** An **event bus** decouples slow work from requests:
image processing, notifications (email/SMS/push), and search indexing run in
**worker queues** with retries. Events also flow to an analytics **warehouse/data
lake**, and **ML services** handle search ranking, dynamic pricing, and fraud
detection.

**Deployment.** **CI/CD** (e.g. GitHub Actions) builds, tests, and deploys with
**preview URLs per PR** and **blue-green / instant rollback**. Infra is
**Terraform** (IaC); secrets in a vault; **feature flags** gate risky rollouts.
Cross-cutting **observability** (metrics, logs, traces) spans every tier.

## Key trade-offs

- **Cache aggressively, invalidate on events.** Listing pages change rarely, so
  edge-cache them and bust the cache when a `listing.updated` event fires.
- **Reads ≫ writes.** Browsing and search dominate, so scale reads with replicas,
  Redis, and CQRS read models rather than scaling the write primary.
- **Keep the request path short.** Anything that can be deferred (indexing,
  images, notifications, analytics) moves to the async tier.
