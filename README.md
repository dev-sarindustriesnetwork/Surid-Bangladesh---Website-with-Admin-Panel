# SURID Bangladesh — Oxira-inspired Next.js codebase

Clean-room reconstruction of a SURID Bangladesh NGO website architecture inspired by the supplied Oxira Framer template. This package does not contain the original Oxira source code or proprietary template assets.

## Branding foundation v1.1

- Centralized `lib/brand.ts`
- Reusable `components/Brand.tsx`
- SURID Header/Footer branding
- Local SVG brand assets
- Global CSS design tokens
- SEO metadata foundation
- Favicon configuration
- Fixed Autoprefixer `align-items:end` warning
- `.env.example` for site configuration

## Run

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Official logo assets

The uploaded SURID Bangladesh logo is preserved at:

`public/brand/source/surid-bangladesh-logo-original.png`

Derived production assets are in `public/brand/`:

- `logo-full.png` / `.webp` / `.svg`
- `logo-symbol.png` / `.webp` / `.svg`
- `logo-wordmark.png` / `.webp`
- `favicon.png`
- `asset-manifest.json`

The header uses `logo-symbol.png`; site metadata uses `favicon.png`.

## v1.3 visual branding phase

- Official uploaded SURID logo used in the hero and shared brand component.
- SURID green/gold/red visual palette applied through centralized tokens.
- Branded homepage hero, Bengali tagline and impact approach strip.
- Reusable section heading component.
- Story/insight cards and improved donation/partnership CTA.
- Responsive visual treatment for desktop, tablet and mobile.

## v1.4 dedicated pages

- Rebuilt About, Programs, Projects, Campaigns, Impact, News, Contact and Donate pages.
- Added consistent page-head and section-heading hierarchy.
- Added contact form structure and donation architecture.
- Added campaign/project/news content cards ready for CMS migration.
- Added impact metrics/reporting structure.
- Added responsive contact layout.

## v1.5 Alfa Pro production foundation

- Prepared for `suridbangladesh.com` on Alfa Pro.
- Added MySQL + Drizzle schema and database layer.
- Added migration/configuration scripts.
- Added production health endpoint at `/api/health`.
- Added server-only database connection pooling.
- Added production `.env.example` and secret-handling guidance.
- Added Alfa Pro/cPanel deployment documentation.
- Added initial CMS entities for programs, projects, campaigns, posts, impact, contacts, newsletters and donations.

## v1.5.1 Admin/Auth foundation

- Protected `/admin` route surface.
- Secure server-side PBKDF2 password hashing.
- Signed, HTTP-only admin session cookie.
- Admin login page.
- Initial CMS dashboard with database counts.
- Environment-driven first-admin provisioning script.
- Middleware protection for admin routes.

## v1.5.2 CMS foundation

- Added protected Programs CRUD create/delete flow.
- Added admin list views for Projects, Campaigns, News, Impact, Messages and Donations.
- Added CMS navigation groups.
- Added shared server-side form validation helpers.
- Public-page revalidation is triggered when programs change.
- Remaining resource editors can be expanded from the same typed Drizzle pattern.

## v1.6 Full Interactive CMS & Payment Foundation

- Full interactive management for Programs, Projects, Campaigns, News Stories, Impact Metrics, and Inquiries Inbox.
- Payment ledger with receipt issuance for bKash, Nagad, Rocket, Bank Wire, and Cheque.
- Real-time donor verification portal at `/donation-status`.

## v1.7.0 Complete SSLCOMMERZ Online Payment Integration

- Live SSLCOMMERZ checkout session initiation (`/api/payments/sslcommerz/initiate`).
- Direct payment redirect to SSLCOMMERZ with customer amount, reference code, and return URLs.
- Multi-action callback & IPN listener (`/api/payments/sslcommerz/callback`).
- Server-to-server transaction validation with automatic `VERIFIED` status transition and unique audit receipt generation (`SURID-RCP-...`).
- Dual-mode client donation interface with preset amounts (`৳500`, `৳1,000`, `৳2,500`, `৳5,000`, `৳10,000`).
- Complete production build with 29 optimized routes.
