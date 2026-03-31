# Current Feature

Dashboard UI Phase 3

## Status

<!-- Not Started|In Progress|Completed -->

In Progress

## Goals

This is phase 3 of 3 for the dashboard UI layout. Use the screenshot referenced below for how it should look. Use the data from the mock data file referenced below. Just import it directly for now until we implement a database.

### Requirements for phase 3

- The main area to the right
- Recent collections
- Pinned Items
- 10 Recent items
- 4 stats cards at the top for number of items, collections, favorite items and favorite collections (Not in screenshot)

## Notes

### References

- @context/screenshots/dashboard-ui-main.png
- @context/project-overview.md
- @src/lib/mock-data.ts
- @context/features/dashboard-phase-1-spec.md
- @context/features/dashboard-phase-2-spec.md

## History

<!-- Keep this updated. Earliest to latest -->

- Project setup and boilerplate cleanup.
- Dashboard UI Phase 1: Initialized shadcn/ui (Radix Nova, Geist font), moved app/ to src/app/, set up Tailwind v4 CSS config, built full-width TopBar with DevStash branding + search + action buttons, dark mode by default. (Completed)
- Dashboard UI Phase 2: Built collapsible sidebar with Types (icon links to /items/[slug]), Favorites + All Collections sections, user avatar area at bottom. Desktop width-transition collapse, mobile fixed overlay drawer. Added /items/[type] placeholder route. (Completed)
- Dashboard UI Phase 3 started.
