import Link from "next/link";
import CollectionCard from "@/components/dashboard/CollectionCard";
import type { DashboardCollectionSummary } from "@/lib/db/collections";

export default function CollectionsSection({
  collections,
}: {
  collections: DashboardCollectionSummary[];
}) {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Collections</h2>
        <Link
          href="/collections"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          View all
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((collection) => (
          <CollectionCard key={collection.id} collection={collection} />
        ))}
      </div>
    </section>
  );
}
