import StatsCards from "@/components/dashboard/StatsCards";
import CollectionsSection from "@/components/dashboard/CollectionsSection";
import PinnedSection from "@/components/dashboard/PinnedSection";
import RecentSection from "@/components/dashboard/RecentSection";
import { getDashboardData } from "@/lib/db/collections";

export default async function DashboardPage() {
  const { stats, collections, pinnedItems, recentItems } = await getDashboardData();

  return (
    <div className="flex flex-col gap-8 p-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">Your developer knowledge hub</p>
      </div>

      <StatsCards stats={stats} />
      <CollectionsSection collections={collections} />
      <PinnedSection items={pinnedItems} />
      <RecentSection items={recentItems} />
    </div>
  );
}

