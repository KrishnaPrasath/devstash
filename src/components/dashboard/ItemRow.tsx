import { Pin, Star, Code, Sparkles, Terminal, StickyNote, File, Image, Link as LinkIcon, type LucideIcon } from "lucide-react";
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

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

interface Item {
  id: string;
  title: string;
  description: string;
  typeId: string;
  isFavorite: boolean;
  isPinned: boolean;
  tags: string[];
  createdAt: string;
}

export default function ItemRow({ item }: { item: Item }) {
  const type = ITEM_TYPES.find((t) => t.id === item.typeId);
  const Icon = type ? ICON_MAP[type.icon] : null;

  return (
    <div
      className="flex gap-4 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-card/80"
      style={{ borderLeftColor: type?.color ?? "#6b7280", borderLeftWidth: "3px" }}
    >
      {/* Type icon */}
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-muted"
        style={{ color: type?.color }}
      >
        {Icon && <Icon className="h-4 w-4" />}
      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-1.5">
          <span className="font-medium text-foreground">{item.title}</span>
          {item.isPinned && <Pin className="h-3.5 w-3.5 shrink-0 fill-muted-foreground text-muted-foreground" />}
          {item.isFavorite && <Star className="h-3.5 w-3.5 shrink-0 fill-yellow-400 text-yellow-400" />}
        </div>

        <p className="text-sm text-muted-foreground">{item.description}</p>

        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border bg-muted px-2 py-0.5 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Date */}
      <p className="shrink-0 self-start text-xs text-muted-foreground">
        {formatDate(item.createdAt)}
      </p>
    </div>
  );
}
