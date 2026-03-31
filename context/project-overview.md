# DevStash — Project Overview

## Problem (Core Idea)

Developers keep their essentials scattered:

- Code snippets in VS Code or Notion
- AI prompts in chat histories
- Context files buried in project directories
- Useful links buried in browser bookmarks
- Docs in random folders
- Commands in `.txt` files
- Project templates in GitHub Gists
- Terminal commands in bash history

This creates constant context switching, lost knowledge, and inconsistent workflows. DevStash solves this with **one fast, searchable, AI-enhanced hub** for all developer knowledge and resources.

---

## Users

| Persona | Primary Need |
|---|---|
| **Everyday Developer** | Fast access to snippets, prompts, commands, and links |
| **AI-first Developer** | Stores prompts, context files, workflows, system messages |
| **Content Creator / Educator** | Manages code blocks, explanations, and course notes |
| **Full-stack Builder** | Collects patterns, boilerplates, and API examples |

---

## Features

### A. Items & Item Types

Every piece of content is an **Item**. Items have a **type** that determines how they are stored, displayed, and routed.

Types fall into three categories:

| Category | Types |
|---|---|
| `text` | `snippet`, `prompt`, `note`, `command` |
| `url` | `link` |
| `file` | `file` *(pro only)*, `image` *(pro only)* |

**System types** are built-in and cannot be modified or deleted. Users may create **custom types** in a future release (Pro feature).

URL convention for type-filtered views: `/items/snippets`, `/items/prompts`, `/items/commands`, etc.

Items are accessible and creatable from a **quick-access drawer** anywhere in the app.

---

### B. Collections

Users organize items into **collections**. Key rules:

- A collection can contain items of any type.
- An item can belong to **multiple collections** (many-to-many).
- Collections have an optional `defaultTypeId` to pre-select a type when creating new items within them.

Example collections:

- *React Patterns* (snippets, notes)
- *Context Files* (files)
- *Python Snippets* (snippets)
- *Interview Prep* (snippets, notes, links)

---

### C. Search

Full-text and filtered search across:

- Item content
- Tags
- Titles
- Item types

---

### D. Authentication

Powered by **Auth.js v5** (formerly NextAuth v5):

- Email/password
- GitHub OAuth

---

### E. Core Features

- Favorite collections and items
- Pin items to top of lists
- Recently used / recently viewed items
- Import code from a local file
- Markdown editor for text-based types
- File upload for `file` and `image` types
- Add/remove items to/from multiple collections
- View which collections an item belongs to
- Export data in multiple formats (JSON / ZIP — Pro)
- Dark mode default, light mode optional

---

### F. AI Features (Pro only)

> During active development, all users can access AI features.

- AI auto-tag suggestions
- AI-generated summaries
- AI "Explain This Code"
- Prompt optimizer

---

## Data Model

> This is a working schema — not final. Migrations are used exclusively (no `db push`).

### USER *(extends Auth.js session user)*

| Field | Type | Notes |
|---|---|---|
| `id` | string | Primary key |
| `isPro` | boolean | Paid plan flag |
| `stripeCustomerId` | string? | Stripe customer reference |
| `stripeSubscriptionId` | string? | Subscription reference |

---

### ITEMTYPE

| Field | Type | Notes |
|---|---|---|
| `id` | string | |
| `name` | string | e.g. `snippet`, `prompt` |
| `slug` | string | URL-safe name, e.g. `snippets` |
| `icon` | string | Icon identifier |
| `color` | string | Hex color |
| `isSystem` | boolean | System types cannot be edited |
| `userId` | string? | Null for system types |

---

### ITEM

| Field | Type | Notes |
|---|---|---|
| `id` | string | |
| `title` | string | |
| `contentType` | enum | `text` \| `url` \| `file` |
| `content` | string? | Text content; null for file/url types |
| `url` | string? | For `link` type |
| `fileUrl` | string? | Cloudflare R2 URL; null for text/url types |
| `fileName` | string? | Original filename |
| `fileSize` | int? | Size in bytes |
| `description` | string? | |
| `language` | string? | Code language hint (optional) |
| `isFavorite` | boolean | |
| `isPinned` | boolean | |
| `createdAt` | DateTime | |
| `updatedAt` | DateTime | |
| `userId` | string | Owner |
| `typeId` | string | FK → ItemType |

---

### COLLECTION

| Field | Type | Notes |
|---|---|---|
| `id` | string | |
| `name` | string | e.g. "React Hooks" |
| `description` | string? | |
| `isFavorite` | boolean | |
| `defaultTypeId` | string? | Default item type for this collection |
| `createdAt` | DateTime | |
| `updatedAt` | DateTime | |
| `userId` | string | Owner |

---

### ITEMCOLLECTION *(join table)*

| Field | Type | Notes |
|---|---|---|
| `itemId` | string | FK → Item |
| `collectionId` | string | FK → Collection |
| `addedAt` | DateTime | When item was added to collection |

---

### TAG

| Field | Type | Notes |
|---|---|---|
| `id` | string | |
| `name` | string | |

> Items and Tags share a many-to-many relation via an implicit join table.

---

## Tech Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 16 / React 19 |
| Language | TypeScript |
| Database | Neon (PostgreSQL, serverless) |
| ORM | Prisma (verify latest stable — target v6+) |
| Caching | Redis *(evaluate need — optional)* |
| File Storage | Cloudflare R2 |
| Authentication | Auth.js v5 (NextAuth v5) |
| AI | OpenAI — `gpt-4.1-nano` *(verify model ID before use; "gpt-5-nano" does not exist)* |
| CSS | Tailwind CSS v4 |
| Components | shadcn/ui |

**Rendering strategy:** SSR pages with dynamic components where appropriate. API routes handle backend operations (item storage, file uploads, AI calls). Single monorepo.

**Database migrations:** Always use Prisma migrations (`prisma migrate dev` / `prisma migrate deploy`). **Never** use `prisma db push` to alter the schema.

---

## Monetization

### Free Tier

- 50 items total
- 3 collections
- All system types except `file` and `image`
- Basic search
- No file or image uploads
- No AI features

### Pro — $8/month or $72/year

- Unlimited items
- Unlimited collections
- `file` and `image` types with upload
- Custom item types *(coming later)*
- AI auto-tagging
- AI code explanation
- AI prompt optimizer
- Data export (JSON / ZIP)
- Priority support

> **Dev mode:** All users have full access during development. Pro gating is enforced in production.

---

## UI/UX

### General Principles

- Modern, minimal, developer-focused aesthetic
- Dark mode by default; light mode available
- Clean typography, generous whitespace
- Subtle borders and shadows
- Reference: Notion, Linear, Raycast
- Syntax highlighting for code blocks

### Layout

- **Sidebar + main content** — sidebar is collapsible
- **Sidebar:** Item type links (Snippets, Commands, Prompts, etc.) + latest collections
- **Main:** Grid of collection cards, color-coded by the most common item type they contain. Items within a collection are displayed as color-coded cards (border-colored by type).
- **Item detail:** Opens in a quick-access drawer (not a new page)
- **Mobile:** Sidebar becomes a drawer; desktop-first, mobile-usable

## Design References

### Screenshots

Refer to the screenshots below as a base for the dashboard UI. It doesn't have to be exact. Use it as a reference.

- @context/screenshots/dashboard-ui-main.png
- @context/screenshots/dashboard-ui-drawer.png

### Item Type Colors & Icons

| Type | Color | Hex | Icon |
|---|---|---|---|
| Snippet | Blue | `#3b82f6` | `Code` |
| Prompt | Purple | `#8b5cf6` | `Sparkles` |
| Command | Orange | `#f97316` | `Terminal` |
| Note | Yellow | `#fde047` | `StickyNote` |
| File | Gray | `#6b7280` | `File` |
| Image | Pink | `#ec4899` | `Image` |
| Link | Emerald | `#10b981` | `Link` |

### Micro-interactions

- Smooth transitions on state changes
- Hover states on cards
- Toast notifications for user actions
- Loading skeletons while data is fetched
