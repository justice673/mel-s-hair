import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Providers from "@/components/Providers";
import VisitTracker from "@/components/VisitTracker";
import { getAllProducts } from "@/lib/data/products";
import { getSettings } from "@/lib/data/settings";

export default async function StorefrontLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [products, settings] = await Promise.all([
    getAllProducts(),
    getSettings(),
  ]);

  return (
    <Providers products={products}>
      <VisitTracker />
      <Navbar />
      <div className="flex min-h-full flex-1 flex-col">{children}</div>
      <Footer settings={settings} />
    </Providers>
  );
}
