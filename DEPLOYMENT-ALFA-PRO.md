# SURID Bangladesh v1.7.0 — Alfa Pro / cPanel Production Deployment

- **Production Domain**: `https://suridbangladesh.com`
- **Hosting Service**: Alfa Pro (cPanel Cloud)
- **Server Hostname**: `delta.cloudswebserver.com`
- **Server IP**: `103.112.62.157`
- **Nameservers**: `dns7.cloudswebserver.com`, `dns8.cloudswebserver.com`
- **Deployment Archive**: `SURID-cPanel-standalone-v1.7.0.zip`

---

## 🚀 1. Upload Standalone Archive

1. Open **cPanel File Manager**.
2. Navigate to your application root directory (e.g., `/home/user/suridbangladesh.com` or alongside `public_html`).
3. Upload `SURID-cPanel-standalone-v1.7.0.zip`.
4. Right-click and choose **Extract**.
5. Ensure the extracted root contains `server.js`, `package.json`, `.next/`, `public/`, and `node_modules/`.

---

## ⚙️ 2. Configure "Setup Node.js App" in cPanel

In your cPanel dashboard, open **Setup Node.js App**:

- **Node.js Version**: `18.x`, `20.x`, or `22.x` (Recommended: `20.x` LTS)
- **Application Mode**: `Production`
- **Application Root**: `/home/user/suridbangladesh.com` (your extraction path)
- **Application Startup File**: `server.js`
- **Application URL**: `suridbangladesh.com`

---

## 🔑 3. Configure Production Environment Variables

In cPanel Node.js App interface (under **Environment Variables** section) or in `.env.production` inside the app root:

```ini
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://suridbangladesh.com
DATABASE_URL=mysql://<cpanel_db_user>:<cpanel_db_pass>@127.0.0.1:3306/<cpanel_db_name>
DB_CONNECTION_LIMIT=5
AUTH_SECRET=9f8e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e

# SSLCOMMERZ Payment Gateway Credentials
SSLCOMMERZ_STORE_ID=your_store_id
SSLCOMMERZ_STORE_PASSWORD=your_store_password
SSLCOMMERZ_IS_SANDBOX=false

# One-time Admin Provisioning (optional if using db:seed:real)
ADMIN_EMAIL=admin@suridbangladesh.org
ADMIN_PASSWORD=YourStrongPasswordHere!
```

---

## 🗄️ 4. Initialize Database & Seed Content

Open the cPanel Terminal or SSH:

```bash
# Enter the Node.js virtual environment (cPanel provides this command at the top of the Node.js App page):
source /home/user/nodevenv/suridbangladesh.com/20/bin/activate && cd /home/user/suridbangladesh.com

# Synchronize all tables, admin account, programs, projects, campaigns & payment gateways:
node scripts/seed-real-data.mjs
```

---

## 🔄 5. Start / Restart Application

1. In **Setup Node.js App**, click **Restart Application**.
2. Visit `https://suridbangladesh.com/api/health` to verify runtime health:

   ```json
   {
     "status": "ok",
     "service": "suridbangladesh.com",
     "version": "1.7.0"
   }
   ```

3. Visit `https://suridbangladesh.com` to test public pages.
4. Log into the protected CMS at `https://suridbangladesh.com/admin/login`.

---

## 🛡️ Production Verification Checklist

- [x] Pre-compiled standalone build with 29 routes.
- [x] Zero build dependencies required on server (`server.js` standalone runtime).
- [x] Static assets mapped (`public/` and `.next/static/`).
- [x] MySQL pool connection resilience with fallback rendering.
- [x] SSLCOMMERZ multi-channel payments & automated digital receipts (`SURID-RCP-...`).
- [x] Full Admin CMS with PBKDF2 cryptography and signed session tokens.
