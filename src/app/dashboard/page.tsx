import StatsCards from "@/components/dashboard/StatsCards";
import CollectionsSection from "@/components/dashboard/CollectionsSection";
import PinnedSection from "@/components/dashboard/PinnedSection";
import RecentSection from "@/components/dashboard/RecentSection";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8 p-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">Your developer knowledge hub</p>
      </div>

      <StatsCards />
      <CollectionsSection />
      <PinnedSection />
      <RecentSection />
    </div>
  );
}

