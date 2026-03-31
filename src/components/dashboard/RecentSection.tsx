import { Clock } from "lucide-react";
import ItemRow from "@/components/dashboard/ItemRow";
import { ITEMS } from "@/lib/mock-data";

export default function RecentSection() {
  const recent = [...ITEMS]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 10);

  return (
    <section>
      <div className="mb-4 flex items-center gap-2">
        <Clock className="h-4 w-4 text-muted-foreground" />
        <h2 className="text-xl font-semibold text-foreground">Recent Items</h2>
      </div>

      <div className="flex flex-col gap-3">
        {recent.map((item) => (
          <ItemRow key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
