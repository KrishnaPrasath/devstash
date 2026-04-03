import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

const DEMO_EMAIL = "demo@devstash.io";
const DEMO_PASSWORD = "12345678";

function preview(text: string | null | undefined, len = 60): string {
  if (!text) return "(none)";
  const oneLine = text.replace(/\n/g, " ").trim();
  return oneLine.length > len ? oneLine.slice(0, len) + "…" : oneLine;
}

async function main() {
  console.log("🔌 Connecting to database...\n");

  // ─── Demo User ────────────────────────────────────────────────────────────

  const user = await prisma.user.findUnique({ where: { email: DEMO_EMAIL } });
  if (!user) throw new Error(`Demo user ${DEMO_EMAIL} not found`);

  console.log("👤 User:");
  console.log(`   Name:          ${user.name}`);
  console.log(`   Email:         ${user.email}`);
  console.log(`   isPro:         ${user.isPro}`);
  console.log(`   emailVerified: ${user.emailVerified?.toISOString() ?? "null"}`);

  // Verify password via credentials Account
  const account = await prisma.account.findUnique({
    where: {
      provider_providerAccountId: {
        provider: "credentials",
        providerAccountId: user.id,
      },
    },
  });
  const passwordOk = account?.access_token
    ? await bcrypt.compare(DEMO_PASSWORD, account.access_token)
    : false;
  console.log(`   Password hash: ${passwordOk ? "✅ valid" : "❌ INVALID"}\n`);

  // ─── Item Types ───────────────────────────────────────────────────────────

  const itemTypes = await prisma.itemType.findMany({ orderBy: { name: "asc" } });
  console.log(`📦 Item Types (${itemTypes.length}):`);
  for (const t of itemTypes) {
    console.log(`   [${t.isSystem ? "system" : "custom "}] ${t.icon.padEnd(12)} ${t.name.padEnd(8)} ${t.color}  /${t.slug}`);
  }

  // ─── Collections ──────────────────────────────────────────────────────────

  const collections = await prisma.collection.findMany({
    where: { userId: user.id },
    include: {
      _count: { select: { items: true } },
      defaultType: true,
    },
    orderBy: { name: "asc" },
  });
  console.log(`\n🗂  Collections (${collections.length}):`);
  for (const c of collections) {
    const fav = c.isFavorite ? "⭐" : "  ";
    const defaultType = c.defaultType ? c.defaultType.name : "none";
    console.log(`   ${fav} ${c.name.padEnd(22)} ${c._count.items} items  default type: ${defaultType}`);
  }

  // ─── Tags ─────────────────────────────────────────────────────────────────

  const tags = await prisma.tag.findMany({ orderBy: { name: "asc" } });
  console.log(`\n🏷  Tags (${tags.length}):`);
  console.log(`   ${tags.map((t) => t.name).join(", ")}`);

  // ─── Items ────────────────────────────────────────────────────────────────

  const items = await prisma.item.findMany({
    where: { userId: user.id },
    include: {
      type: true,
      tags: true,
      collections: { include: { collection: true } },
    },
    orderBy: { type: { name: "asc" } },
  });
  console.log(`\n📝 Items (${items.length}):`);
  for (const item of items) {
    const pinned = item.isPinned ? "📌" : "  ";
    const fav = item.isFavorite ? "⭐" : "  ";
    const cols = item.collections.map((ic) => ic.collection.name).join(", ");
    const tagNames = item.tags.map((t) => t.name).join(", ");
    const contentField = item.url ?? item.content ?? item.fileUrl;
    console.log(`   ${pinned}${fav} [${item.type.name.padEnd(8)}] ${item.title}`);
    console.log(`         preview:     ${preview(contentField)}`);
    console.log(`         collections: ${cols || "none"}`);
    console.log(`         tags:        ${tagNames || "none"}`);
  }

  // ─── Summary ──────────────────────────────────────────────────────────────

  console.log("\n─────────────────────────────────────────");
  console.log(`✅ DB looks good — ${items.length} items across ${collections.length} collections`);
}

main()
  .catch((e) => {
    console.error("❌ Database test failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

