import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  // ─── User ─────────────────────────────────────────────────────────────────

  const user = await prisma.user.upsert({
    where: { email: "john@example.com" },
    update: {},
    create: {
      id: "user_1",
      name: "John Doe",
      email: "john@example.com",
      isPro: false,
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
    { id: "col_react_patterns",  name: "React Patterns",              description: "Common React patterns and hooks",        isFavorite: true  },
    { id: "col_python_snippets", name: "Python Snippets",             description: "Useful Python code snippets",            isFavorite: false },
    { id: "col_context_files",   name: "Context Files",               description: "AI context files for projects",          isFavorite: true  },
    { id: "col_interview_prep",  name: "Interview Prep",              description: "Technical interview preparation",        isFavorite: false },
    { id: "col_git_commands",    name: "Git Commands",                description: "Frequently used git commands",           isFavorite: true  },
    { id: "col_ai_prompts",      name: "AI Prompts",                  description: "Curated AI prompts for coding",          isFavorite: false },
  ];

  for (const def of collectionDefs) {
    await prisma.collection.upsert({
      where: { id: def.id },
      update: { name: def.name, description: def.description, isFavorite: def.isFavorite },
      create: { ...def, userId: user.id },
    });
  }

  console.log(`✓ Collections: ${collectionDefs.length} seeded`);

  // ─── Tags ─────────────────────────────────────────────────────────────────

  const allTagNames = [
    "react", "auth", "hooks",
    "api", "error-handling", "typescript",
    "git", "workflow",
    "code-review", "ai", "prompt",
    "python", "list-comprehension",
    "template", "context",
    "docs", "reference",
    "rebase", "history",
  ];

  for (const name of allTagNames) {
    await prisma.tag.upsert({ where: { name }, update: {}, create: { name } });
  }

  console.log(`✓ Tags: ${allTagNames.length} seeded`);

  // ─── Items ────────────────────────────────────────────────────────────────

  const itemDefs = [
    {
      id: "item_1",
      title: "useAuth Hook",
      description: "Custom authentication hook for React applications",
      contentType: "text" as const,
      typeId: "type_snippet",
      content: `import { useSession } from "next-auth/react";\n\nexport function useAuth() {\n  const { data: session, status } = useSession();\n  return { user: session?.user, isLoading: status === "loading" };\n}`,
      isFavorite: true,
      isPinned: true,
      tags: ["react", "auth", "hooks"],
      collectionIds: ["col_react_patterns"],
      createdAt: new Date("2026-01-15T10:00:00Z"),
    },
    {
      id: "item_2",
      title: "API Error Handling Pattern",
      description: "Fetch wrapper with exponential backoff retry logic",
      contentType: "text" as const,
      typeId: "type_snippet",
      content: `async function fetchWithRetry(url: string, retries = 3): Promise<Response> {\n  for (let i = 0; i < retries; i++) {\n    try {\n      return await fetch(url);\n    } catch (e) {\n      if (i === retries - 1) throw e;\n      await new Promise(r => setTimeout(r, 2 ** i * 1000));\n    }\n  }\n}`,
      isFavorite: false,
      isPinned: true,
      tags: ["api", "error-handling", "typescript"],
      collectionIds: ["col_react_patterns", "col_interview_prep"],
      createdAt: new Date("2026-01-12T09:00:00Z"),
    },
    {
      id: "item_3",
      title: "Git Stash Workflow",
      description: "Save and restore work-in-progress changes",
      contentType: "text" as const,
      typeId: "type_command",
      content: 'git stash push -m "wip: feature description"\ngit stash list\ngit stash pop',
      isFavorite: false,
      isPinned: false,
      tags: ["git", "workflow"],
      collectionIds: ["col_git_commands"],
      createdAt: new Date("2026-01-10T14:00:00Z"),
    },
    {
      id: "item_4",
      title: "Code Review Prompt",
      description: "System prompt for AI code reviews",
      contentType: "text" as const,
      typeId: "type_prompt",
      content: "Review the following code for bugs, security issues, and performance improvements. Be concise and specific. Format findings as a bulleted list grouped by severity: Critical, Warning, Suggestion.",
      isFavorite: true,
      isPinned: false,
      tags: ["code-review", "ai", "prompt"],
      collectionIds: ["col_ai_prompts"],
      createdAt: new Date("2026-01-08T11:00:00Z"),
    },
    {
      id: "item_5",
      title: "Python List Comprehension Patterns",
      description: "Common list comprehension patterns and their use cases",
      contentType: "text" as const,
      typeId: "type_snippet",
      content: "# Filter and transform\nresult = [f(x) for x in items if condition(x)]\n\n# Flatten nested list\nflat = [item for sublist in nested for item in sublist]\n\n# Dict comprehension\nmapping = {k: v for k, v in pairs}",
      isFavorite: false,
      isPinned: false,
      tags: ["python", "list-comprehension"],
      collectionIds: ["col_python_snippets"],
      createdAt: new Date("2026-01-05T16:00:00Z"),
    },
    {
      id: "item_6",
      title: "System Prompt Template",
      description: "Base template for AI assistant context files",
      contentType: "text" as const,
      typeId: "type_note",
      content: "You are a helpful assistant for [PROJECT]. The codebase uses [STACK]. Always follow [CONVENTIONS]. Refer to attached files for project context.",
      isFavorite: false,
      isPinned: false,
      tags: ["ai", "template", "context"],
      collectionIds: ["col_context_files"],
      createdAt: new Date("2026-01-03T08:00:00Z"),
    },
    {
      id: "item_7",
      title: "TypeScript Handbook",
      description: "Official TypeScript documentation",
      contentType: "url" as const,
      typeId: "type_link",
      url: "https://www.typescriptlang.org/docs/handbook/intro.html",
      isFavorite: false,
      isPinned: false,
      tags: ["typescript", "docs", "reference"],
      collectionIds: ["col_react_patterns", "col_interview_prep"],
      createdAt: new Date("2025-12-20T12:00:00Z"),
    },
    {
      id: "item_8",
      title: "Git Interactive Rebase",
      description: "Rewrite commit history interactively",
      contentType: "text" as const,
      typeId: "type_command",
      content: "git rebase -i HEAD~3",
      isFavorite: false,
      isPinned: false,
      tags: ["git", "rebase", "history"],
      collectionIds: ["col_git_commands"],
      createdAt: new Date("2025-12-18T10:00:00Z"),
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

  console.log(`✓ Items: ${itemDefs.length} seeded`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
