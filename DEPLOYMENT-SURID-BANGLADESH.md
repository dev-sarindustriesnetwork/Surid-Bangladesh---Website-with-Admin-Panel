# SURID Bangladesh — Production Deployment

Target domain: https://suridbangladesh.com
Server: 103.112.62.157
Host: delta.cloudswebserver.com
DNS: dns7.cloudswebserver.com / dns8.cloudswebserver.com

## Build
npm ci
npm run predeploy
npm run start

## Production environment
Configure secrets outside source control:
- Database variables required by the existing app
- SSLCOMMERZ_STORE_ID
- SSLCOMMERZ_STORE_PASSWORD
- SSLCOMMERZ_IS_SANDBOX=false after sandbox validation
- NEXT_PUBLIC_SITE_URL=https://suridbangladesh.com

## Hosting requirement
This is a Next.js application and must run on a Node.js-capable hosting environment. Do not deploy it as a static/PHP site unless the application is first converted to a static-compatible architecture.

## Payment go-live gate
Before live SSLCOMMERZ:
- HTTPS production callbacks configured
- sandbox transaction validated
- server-side amount/currency/status validation tested
- duplicate callbacks handled idempotently
- manual payment proof storage private
- finance verification permissions tested

## Smoke tests
/, /donate, /donation-status, /admin/login, /admin/donations, /admin/payment-settings
