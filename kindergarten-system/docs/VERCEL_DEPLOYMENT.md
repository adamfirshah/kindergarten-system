# Vercel deployment

## Single-domain deployment (current)

Use **one** Vercel project for landing + portal + admin on the same URL (e.g. `kindergarten-system-r2am.vercel.app`).

### Vercel project settings

| Setting | Value |
|--------|--------|
| **Root Directory** | `apps/landing` (or `kindergarten-system/apps/landing` if the repo root is the parent folder) |
| **Include source files outside Root Directory** | **Enabled** (required for `build-vercel.mjs` to build portal/admin) |
| **Framework** | Vite (or leave on auto; `apps/landing/vercel.json` overrides build) |
| **Build Command** | Use repo `vercel.json`: `node ../../scripts/build-vercel.mjs` |
| **Output Directory** | `dist` |
| **Install Command** | `cd ../.. && npm ci` |

If the dashboard still runs only `vite build` for landing, portal and admin will **not** be copied into `dist`, and **Log in** will 404 at `/portal/`.

### Environment variables (Vercel → Project → Settings → Environment Variables)

Set for **Production** (and Preview if you test PRs):

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Optional:

- `VITE_PORTAL_URL` — only if portal lives on a **different** domain than landing (normally omit; login uses `https://your-domain/portal/`)

Redeploy after changing env vars.

**If `/portal/` is a blank dark page:** the production JS bundle was almost certainly built **without** these variables. Open DevTools → Network → `index-*.js` is 200, but the app crashes or never loads login. Fix: add both `VITE_*` vars for **Production**, then **Deployments → Redeploy** (not “promote” alone). Local `.env` is not uploaded to Vercel.

### Supabase Auth URLs

In Supabase → Authentication → URL configuration, add:

- Site URL: `https://kindergarten-system-r2am.vercel.app/portal/` (or your custom domain)
- Redirect URLs: include  
  `https://kindergarten-system-r2am.vercel.app/portal/**`  
  `https://kindergarten-system-r2am.vercel.app/admin/**`

### After deploy

- Landing: `https://kindergarten-system-r2am.vercel.app/`
- Portal login: `https://kindergarten-system-r2am.vercel.app/portal/`
- Super Admin (after login redirect): `https://kindergarten-system-r2am.vercel.app/admin/`

Local dev is unchanged: landing `:5173`, portal `:5174`, admin `:5175`.

Use one Vercel project with Root Directory `kindergarten-system/apps/landing` and enable source files outside the Root Directory. The checked-in `apps/landing/vercel.json` sets the install command, combined build command and output directory. Remove conflicting dashboard overrides if present.

- `/` serves the landing.
- `/portal/` serves branch admin, teacher, parent and accountant accounts.
- `/admin/` serves superadmin accounts.

The login link opens `/portal/`. After the account role is loaded, superadmin is redirected to `/admin/`; other recognised roles opening `/admin/` are redirected to `/portal/`. Sessions share the same origin. These redirects do not replace database RLS or RPC authorization.

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the Vercel project (publishable/anon key only), since this project now builds the authenticated apps too. Configure the production authentication URLs in Supabase. Deploy a branch containing these changes and redeploy after environment changes. `VITE_PORTAL_URL` is no longer needed for this setup.

Run `npm run build:vercel` locally. It builds all three apps with separate asset bases and copies portal/admin into the landing output directory. Local development ports remain unchanged.

