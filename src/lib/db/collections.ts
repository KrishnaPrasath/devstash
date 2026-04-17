import { prisma } from "@/lib/prisma";

const DEMO_USER_EMAIL = "demo@devstash.io";

export interface DashboardTypeMeta {
  id: string;
  name: string;
  slug: string;
  icon: string;
  color: string;
}

export interface DashboardStats {
  totalItems: number;
  totalCollections: number;
  favoriteItems: number;
  favoriteCollections: number;
}

export interface DashboardCollectionSummary {
  id: string;
  name: string;
  description: string;
  isFavorite: boolean;
  itemCount: number;
  dominantType: DashboardTypeMeta | null;
  types: DashboardTypeMeta[];
}

export interface DashboardItemSummary {
  id: string;
  title: string;
  description: string;
  isFavorite: boolean;
  isPinned: boolean;
  createdAt: Date;
  tags: string[];
  type: DashboardTypeMeta;
}

export interface DashboardData {
  stats: DashboardStats;
  collections: DashboardCollectionSummary[];
  pinnedItems: DashboardItemSummary[];
  recentItems: DashboardItemSummary[];
}

function compareTypeUsage(
  a: { type: DashboardTypeMeta; count: number },
  b: { type: DashboardTypeMeta; count: number },
  defaultTypeId?: string | null
) {
  if (b.count !== a.count) {
    return b.count - a.count;
  }

  if (defaultTypeId) {
    if (a.type.id === defaultTypeId && b.type.id !== defaultTypeId) {
      return -1;
    }

    if (b.type.id === defaultTypeId && a.type.id !== defaultTypeId) {
      return 1;
    }
  }

  return a.type.name.localeCompare(b.type.name);
}

async function resolveDashboardUserId() {
  const demoUser = await prisma.user.findUnique({
    where: { email: DEMO_USER_EMAIL },
    select: { id: true },
  });

  if (demoUser) {
    return demoUser.id;
  }

  const firstUser = await prisma.user.findFirst({
    orderBy: { createdAt: "asc" },
    select: { id: true },
  });

  return firstUser?.id ?? null;
}

async function getDashboardStatsForUser(userId: string): Promise<DashboardStats> {
  const [totalItems, totalCollections, favoriteItems, favoriteCollections] = await Promise.all([
    prisma.item.count({ where: { userId } }),
    prisma.collection.count({ where: { userId } }),
    prisma.item.count({ where: { userId, isFavorite: true } }),
    prisma.collection.count({ where: { userId, isFavorite: true } }),
  ]);

  return {
    totalItems,
    totalCollections,
    favoriteItems,
    favoriteCollections,
  };
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const userId = await resolveDashboardUserId();

  if (!userId) {
    return {
      totalItems: 0,
      totalCollections: 0,
      favoriteItems: 0,
      favoriteCollections: 0,
    };
  }

  return getDashboardStatsForUser(userId);
}

async function getDashboardCollectionsForUser(userId: string): Promise<DashboardCollectionSummary[]> {
  const collections = await prisma.collection.findMany({
    where: { userId },
    orderBy: [{ isFavorite: "desc" }, { name: "asc" }],
    select: {
      id: true,
      name: true,
      description: true,
      isFavorite: true,
      defaultTypeId: true,
      items: {
        select: {
          item: {
            select: {
              type: {
                select: {
                  id: true,
                  name: true,
                  slug: true,
                  icon: true,
                  color: true,
                },
              },
            },
          },
        },
      },
    },
  });

  return collections.map((collection) => {
    const typeUsage = new Map<string, { type: DashboardTypeMeta; count: number }>();

    for (const relation of collection.items) {
      const { type } = relation.item;
      const existing = typeUsage.get(type.id);

      if (existing) {
        existing.count += 1;
        continue;
      }

      typeUsage.set(type.id, { type, count: 1 });
    }

    const sortedTypes = [...typeUsage.values()].sort((a, b) =>
      compareTypeUsage(a, b, collection.defaultTypeId)
    );

    return {
      id: collection.id,
      name: collection.name,
      description: collection.description ?? "No description yet",
      isFavorite: collection.isFavorite,
      itemCount: collection.items.length,
      dominantType: sortedTypes[0]?.type ?? null,
      types: sortedTypes.map(({ type }) => type),
    };
  });
}

export async function getDashboardCollections(): Promise<DashboardCollectionSummary[]> {
  const userId = await resolveDashboardUserId();

  if (!userId) {
    return [];
  }

  return getDashboardCollectionsForUser(userId);
}

async function getDashboardItemsForUser(
  userId: string,
  where: { isPinned?: boolean },
  orderBy: Array<{ createdAt?: "asc" | "desc"; updatedAt?: "asc" | "desc" }>
): Promise<DashboardItemSummary[]> {
  const items = await prisma.item.findMany({
    where: { userId, ...where },
    orderBy,
    take: 10,
    select: {
      id: true,
      title: true,
      description: true,
      url: true,
      isFavorite: true,
      isPinned: true,
      createdAt: true,
      tags: {
        select: { name: true },
      },
      type: {
        select: {
          id: true,
          name: true,
          slug: true,
          icon: true,
          color: true,
        },
      },
    },
  });

  return items.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.description ?? item.url ?? "No description yet",
    isFavorite: item.isFavorite,
    isPinned: item.isPinned,
    createdAt: item.createdAt,
    tags: item.tags.map((tag) => tag.name),
    type: item.type,
  }));
}

export async function getPinnedItems(): Promise<DashboardItemSummary[]> {
  const userId = await resolveDashboardUserId();

  if (!userId) {
    return [];
  }

  return getDashboardItemsForUser(userId, { isPinned: true }, [{ updatedAt: "desc" }, { createdAt: "desc" }]);
}

export async function getRecentItems(): Promise<DashboardItemSummary[]> {
  const userId = await resolveDashboardUserId();

  if (!userId) {
    return [];
  }

  return getDashboardItemsForUser(userId, {}, [{ createdAt: "desc" }]);
}

export async function getDashboardData(): Promise<DashboardData> {
  const userId = await resolveDashboardUserId();

  if (!userId) {
    return {
      stats: {
        totalItems: 0,
        totalCollections: 0,
        favoriteItems: 0,
        favoriteCollections: 0,
      },
      collections: [],
      pinnedItems: [],
      recentItems: [],
    };
  }

  const [stats, collections, pinnedItems, recentItems] = await Promise.all([
    getDashboardStatsForUser(userId),
    getDashboardCollectionsForUser(userId),
    getDashboardItemsForUser(userId, { isPinned: true }, [{ updatedAt: "desc" }, { createdAt: "desc" }]),
    getDashboardItemsForUser(userId, {}, [{ createdAt: "desc" }]),
  ]);

  return {
    stats,
    collections,
    pinnedItems,
    recentItems,
  };
}