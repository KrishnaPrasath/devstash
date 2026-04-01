# Current Feature

Prisma + Neon PostgreSQL Setup

## Status

<!-- Not Started|In Progress|Completed -->

In Progress

## Goals

Set up Prisma ORM with Neon PostgreSQL (serverless) as the database layer.

### Requirements

- Use Neon PostgreSQL (serverless)
- Create initial schema based on data models in project-overview.md (this will evolve)
- Include NextAuth models (Account, Session, VerificationToken)
- Add appropriate indexes and cascade deletes
- Always use migrations — never db push

### Important Notes

- Use **Prisma 7** (has breaking changes — read upgrade guide before implementing)
- Two Neon branches: `development` (DATABASE_URL) and `production`
- Always run `prisma migrate dev` for schema changes, `prisma migrate deploy` for production

## Notes

### References

- @context/project-overview.md
- @context/coding-standards.md
- @context/features/database-spec.md
- Prisma 7 upgrade guide: https://www.prisma.io/docs/orm/more/upgrade-guides/upgrading-versions/upgrading-to-prisma-7
- Prisma + Postgres quickstart: https://www.prisma.io/docs/getting-started/prisma-orm/quickstart/prisma-postgres

## History

<!-- Keep this updated. Earliest to latest -->

- Project setup and boilerplate cleanup.
- Dashboard UI Phase 1: Initialized shadcn/ui (Radix Nova, Geist font), moved app/ to src/app/, set up Tailwind v4 CSS config, built full-width TopBar with DevStash branding + search + action buttons, dark mode by default. (Completed)
- Dashboard UI Phase 2: Built collapsible sidebar with Types (icon links to /items/[slug]), Favorites + All Collections sections, user avatar area at bottom. Desktop width-transition collapse, mobile fixed overlay drawer. Added /items/[type] placeholder route. (Completed)
- Dashboard UI Phase 3: Built main content area — 4 stats cards, collections grid with CollectionCard (colored left border, type icons), PinnedSection and RecentSection (top 10) using shared ItemRow component. All server components. (Completed)
- Prisma + Neon PostgreSQL setup started.
