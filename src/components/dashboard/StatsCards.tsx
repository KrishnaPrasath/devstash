import { Package, Folders, Star, BookMarked } from "lucide-react";
import { ITEM_TYPES, COLLECTIONS, ITEMS } from "@/lib/mock-data";

const totalItems = ITEM_TYPES.reduce((sum, t) => sum + t.count, 0);
const totalCollections = COLLECTIONS.length;
const favoriteItems = ITEMS.filter((i) => i.isFavorite).length;
const favoriteCollections = COLLECTIONS.filter((c) => c.isFavorite).length;

const stats = [
  { label: "Total Items", value: totalItems, icon: Package, color: "text-blue-400" },
  { label: "Collections", value: totalCollections, icon: Folders, color: "text-purple-400" },
  { label: "Favorite Items", value: favoriteItems, icon: Star, color: "text-yellow-400" },
  { label: "Favorite Collections", value: favoriteCollections, icon: BookMarked, color: "text-emerald-400" },
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className="flex items-center gap-3 rounded-lg border border-border bg-card p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-muted">
              <Icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
