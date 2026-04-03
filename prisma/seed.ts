import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  // ─── Clean up legacy placeholder user ────────────────────────────────────

  const legacyUser = await prisma.user.findUnique({ where: { id: "user_1" } });
  if (legacyUser) {
    await prisma.user.delete({ where: { id: "user_1" } });
    console.log("🧹 Removed legacy placeholder user (user_1)");
  }

  // ─── User ─────────────────────────────────────────────────────────────────

  const passwordHash = await bcrypt.hash("12345678", 12);

  const user = await prisma.user.upsert({
    where: { email: "demo@devstash.io" },
    update: {},
    create: {
      id: "user_demo",
      name: "Demo User",
      email: "demo@devstash.io",
      emailVerified: new Date(),
      isPro: false,
    },
  });

  // Store hashed password via Account (credentials provider convention)
  await prisma.account.upsert({
    where: {
      provider_providerAccountId: {
        provider: "credentials",
        providerAccountId: user.id,
      },
    },
    update: {},
    create: {
      userId: user.id,
      type: "credentials",
      provider: "credentials",
      providerAccountId: user.id,
      access_token: passwordHash,
    },
  });

  console.log(`✓ User: ${user.email}`);

  // ─── Item Types (system) ──────────────────────────────────────────────────

  const itemTypeDefs = [
    { id: "type_snippet", name: "Snippet", slug: "snippets", icon: "Code",       color: "#3b82f6" },
    { id: "type_prompt",  name: "Prompt",  slug: "prompts",  icon: "Sparkles",   color: "#8b5cf6" },
    { id: "type_command", name: "Command", slug: "commands", icon: "Terminal",   color: "#f97316" },
    { id: "type_note",    name: "Note",    slug: "notes",    icon: "StickyNote", color: "#fde047" },
    { id: "type_file",    name: "File",    slug: "files",    icon: "File",       color: "#6b7280" },
    { id: "type_image",   name: "Image",   slug: "images",   icon: "Image",      color: "#ec4899" },
    { id: "type_link",    name: "Link",    slug: "links",    icon: "Link",       color: "#10b981" },
  ];

  for (const def of itemTypeDefs) {
    await prisma.itemType.upsert({
      where: { slug: def.slug },
      update: { name: def.name, icon: def.icon, color: def.color },
      create: { ...def, isSystem: true },
    });
  }

  console.log(`✓ Item types: ${itemTypeDefs.length} seeded`);

  // ─── Collections ──────────────────────────────────────────────────────────

  const collectionDefs = [
    { id: "col_react_patterns",   name: "React Patterns",    description: "Reusable React patterns and hooks",          defaultTypeId: "type_snippet", isFavorite: true  },
    { id: "col_ai_workflows",     name: "AI Workflows",      description: "AI prompts and workflow automations",        defaultTypeId: "type_prompt",  isFavorite: true  },
    { id: "col_devops",           name: "DevOps",            description: "Infrastructure and deployment resources",    defaultTypeId: "type_snippet", isFavorite: false },
    { id: "col_terminal_cmds",    name: "Terminal Commands", description: "Useful shell commands for everyday development", defaultTypeId: "type_command", isFavorite: true  },
    { id: "col_design_resources", name: "Design Resources",  description: "UI/UX resources and references",            defaultTypeId: "type_link",    isFavorite: false },
  ];

  for (const def of collectionDefs) {
    await prisma.collection.upsert({
      where: { id: def.id },
      update: { name: def.name, description: def.description, userId: user.id },
      create: { ...def, userId: user.id },
    });
  }

  console.log(`✓ Collections: ${collectionDefs.length} seeded`);

  // ─── Tags ─────────────────────────────────────────────────────────────────

  const allTagNames = [
    "react", "hooks", "typescript", "context", "compound-components",
    "ai", "prompt", "code-review", "documentation", "refactoring",
    "docker", "ci-cd", "deployment", "devops",
    "git", "shell", "process", "npm",
    "css", "tailwind", "ui", "design-system", "icons",
  ];

  for (const name of allTagNames) {
    await prisma.tag.upsert({ where: { name }, update: {}, create: { name } });
  }

  console.log(`✓ Tags: ${allTagNames.length} seeded`);

  // ─── Items ────────────────────────────────────────────────────────────────

  const itemDefs = [
    // ── React Patterns: 3 snippets ──────────────────────────────────────────
    {
      id: "item_react_1",
      title: "useDebounce Hook",
      description: "Delays updating a value until after a specified wait time",
      contentType: "text" as const,
      typeId: "type_snippet",
      language: "typescript",
      content: `import { useState, useEffect } from "react";

export function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}`,
      isFavorite: true,
      isPinned: false,
      tags: ["react", "hooks", "typescript"],
      collectionIds: ["col_react_patterns"],
    },
    {
      id: "item_react_2",
      title: "Context Provider Pattern",
      description: "Compound component with Context for shared state",
      contentType: "text" as const,
      typeId: "type_snippet",
      language: "typescript",
      content: `import { createContext, useContext, useState, ReactNode } from "react";

interface ThemeContextValue {
  theme: "light" | "dark";
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const toggle = () => setTheme(t => t === "dark" ? "light" : "dark");
  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}`,
      isFavorite: false,
      isPinned: false,
      tags: ["react", "context", "compound-components"],
      collectionIds: ["col_react_patterns"],
    },
    {
      id: "item_react_3",
      title: "cn() Class Merge Utility",
      description: "Merge Tailwind class names with clsx + tailwind-merge",
      contentType: "text" as const,
      typeId: "type_snippet",
      language: "typescript",
      content: `import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}`,
      isFavorite: true,
      isPinned: true,
      tags: ["react", "typescript", "tailwind"],
      collectionIds: ["col_react_patterns"],
    },
    // ── AI Workflows: 3 prompts ─────────────────────────────────────────────
    {
      id: "item_ai_1",
      title: "Code Review Prompt",
      description: "Systematic AI code review with severity levels",
      contentType: "text" as const,
      typeId: "type_prompt",
      content: `Review the following code for bugs, security vulnerabilities, and performance issues.

Format your findings as a bulleted list grouped by severity:
- 🔴 Critical: Must fix before shipping
- 🟡 Warning: Should fix soon
- 🔵 Suggestion: Nice to have

Be concise and specific. Include the line number or function name for each finding.`,
      isFavorite: true,
      isPinned: false,
      tags: ["ai", "prompt", "code-review"],
      collectionIds: ["col_ai_workflows"],
    },
    {
      id: "item_ai_2",
      title: "Documentation Generator",
      description: "Generate JSDoc or inline docs for a function or module",
      contentType: "text" as const,
      typeId: "type_prompt",
      content: `Generate comprehensive documentation for the following code.

Include:
1. A brief description of what it does
2. Parameter types and descriptions
3. Return value description
4. Usage example
5. Any edge cases or caveats

Use JSDoc format for TypeScript/JavaScript. Be accurate and concise.`,
      isFavorite: false,
      isPinned: false,
      tags: ["ai", "prompt", "documentation"],
      collectionIds: ["col_ai_workflows"],
    },
    {
      id: "item_ai_3",
      title: "Refactoring Assistant",
      description: "Improve code quality while preserving behavior",
      contentType: "text" as const,
      typeId: "type_prompt",
      content: `Refactor the following code to improve readability, maintainability, and performance.

Rules:
- Preserve existing behavior exactly
- Apply SOLID principles where applicable
- Reduce duplication (DRY)
- Prefer clarity over cleverness
- Add brief comments only where necessary

Explain the key changes you made and why.`,
      isFavorite: false,
      isPinned: false,
      tags: ["ai", "prompt", "refactoring"],
      collectionIds: ["col_ai_workflows"],
    },
    // ── DevOps: 1 snippet, 1 command, 2 links ───────────────────────────────
    {
      id: "item_devops_1",
      title: "Dockerfile — Node.js App",
      description: "Production-ready multi-stage Dockerfile for Node.js",
      contentType: "text" as const,
      typeId: "type_snippet",
      language: "dockerfile",
      content: `FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:22-alpine AS builder
WORKDIR /app
COPY . .
COPY --from=deps /app/node_modules ./node_modules
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
EXPOSE 3000
CMD ["node", "server.js"]`,
      isFavorite: false,
      isPinned: false,
      tags: ["docker", "devops"],
      collectionIds: ["col_devops"],
    },
    {
      id: "item_devops_2",
      title: "Deploy to Production",
      description: "Pull latest, rebuild, and restart with zero downtime",
      contentType: "text" as const,
      typeId: "type_command",
      content: `git pull origin main && \\
  docker compose build --no-cache app && \\
  docker compose up -d --remove-orphans && \\
  docker image prune -f`,
      isFavorite: false,
      isPinned: false,
      tags: ["docker", "deployment", "ci-cd"],
      collectionIds: ["col_devops"],
    },
    {
      id: "item_devops_3",
      title: "GitHub Actions Docs",
      description: "Official GitHub Actions documentation",
      contentType: "url" as const,
      typeId: "type_link",
      url: "https://docs.github.com/en/actions",
      isFavorite: false,
      isPinned: false,
      tags: ["ci-cd", "devops"],
      collectionIds: ["col_devops"],
    },
    {
      id: "item_devops_4",
      title: "Docker Compose Reference",
      description: "Official Docker Compose file reference",
      contentType: "url" as const,
      typeId: "type_link",
      url: "https://docs.docker.com/reference/compose-file/",
      isFavorite: false,
      isPinned: false,
      tags: ["docker", "devops"],
      collectionIds: ["col_devops"],
    },
    // ── Terminal Commands: 4 commands ───────────────────────────────────────
    {
      id: "item_cmd_1",
      title: "Git — Undo Last Commit",
      description: "Soft reset keeps changes staged; hard reset discards them",
      contentType: "text" as const,
      typeId: "type_command",
      content: `# Keep changes staged
git reset --soft HEAD~1

# Discard changes entirely
git reset --hard HEAD~1`,
      isFavorite: true,
      isPinned: false,
      tags: ["git", "shell"],
      collectionIds: ["col_terminal_cmds"],
    },
    {
      id: "item_cmd_2",
      title: "Docker — Clean Up Everything",
      description: "Remove stopped containers, unused images, volumes, and networks",
      contentType: "text" as const,
      typeId: "type_command",
      content: `docker system prune -a --volumes -f`,
      isFavorite: false,
      isPinned: false,
      tags: ["docker", "shell"],
      collectionIds: ["col_terminal_cmds"],
    },
    {
      id: "item_cmd_3",
      title: "Kill Process on Port",
      description: "Find and kill whatever is listening on a given port",
      contentType: "text" as const,
      typeId: "type_command",
      content: `# macOS / Linux
lsof -ti tcp:3000 | xargs kill -9

# or with fuser
fuser -k 3000/tcp`,
      isFavorite: false,
      isPinned: false,
      tags: ["shell", "process"],
      collectionIds: ["col_terminal_cmds"],
    },
    {
      id: "item_cmd_4",
      title: "npm — Check Outdated & Upgrade",
      description: "List outdated packages and interactively upgrade them",
      contentType: "text" as const,
      typeId: "type_command",
      content: `# List outdated
npm outdated

# Interactive upgrade (requires npm-check-updates)
npx npm-check-updates -i`,
      isFavorite: false,
      isPinned: false,
      tags: ["npm", "shell"],
      collectionIds: ["col_terminal_cmds"],
    },
    // ── Design Resources: 4 links ────────────────────────────────────────────
    {
      id: "item_design_1",
      title: "Tailwind CSS Docs",
      description: "Official Tailwind CSS documentation and utility reference",
      contentType: "url" as const,
      typeId: "type_link",
      url: "https://tailwindcss.com/docs",
      isFavorite: true,
      isPinned: false,
      tags: ["tailwind", "css"],
      collectionIds: ["col_design_resources"],
    },
    {
      id: "item_design_2",
      title: "shadcn/ui",
      description: "Beautifully designed components built with Radix and Tailwind",
      contentType: "url" as const,
      typeId: "type_link",
      url: "https://ui.shadcn.com",
      isFavorite: true,
      isPinned: false,
      tags: ["ui", "react", "tailwind"],
      collectionIds: ["col_design_resources"],
    },
    {
      id: "item_design_3",
      title: "Radix UI Primitives",
      description: "Unstyled, accessible component primitives for React",
      contentType: "url" as const,
      typeId: "type_link",
      url: "https://www.radix-ui.com/primitives",
      isFavorite: false,
      isPinned: false,
      tags: ["ui", "design-system", "react"],
      collectionIds: ["col_design_resources"],
    },
    {
      id: "item_design_4",
      title: "Lucide Icons",
      description: "Open-source icon library with 1000+ clean SVG icons",
      contentType: "url" as const,
      typeId: "type_link",
      url: "https://lucide.dev/icons",
      isFavorite: false,
      isPinned: false,
      tags: ["icons", "ui"],
      collectionIds: ["col_design_resources"],
    },
  ];

  for (const { tags, collectionIds, ...def } of itemDefs) {
    await prisma.item.upsert({
      where: { id: def.id },
      update: {},
      create: {
        ...def,
        userId: user.id,
        tags: {
          connect: tags.map((name) => ({ name })),
        },
        collections: {
          create: collectionIds.map((collectionId) => ({ collectionId })),
        },
      },
    });
  }

  // Ensure all ItemCollection join records exist (idempotent — handles re-seeding)
  for (const { id: itemId, collectionIds } of itemDefs) {
    for (const collectionId of collectionIds) {
      await prisma.itemCollection.upsert({
        where: { itemId_collectionId: { itemId, collectionId } },
        update: {},
        create: { itemId, collectionId },
      });
    }
  }

  console.log(`✓ Items: ${itemDefs.length} seeded`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
