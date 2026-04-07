# Rumah Impian — Real Estate Platform

Modern, SEO-optimized real estate platform built with **Next.js 15**, **Tailwind CSS**, and **Framer Motion**. Designed for property listings, agent directory, location pages, and strong search visibility.

## Features

- **Homepage**: Hero with property search (location, type, price, buy/rent), featured properties, popular locations, top agents, latest listings, market insights
- **Property listings** (`/properti`): Grid/map view, filters (city, district, type, price, beds, baths, land size), pagination
- **Property detail** (SEO URLs): `/buy/{city}/{property-type}/{title}-{id}` and `/rent/...` with gallery, specs, map, agent card, inquiry form, related properties
- **Agent directory** (`/agents`) and **agent profile** (`/agents/{slug}`) with listings and contact
- **Location pages**: `/properties/{city}`, `/properties/{city}/{district}` with aggregated listings
- **SEO**: JSON-LD (RealEstateListing, RealEstateAgent), dynamic meta/OG, sitemap.xml, robots.txt, image alt text, internal linking
- **API**: `GET /api/properties`, `GET /api/agents`, `GET /api/search?q=` for predictive search

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS, Framer Motion
- **Data**: In-memory static data (see `lib/data-static.ts`). Optional: PostgreSQL + Prisma (schema in `prisma/schema.prisma`)

## Quick Start

```bash
# Install
npm install

# Development (no database required)
npm run dev
# Open http://localhost:3000

# Build
npm run build
npm run start
```

## Environment

Create `.env` from `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — Used for sitemaps, canonical URLs, and Open Graph. Set to your production URL.
- `DATABASE_URL` — Only needed if you switch from static data to Prisma. Format: `postgresql://user:password@host:5432/dbname`

## Database (Optional)

To use PostgreSQL and Prisma:

1. Set `DATABASE_URL` in `.env`.
2. Run `npx prisma generate` and `npx prisma db push`.
3. Seed: `npm run db:seed` (requires `tsx` and Prisma client).
4. Replace static data usage in API routes and pages with Prisma queries (e.g. `prisma.property.findMany()`).

## Project Structure

- `app/` — Next.js App Router pages and layout
- `components/` — React components (Header, Footer, PropertyCard, HeroSearch, etc.)
- `lib/` — `db.ts` (Prisma client), `seo.ts` (URLs, meta helpers), `data-static.ts` (fallback data)
- `prisma/` — Schema and seed for PostgreSQL

## SEO URL Structure

- Properties: `/buy/{city}/{property-type}/{title-slug}-{id}` and `/rent/...`
- Agents: `/agents/{agent-slug}`
- Locations: `/properties/{city}`, `/properties/{city}/{district}`

Sitemap: `/sitemap.xml`. Robots: `/robots.txt`.

## Logo / Assets

Place your logo at `public/profile/companyProfile.jpg` for the header. Other assets go in `public/`.

## Troubleshooting: Dev server / build cache (Windows + OneDrive)

If you see **`EINVAL: invalid argument, readlink '.next/app-build-manifest.json'`** or other `.next`/cache errors:

1. **Cause:** Corrupted or OneDrive-synced `.next` cache; Windows symlink behavior; or stale `node_modules`.
2. **Fix — run in project root (PowerShell):**

```powershell
# 1) Stop the dev server (Ctrl+C) if it is running.

# 2) Remove build cache and dependencies
Remove-Item -Path ".next" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item -Path "node_modules" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item -Path "package-lock.json" -Force -ErrorAction SilentlyContinue

# 3) Reinstall and run
npm install
npm run dev
```

Or use the clean script then reinstall:

```bash
npm run clean
del package-lock.json
npm install
npm run dev
```

3. **If problems persist (e.g. `MODULE_NOT_FOUND` for `@swc/helpers`):**  
   Move the project **out of OneDrive** (e.g. `C:\Dev\WEB_AGENT_PROPERTY`) or exclude `.next` and `node_modules` from OneDrive sync so they are not turned into placeholders or locked.

**Best practices:**

- Run `npm run clean` (or delete `.next` and `node_modules`) before major upgrades or after pulling big changes.
- Prefer a non-synced folder (e.g. `C:\Dev\`) for Next.js projects on Windows.
- Add `.next` and `node_modules` to `.gitignore` (Next.js does this by default).
