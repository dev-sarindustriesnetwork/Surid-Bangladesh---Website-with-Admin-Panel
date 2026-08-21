# SURID Bangladesh — Oxira-inspired Next.js codebase

Clean-room reconstruction of a SURID Bangladesh NGO website architecture inspired by the supplied Oxira Framer template. This package does not contain the original Oxira source code or proprietary template assets.

## Run

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Verification

Run the complete static/build gate before deployment:

```bash
npm run verify
```

This runs ESLint, TypeScript checking, and the production Next.js build.

## Security

- Production authentication requires `AUTH_SECRET`; no default production admin password or signing secret is accepted.
- Admin sessions use server-side cryptographic primitives and strict payload validation.
- Financial status changes and their audit records are written transactionally.
- Security response headers are configured in `next.config.ts`.
- GitHub Actions runs lint/type-check/build verification and scheduled CodeQL analysis.
- Dependabot monitors npm and GitHub Actions dependencies.
- See [`SECURITY.md`](./SECURITY.md) for vulnerability reporting.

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

## Production foundation

- MySQL + Drizzle schema and database layer.
- Migration/configuration scripts.
- Production health endpoint at `/api/health`.
- Server-only database connection pooling.
- Production `.env.example` and secret-handling guidance.
- Alfa Pro/cPanel deployment documentation.
- CMS entities for programs, projects, campaigns, posts, impact, contacts, newsletters and donations.
- Protected `/admin` route surface and signed HTTP-only admin sessions.
- Interactive CMS management for core content entities.
- Payment ledger with receipt issuance for bKash, Nagad, Rocket, Bank Wire, and Cheque.
- SSLCOMMERZ checkout initiation, callbacks/IPN, transaction validation, verified status transitions and audit receipts.
- Real-time donor verification portal at `/donation-status`.
