import { PanelLeft, Search, FolderPlus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TopBar() {
  return (
    <header className="flex h-14 items-center gap-3 border-b border-border bg-background px-4">
      <Button variant="ghost" size="icon" className="shrink-0 text-muted-foreground">
        <PanelLeft className="h-5 w-5" />
      </Button>

      <div className="flex flex-1 items-center gap-2 rounded-md border border-border bg-muted/40 px-3 py-1.5 text-sm text-muted-foreground">
        <Search className="h-4 w-4 shrink-0" />
        <span className="flex-1">Search items...</span>
        <kbd className="hidden rounded border border-border bg-background px-1.5 py-0.5 text-xs sm:inline-flex">
          ⌘K
        </kbd>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="gap-1.5">
          <FolderPlus className="h-4 w-4" />
          New Collection
        </Button>
        <Button size="sm" className="gap-1.5">
          <Plus className="h-4 w-4" />
          New Item
        </Button>
      </div>
    </header>
  );
}
