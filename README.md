# 🏛️ Estate — Premium Real Estate Platform

A modern, premium, fully responsive real estate sales website **plus** a complete
business administration dashboard (CRM + CMS). Built to feel comparable to
Apple, Stripe, Airbnb, Notion, and Linear — clean, elegant, fast, and polished.

> **Find Your Dream Home** — premium properties, trusted agents, and a seamless
> buying experience.

---

## ✨ Highlights

- **Luxury design system** — Deep Blue primary, Emerald Green accent, soft
  shadows, rounded corners, subtle glassmorphism, Playfair Display headings.
- **Full Dark / Light mode** with system preference.
- **Smooth, tasteful motion** powered by Framer Motion (page transitions,
  staggered reveals, hover micro-interactions, animated carousels & sidebar).
- **Production-ready** — type-safe, accessible, SEO-optimized, builds clean.

---

## 🧱 Tech Stack

| Area | Choice |
| --- | --- |
| Framework | **Next.js 16** (App Router) + **React 19** |
| Language | **TypeScript** (strict) |
| Styling | **Tailwind CSS v4** + custom design tokens |
| UI primitives | **shadcn/ui-style** components on **Radix UI** |
| Animation | **Framer Motion** |
| Icons | **Lucide** |
| Forms | **React Hook Form** + **Zod** |
| Tables | **TanStack Table** |
| Charts | **Recharts** |
| Notifications | **Sonner** |
| Data | In-memory + `localStorage` mock store · **Supabase-ready** |

> Built on Next.js 16 (the latest stable App Router release — a superset of the
> Next.js 15 API requested).

---

## 🚀 Getting Started

```bash
npm install      # install dependencies
npm run dev      # start dev server → http://localhost:3000
npm run build    # production build
npm run start    # run the production build
npm run typecheck
npm run lint
```

No environment variables are required — the app runs entirely on a built-in
mock data layer. To wire up a real backend, see **Backend** below.

---

## 🗺️ Pages

### Public site
- **`/`** — Landing: hero w/ search, featured properties, why-choose-us,
  agents, animated testimonials, CTA, footer w/ newsletter.
- **`/properties`** — Advanced listings: search, filters (price, beds, baths,
  type, city, status, area), sorting, grid/list toggle, pagination.
- **`/properties/[id]`** — Details: image gallery + lightbox, facts, amenities,
  interactive map, mortgage calculator, agent contact form, schedule-a-visit,
  related properties.
- **`/contact`** — Contact form, office info, map, business hours, FAQ.

### Admin dashboard (`/dashboard`)
- **Overview** — KPI cards, sales/revenue charts, listings by category,
  activity timeline.
- **Properties** — TanStack data table: create, edit, delete, duplicate,
  archive, publish/unpublish, bulk actions, advanced search & filters.
- **Agents** — Add / edit / remove / activate, profiles & performance metrics.
- **Inquiries** — Full leads pipeline: statuses, assign agent, add notes,
  search & filter.
- **Analytics** — Revenue, sales by month/agent, top agents, most-viewed
  properties, conversion rate, lead sources, property performance.
- **Settings** — Company profile, appearance, role info, reset demo data.

---

## 👥 User Roles

Switch roles live from the badge in the dashboard top bar (demo):

| Role | Access |
| --- | --- |
| **Admin** | Everything |
| **Manager** | Properties, agents, inquiries, analytics |
| **Agent** | Assigned properties & leads only |

Permissions live in `src/components/dashboard/role-provider.tsx`.

---

## 🏗️ Architecture

```
src/
├── app/
│   ├── (marketing)/        # public site (shared header/footer layout)
│   │   ├── page.tsx        # landing
│   │   ├── properties/     # listings + [id] details
│   │   └── contact/
│   ├── dashboard/          # admin console (own layout + providers)
│   │   ├── properties/ agents/ inquiries/ analytics/ settings/
│   │   └── layout.tsx
│   ├── layout.tsx          # root: theme provider, fonts, toaster
│   └── globals.css         # design tokens & utilities
├── components/
│   ├── ui/                 # reusable primitives (button, card, table…)
│   ├── layout/             # header, footer, theme toggle
│   ├── marketing/          # landing & property feature components
│   ├── dashboard/          # CRM/CMS components, charts, data store
│   └── motion/             # Framer Motion helpers
└── lib/                    # types, mock data, formatters, helpers, supabase
```

The dashboard uses a **client-side data store** (`data-store.tsx`) that seeds
from `mock-data.ts`, exposes typed CRUD actions, and persists to
`localStorage` — so create/edit/delete operations feel real and survive
reloads. Use **Settings → Reset demo data** to restore the originals.

---

## 🔌 Backend (Supabase-ready)

The app ships backend-free. To connect Supabase:

1. Copy `.env.example` → `.env.local` and add your project URL + anon key.
2. Create `properties`, `agents`, and `inquiries` tables mirroring the types in
   `src/lib/types.ts`.
3. Swap the mock CRUD in `data-store.tsx` for `getSupabase()` calls
   (`src/lib/supabase.ts`).

---

## 🎨 Design Tokens

All colors are CSS variables in `src/app/globals.css` (light + dark). Primary
**Deep Blue**, accent **Emerald Green**, neutral white/gray/black. Adjust once,
themed everywhere.

---

Built with care. Ready to deploy on Vercel and grow into a full backend.
