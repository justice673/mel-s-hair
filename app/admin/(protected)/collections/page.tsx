import AddCollectionButton from "@/components/admin/AddCollectionButton";
import CollectionsTable from "@/components/admin/CollectionsTable";
import { getAllCollections } from "@/lib/data/collections";

export const metadata = { title: "Collections | Mel's Lux Hairs Admin" };

export default async function AdminCollectionsPage() {
  const collections = await getAllCollections();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-medium tracking-tight text-cocoa">
            Collections
          </h1>
          <p className="mt-1 text-[0.92rem] text-cocoa-muted">
            {collections.length}{" "}
            {collections.length === 1 ? "collection" : "collections"}
          </p>
        </div>
        <AddCollectionButton />
      </div>

      <CollectionsTable collections={collections} />
    </div>
  );
}
