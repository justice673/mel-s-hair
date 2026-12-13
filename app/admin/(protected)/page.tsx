import Link from "next/link";
import {
  PiHandbagSimpleLight,
  PiPercentLight,
  PiSquaresFourLight,
  PiWarningCircleLight,
} from "react-icons/pi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import RecentActivity from "@/components/admin/RecentActivity";
import SaleExpiryBanner from "@/components/admin/SaleExpiryBanner";
import StockRadialChart from "@/components/admin/charts/StockRadialChart";
import TextureDonutChart from "@/components/admin/charts/TextureDonutChart";
import VisitsAreaChart from "@/components/admin/charts/VisitsAreaChart";
import { getRecentActivity } from "@/lib/data/activity";
import { getAllCollections } from "@/lib/data/collections";
import { getAllProducts } from "@/lib/data/products";
import { getSettings } from "@/lib/data/settings";
import { getVisits } from "@/lib/data/visits";

export const metadata = { title: "Admin Dashboard | Mel's Lux Hairs" };
export const instant = false;

export default async function AdminDashboardPage() {
  const [products, collections, settings, visits, activity] = await Promise.all([
    getAllProducts(),
    getAllCollections(),
    getSettings(),
    getVisits(30),
    getRecentActivity(8),
  ]);

  const outOfStock = products.filter((product) => product.stock <= 0).length;
  const inStock = products.length - outOfStock;
  const onSale = products.filter((product) => product.onSale).length;

  const textureCounts = ["Straight", "Wavy", "Curly"].map((texture) => ({
    texture,
    count: products.filter((product) => product.texture === texture).length,
  }));

  const stats = [
    {
      label: "Products",
      value: products.length,
      icon: PiHandbagSimpleLight,
      href: "/admin/products",
    },
    {
      label: "Out of stock",
      value: outOfStock,
      icon: PiWarningCircleLight,
      href: "/admin/products",
    },
    {
      label: "On sale",
      value: onSale,
      icon: PiPercentLight,
      href: "/admin/discounts",
    },
    {
      label: "Collections",
      value: collections.length,
      icon: PiSquaresFourLight,
      href: "/admin/collections",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl font-medium tracking-tight text-cocoa">
          Dashboard
        </h1>
        <p className="mt-1 text-[0.92rem] text-cocoa-muted">
          A quick look at the storefront.
        </p>
      </div>

      <SaleExpiryBanner
        saleEndsAt={settings.saleEndsAt}
        saleActive={settings.saleActive}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <Card className="transition-colors hover:border-cocoa">
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-[0.78rem] font-medium uppercase tracking-[0.12em] text-cocoa-muted">
                  {stat.label}
                  <stat.icon size={18} />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-heading text-3xl font-medium text-cocoa">
                  {stat.value}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <VisitsAreaChart data={visits} />
        </div>
        <StockRadialChart inStock={inStock} outOfStock={outOfStock} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <TextureDonutChart data={textureCounts} />
        <RecentActivity entries={activity} />
      </div>
    </div>
  );
}
