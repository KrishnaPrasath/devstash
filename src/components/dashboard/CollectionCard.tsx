import { Star, MoreHorizontal, Code, Sparkles, Terminal, StickyNote, File, Image, Link as LinkIcon, type LucideIcon } from "lucide-react";
import { ITEM_TYPES } from "@/lib/mock-data";

const ICON_MAP: Record<string, LucideIcon> = {
  Code,
  Sparkles,
  Terminal,
  StickyNote,
  File,
  Image,
  Link: LinkIcon,
};

interface Collection {
  id: string;
  name: string;
  description: string;
  isFavorite: boolean;
  itemCount: number;
  typeIds: string[];
}

export default function CollectionCard({ collection }: { collection: Collection }) {
  const dominantType = ITEM_TYPES.find((t) => t.id === collection.typeIds[0]);

  return (
    <div
      className="flex flex-col gap-2 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-card/80"
      style={{ borderLeftColor: dominantType?.color ?? "#6b7280", borderLeftWidth: "3px" }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-semibold text-card-foreground">{collection.name}</span>
          {collection.isFavorite && (
            <Star className="h-3.5 w-3.5 shrink-0 fill-yellow-400 text-yellow-400" />
          )}
        </div>
        <button className="shrink-0 text-muted-foreground hover:text-foreground">
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>

      <p className="text-xs text-muted-foreground">{collection.itemCount} items</p>

      <p className="flex-1 text-sm text-muted-foreground">{collection.description}</p>

      <div className="flex items-center gap-2 pt-1">
        {collection.typeIds.map((typeId) => {
          const type = ITEM_TYPES.find((t) => t.id === typeId);
          if (!type) return null;
          const Icon = ICON_MAP[type.icon];
          return Icon ? (
            <Icon key={typeId} className="h-4 w-4" style={{ color: type.color }} />
          ) : null;
        })}
      </div>
    </div>
  );
}
