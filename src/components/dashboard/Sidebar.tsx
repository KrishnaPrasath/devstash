"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Star,
  Folder,
  Settings,
  Code,
  Sparkles,
  Terminal,
  StickyNote,
  File,
  Image,
  Link as LinkIcon,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ITEM_TYPES, COLLECTIONS, CURRENT_USER } from "@/lib/mock-data";

const ICON_MAP: Record<string, LucideIcon> = {
  Code,
  Sparkles,
  Terminal,
  StickyNote,
  File,
  Image,
  Link: LinkIcon,
};

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const [typesOpen, setTypesOpen] = useState(true);
  const [collectionsOpen, setCollectionsOpen] = useState(true);

  const favoriteCollections = COLLECTIONS.filter((c) => c.isFavorite);
  const otherCollections = COLLECTIONS.filter((c) => !c.isFavorite);

  const initials = CURRENT_USER.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto py-2">

        {/* Types */}
        <div className="px-2">
          <button
            onClick={() => setTypesOpen((o) => !o)}
            className="flex w-full items-center gap-1 rounded px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
          >
            {typesOpen ? (
              <ChevronDown className="h-3 w-3" />
            ) : (
              <ChevronRight className="h-3 w-3" />
            )}
            Types
          </button>

          {typesOpen && (
            <nav className="mt-1 space-y-0.5">
              {ITEM_TYPES.map((type) => {
                const Icon = ICON_MAP[type.icon];
                return (
                  <Link
                    key={type.id}
                    href={`/items/${type.slug}`}
                    onClick={onNavigate}
                    className="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                  >
                    {Icon && (
                      <Icon className="h-4 w-4 shrink-0" style={{ color: type.color }} />
                    )}
                    <span className="flex-1">{type.name}s</span>
                    <span className="text-xs text-muted-foreground">{type.count}</span>
                  </Link>
                );
              })}
            </nav>
          )}
        </div>

        <div className="mx-3 my-2 h-px bg-border" />

        {/* Collections */}
        <div className="px-2">
          <button
            onClick={() => setCollectionsOpen((o) => !o)}
            className="flex w-full items-center gap-1 rounded px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
          >
            {collectionsOpen ? (
              <ChevronDown className="h-3 w-3" />
            ) : (
              <ChevronRight className="h-3 w-3" />
            )}
            Collections
          </button>

          {collectionsOpen && (
            <div className="mt-1">
              <p className="px-2 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Favorites
              </p>
              <nav className="space-y-0.5">
                {favoriteCollections.map((col) => (
                  <Link
                    key={col.id}
                    href={`/collections/${col.id}`}
                    onClick={onNavigate}
                    className="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                  >
                    <Folder className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <span className="flex-1 truncate">{col.name}</span>
                    <Star className="h-3.5 w-3.5 shrink-0 fill-yellow-400 text-yellow-400" />
                  </Link>
                ))}
              </nav>

              <p className="px-2 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                All Collections
              </p>
              <nav className="space-y-0.5">
                {otherCollections.map((col) => (
                  <Link
                    key={col.id}
                    href={`/collections/${col.id}`}
                    onClick={onNavigate}
                    className="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                  >
                    <Folder className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <span className="flex-1 truncate">{col.name}</span>
                    <span className="text-xs text-muted-foreground">{col.itemCount}</span>
                  </Link>
                ))}
              </nav>
            </div>
          )}
        </div>
      </div>

      {/* User area */}
      <div className="shrink-0 border-t border-border p-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">
              {CURRENT_USER.name}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {CURRENT_USER.email}
            </p>
          </div>
          <button className="shrink-0 text-muted-foreground hover:text-foreground transition-colors">
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar — fixed on mobile, inline on desktop */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 border-r border-border bg-sidebar transition-transform duration-200",
          "lg:relative lg:inset-auto lg:z-auto lg:transition-[width,opacity] lg:duration-200",
          isOpen
            ? "translate-x-0 lg:w-64 lg:opacity-100"
            : "-translate-x-full lg:w-0 lg:translate-x-0 lg:overflow-hidden lg:opacity-0 lg:border-r-0"
        )}
      >
        <SidebarContent onNavigate={onClose} />
      </aside>
    </>
  );
}
