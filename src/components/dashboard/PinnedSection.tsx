import { Pin } from "lucide-react";
import ItemRow from "@/components/dashboard/ItemRow";
import type { DashboardItemSummary } from "@/lib/db/collections";

export default function PinnedSection({ items }: { items: DashboardItemSummary[] }) {
  if (items.length === 0) return null;

  return (
    <section>
      <div className="mb-4 flex items-center gap-2">
        <Pin className="h-4 w-4 text-muted-foreground" />
        <h2 className="text-xl font-semibold text-foreground">Pinned</h2>
      </div>

      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <ItemRow key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
