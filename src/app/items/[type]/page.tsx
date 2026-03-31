import { ITEM_TYPES } from "@/lib/mock-data";

interface ItemsTypePageProps {
  params: Promise<{ type: string }>;
}

export default async function ItemsTypePage({ params }: ItemsTypePageProps) {
  const { type } = await params;
  const itemType = ITEM_TYPES.find((t) => t.slug === type);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-foreground capitalize">
        {itemType?.name ?? type}s
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {itemType ? `${itemType.count} items` : "Unknown type"}
      </p>
    </div>
  );
}
