# Ankle Social Hub — by Ankle Gaming

A responsive, multi-platform social media management SaaS frontend inspired by Buffer and crafted around Ankle Gaming's brand identity and luminous modern SaaS UI tokens.

## Project Structure

```text
Ankle-Social-Hub/
├── public/                 # Static brand assets, demo media SVGs & SPA _redirects
├── scripts/                # Post-build SPA static route entry generator
├── src/
│   ├── assets/             # Ankle Gaming logo & mark assets
│   ├── components/         # Reusable UI components, modals, skeletons & icons
│   ├── context/            # Shared workspace React Context & local persistence
│   ├── data/               # Realistic clearly-labelled Ankle Gaming demo data
│   ├── layouts/            # AppShell sidebar + topbar workspace layout
│   ├── pages/              # Landing, Auth, Dashboard, Composer, Channels, Calendar, Queue, Analytics, Settings
│   ├── App.jsx             # React Router v6 route configuration
│   ├── main.jsx            # Application root mount
│   └── index.css           # Tailwind CSS + custom design tokens
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── render.yaml             # Render Static Site Blueprint configuration
```

## Included Pages & Routes

- `/` — **Landing Page** (Hero, interactive workspace preview, features, supported platforms, how it works, brand footer)
- `/login` — **Sign In** (Validated login + 1-click Demo Workspace access)
- `/register` — **Registration** (Workspace setup + password strength indicator)
- `/forgot-password` — **Forgot Password** (Simulated recovery link flow)
- `/dashboard` — **Dashboard** (Connected accounts, total/scheduled/published/failed KPIs, momentum chart, upcoming queue, recent activity)
- `/create-post` — **Create Post** (Multi-platform selector, caption editor, image/video upload + demo media library, hashtags, per-network customization, live native preview, draft/publish/schedule controls)
- `/channels` — **Social Channels** (Instagram, Facebook, LinkedIn, X, Google Business Profile cards & connection states)
- `/calendar` — **Content Calendar** (Month, Week & Day views with scheduled post indicators & slot scheduling)
- `/queue` — **Publishing Queue** (Scheduled, Drafts, Published & Failed tabs with edit, reschedule & retry flows)
- `/analytics` — **Social Media Analytics** (Followers, engagement, reach & impressions KPIs, growth trend, audience insights, sentiment donut, platform comparison table, optimal posting heatmap, CSV export)
- `/settings` — **Settings** (Profile, account/security & notification preferences)

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Render Static Site Deployment

```bash
npm install
npm run build
```

### Render Static Site Settings
- **Service Type:** Static Site
- **Branch:** `main`
- **Root Directory:** *(leave blank — `package.json` is at the repository root)*
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Redirects / Rewrites:** Source `/*` → Destination `/index.html` → Action `Rewrite` *(also pre-configured in `render.yaml` and `scripts/generate-spa-routes.mjs`)*
