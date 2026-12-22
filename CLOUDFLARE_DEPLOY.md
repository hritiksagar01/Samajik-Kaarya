# Deploying to Cloudflare Pages

This project is ready to deploy on **Cloudflare Pages** (free tier supported) with built-in **Pages Functions** (`functions/`) and **Cloudflare KV** persistence — **no Node server or external database required**.

> The original Express server ([server.js](./server.js)) is still included if you ever want to run the site on a traditional Node host (`npm start`).

---

## Option A: Git-Connected Deploy (Recommended — Auto-Deploys)

1. Push this project folder to a GitHub or GitLab repository.
   - `.env`, `.dev.vars`, `node_modules/`, and `dist/` are already in `.gitignore`.
2. In the [Cloudflare Dashboard](https://dash.cloudflare.com/), go to **Workers & Pages → Create → Connect to Git**.
3. Select your repository and configure the build:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy` *(uses [wrangler.toml](./wrangler.toml) + [worker.js](./worker.js) + `dist/` automatically)*
4. Click **Save and Deploy**.
   - Your public website, official PDF dossier, images, API routes (`/api/*`), and SPA routes (`/`, `/admin/login`, `/admin`) go live immediately!

> If you instead created a **classic Pages** project manually, change the **Deploy command** to `npx wrangler pages deploy dist` (or run `npm run cf:pages:deploy`).

---

## Step 2: Enable Persistent Storage (CMS, Image Uploads & Grievance Inbox)

1. Go to **Storage & Databases → KV → Create a namespace**.
   - Name it e.g. `gjf-site-data`.
2. Open your Pages project → **Settings → Functions → KV namespace bindings → Add binding**:
   - **Variable name:** `GJF_DATA` *(must match exactly)*
   - **KV namespace:** select `gjf-site-data`
   - Add it for **Production** (and **Preview** if desired).

> Until `GJF_DATA` is bound, the public site still renders cleanly using the built-in defaults, and write actions (saving CMS edits, uploading photos, or submitting grievances) return a clear `503` setup message so no submissions are silently lost.

---

## Step 3: Set Admin Login Secrets

Open your Pages project → **Settings → Environment variables → Add variable** (for **Production**, mark secrets as **Encrypt**):

| Variable | Example / Notes |
| --- | --- |
| `ADMIN_EMAIL` | `admin@gaurishankarfoundation.org` |
| `ADMIN_PASSWORD` | A strong password of your choice |
| `JWT_SECRET` | Long random string (32+ characters) |

After adding KV and Environment Variables, go to **Deployments** and click **Retry deployment** (or push a commit) so the new bindings take effect.

---

## Option B: One-Command CLI Deploy (Wrangler)

```bash
# 1. Authenticate with Cloudflare
npx wrangler login

# 2. Build & deploy static site + Pages Functions
npm run cf:deploy
```

Then complete Steps 2 & 3 above in the Cloudflare Dashboard (or uncomment `[[kv_namespaces]]` in `wrangler.toml` with your KV namespace ID).

---

## Local Testing with Cloudflare Pages Runtime

```bash
# Copy dev secrets template and edit values
copy .dev.vars.example .dev.vars

# Build and run locally using Wrangler Pages Dev + local KV
npm run cf:dev
```

## Notes on Limits & Assets
- **PDFs & static images:** Served directly from Cloudflare's global CDN (`public/docs/` & `public/images/`).
- **CMS-uploaded images:** Stored in Cloudflare KV (`upload:<filename>`) and served at `/uploads/<filename>` (supports images up to 25 MB, matching Cloudflare KV's single-value limit).
- **SPA routing:** Because there is no `404.html`, Cloudflare Pages automatically serves `index.html` for `/admin` and `/admin/login` without needing a `_redirects` wildcard rule.
