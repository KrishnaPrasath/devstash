import { Clock } from "lucide-react";
import ItemRow from "@/components/dashboard/ItemRow";
import type { DashboardItemSummary } from "@/lib/db/collections";

export default function RecentSection({ items }: { items: DashboardItemSummary[] }) {
  return (
    <section>
      <div className="mb-4 flex items-center gap-2">
        <Clock className="h-4 w-4 text-muted-foreground" />
        <h2 className="text-xl font-semibold text-foreground">Recent Items</h2>
      </div>

      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <ItemRow key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
