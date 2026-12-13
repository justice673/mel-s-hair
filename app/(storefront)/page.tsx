import BrandStory from "@/components/BrandStory";
import FeaturedProducts from "@/components/FeaturedProducts";
import FlashSale from "@/components/FlashSale";
import Hero from "@/components/Hero";
import NewArrivals from "@/components/NewArrivals";
import Newsletter from "@/components/Newsletter";
import ShopByTexture from "@/components/ShopByTexture";
import ShopWithConfidence from "@/components/ShopWithConfidence";
import Testimonials from "@/components/Testimonials";
import WhyMels from "@/components/WhyMels";
import { getAllProducts } from "@/lib/data/products";
import { getSettings } from "@/lib/data/settings";

export default async function Home() {
  const [products, settings] = await Promise.all([
    getAllProducts(),
    getSettings(),
  ]);
  const saleProducts = settings.saleActive
    ? products.filter((product) => product.onSale)
    : [];

  return (
    <main className="flex-1">
      <Hero />
      <ShopByTexture />
      <NewArrivals />
      <FeaturedProducts />
      <FlashSale
        saleProducts={saleProducts}
        saleHeadline={settings.saleHeadline}
        saleHeading={settings.saleHeading}
        saleEndsAt={settings.saleEndsAt}
      />
      <BrandStory />
      <WhyMels />
      <ShopWithConfidence />
      <Testimonials />
      <Newsletter />
    </main>
  );
}
