import AddProductButton from "@/components/admin/AddProductButton";
import ProductsTable from "@/components/admin/ProductsTable";
import { getAllCollections } from "@/lib/data/collections";
import { getAllProducts } from "@/lib/data/products";

export const metadata = { title: "Products | Mel's Lux Hairs Admin" };

export default async function AdminProductsPage() {
  const [products, collections] = await Promise.all([
    getAllProducts(),
    getAllCollections(),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-medium tracking-tight text-cocoa">
            Products
          </h1>
          <p className="mt-1 text-[0.92rem] text-cocoa-muted">
            {products.length} {products.length === 1 ? "product" : "products"}
          </p>
        </div>
        <AddProductButton collections={collections} />
      </div>

      <ProductsTable products={products} collections={collections} />
    </div>
  );
}
