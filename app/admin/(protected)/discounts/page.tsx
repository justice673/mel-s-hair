import AddDiscountButton from "@/components/admin/AddDiscountButton";
import DiscountSettingsForm from "@/components/admin/DiscountSettingsForm";
import DiscountsList from "@/components/admin/DiscountsList";
import { getAllProducts } from "@/lib/data/products";
import { getSettings } from "@/lib/data/settings";

export const metadata = { title: "Discounts | Mel's Lux Hairs Admin" };

export default async function AdminDiscountsPage() {
  const [products, settings] = await Promise.all([
    getAllProducts(),
    getSettings(),
  ]);
  const onSaleProducts = products.filter((product) => product.onSale);
  const availableProducts = products.filter((product) => !product.onSale);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-heading text-3xl font-medium tracking-tight text-cocoa">
          Discounts
        </h1>
        <p className="mt-1 text-[0.92rem] text-cocoa-muted">
          Manage the homepage flash sale window and see what&apos;s on sale.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-champagne-deep">
          Sale window
        </h2>
        <DiscountSettingsForm settings={settings} />
      </section>

      <section className="space-y-4 border-t border-line pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-champagne-deep">
            Products on sale ({onSaleProducts.length})
          </h2>
          <AddDiscountButton products={availableProducts} />
        </div>

        <DiscountsList products={onSaleProducts} />
      </section>
    </div>
  );
}
