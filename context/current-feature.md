# Current Feature: Dashboard Collections — Live Data

## Status

Completed

## Goals

Replace dummy/mock collection data in the dashboard main area with real data from the Neon database via Prisma.

- Create `src/lib/db/collections.ts` with data-fetching functions
- Fetch collections directly in the server component (no mock data)
- Collection card border color derived from the most-used content type in that collection
- Show small icons of all types present in that collection
- Keep existing design/layout intact
- Update collection stats display with real counts

## Notes

- Do **not** add items inside cards yet — that's a later feature
- Reference: `context/screenshots/dashboard-ui-main.png` for layout
- Current mock data lives in `src/lib/mock-data.ts`

## History

<!-- Keep this updated. Earliest to latest -->

- Project setup and boilerplate cleanup.
- Dashboard UI Phase 1: Initialized shadcn/ui (Radix Nova, Geist font), moved app/ to src/app/, set up Tailwind v4 CSS config, built full-width TopBar with DevStash branding + search + action buttons, dark mode by default. (Completed)
- Dashboard UI Phase 2: Built collapsible sidebar with Types (icon links to /items/[slug]), Favorites + All Collections sections, user avatar area at bottom. Desktop width-transition collapse, mobile fixed overlay drawer. Added /items/[type] placeholder route. (Completed)
- Dashboard UI Phase 3: Built main content area — 4 stats cards, collections grid with CollectionCard (colored left border, type icons), PinnedSection and RecentSection (top 10) using shared ItemRow component. All server components. (Completed)
- Prisma 7 + Neon PostgreSQL setup: Installed Prisma 7 with PrismaPg driver adapter, created full schema (Auth.js v5 models + User/ItemType/Item/Collection/ItemCollection/Tag), prisma.config.ts for Prisma 7 config pattern, singleton prisma client in src/lib/prisma.ts. Node upgraded to v22.22.2. (Completed)
- Database seeding + tooling: Created prisma/seed.ts (idempotent upserts for User, 7 system ItemTypes, 6 Collections, 19 Tags, 8 Items with relations), configured seed command in prisma.config.ts migrations.seed, added scripts/test-db.ts for DB verification, added db:studio/db:status/db:test npm scripts. Initial migration applied (20260401171648_init). (Completed)
- Seed data per spec: Rewrote prisma/seed.ts — demo@devstash.io user (bcryptjs password hash, emailVerified), 7 system item types, 5 collections (React Patterns, AI Workflows, DevOps, Terminal Commands, Design Resources), 23 tags, 18 items across all types with real URLs and idempotent upserts. Installed bcryptjs. (Completed)
- Dashboard collections live data: Replaced dashboard mock stats, collections, pinned items, and recent items with Prisma-backed server queries. Collection cards now derive border color from the most-used content type and render icons for every type present in each collection. (Completed)
