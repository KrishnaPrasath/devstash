import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🔌 Connecting to database...\n");

  // ─── User ─────────────────────────────────────────────────────────────────

  const user = await prisma.user.findFirst();
  console.log("👤 User:");
  console.log(`   ${user?.name} (${user?.email}) — isPro: ${user?.isPro}\n`);

  // ─── Item Types ───────────────────────────────────────────────────────────

  const itemTypes = await prisma.itemType.findMany({ orderBy: { name: "asc" } });
  console.log(`📦 Item Types (${itemTypes.length}):`);
  for (const t of itemTypes) {
    console.log(`   [${t.isSystem ? "system" : "custom"}] ${t.name} (${t.slug}) — ${t.color}`);
  }

  // ─── Collections ──────────────────────────────────────────────────────────

  const collections = await prisma.collection.findMany({
    include: { _count: { select: { items: true } } },
    orderBy: { name: "asc" },
  });
  console.log(`\n🗂  Collections (${collections.length}):`);
  for (const c of collections) {
    const fav = c.isFavorite ? "⭐" : "  ";
    console.log(`   ${fav} ${c.name} — ${c._count.items} items`);
  }

  // ─── Tags ─────────────────────────────────────────────────────────────────

  const tags = await prisma.tag.findMany({ orderBy: { name: "asc" } });
  console.log(`\n🏷  Tags (${tags.length}):`);
  console.log(`   ${tags.map((t) => t.name).join(", ")}`);

  // ─── Items ────────────────────────────────────────────────────────────────

  const items = await prisma.item.findMany({
    include: {
      type: true,
      tags: true,
      collections: { include: { collection: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  console.log(`\n📝 Items (${items.length}):`);
  for (const item of items) {
    const pinned = item.isPinned ? "📌" : "  ";
    const fav = item.isFavorite ? "⭐" : "  ";
    const cols = item.collections.map((ic) => ic.collection.name).join(", ");
    const tagNames = item.tags.map((t) => t.name).join(", ");
    console.log(`   ${pinned}${fav} [${item.type.name}] ${item.title}`);
    console.log(`        collections: ${cols || "none"}`);
    console.log(`        tags: ${tagNames || "none"}`);
  }

  console.log("\n✅ All checks passed.");
}

main()
  .catch((e) => {
    console.error("❌ Database test failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
