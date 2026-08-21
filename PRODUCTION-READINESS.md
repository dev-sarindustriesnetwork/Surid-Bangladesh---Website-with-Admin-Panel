# SURID Bangladesh v1.5.3 — Production readiness

## Target

- Domain: https://suridbangladesh.com
- Host: delta.cloudswebserver.com
- IP: 103.112.62.157
- Runtime: Node.js + Next.js
- Database: MySQL
- ORM: Drizzle

## Local verification

```bash
npm ci
npm run db:generate
npm run build
npm run start
```

Check:

```text
http://localhost:3000/
http://localhost:3000/api/health
http://localhost:3000/admin/login
```

## Server deployment

1. Create MySQL database/user in cPanel.
2. Configure the Node.js application.
3. Upload the source excluding local `node_modules` and `.next`.
4. Set production environment variables in cPanel.
5. Run `npm ci`.
6. Run `npm run db:generate`.
7. Run `npm run db:migrate`.
8. Run `npm run build`.
9. Restart the Node.js application.
10. Provision the first administrator:
   `npm run admin:provision`
11. Remove `ADMIN_PASSWORD` after provisioning.
12. Verify `/api/health` returns HTTP 200.
13. Verify public routes and `/admin`.
14. Verify SSL, DNS and email.
15. Take and verify a database backup.

## Security

Never commit:

- `.env`
- database passwords
- `AUTH_SECRET`
- payment secrets
- SMTP passwords
- administrator password

## Current scope

The foundation includes MySQL/Drizzle, protected admin authentication, CMS database entities, Programs create/delete flow, read-only resource lists, health monitoring, security headers, SEO robots/sitemap and Alfa Pro deployment documentation.

Before accepting public donations, payment gateway credentials, webhook signature verification, transaction reconciliation, receipt generation and finance-role controls must be implemented and tested against the actual provider sandbox.
