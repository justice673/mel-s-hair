"use client";

import type { ReactNode } from "react";
import { CartProvider } from "@/components/cart/CartContext";
import CartSheet from "@/components/cart/CartSheet";
import { ProductsProvider } from "@/components/ProductsContext";
import type { Product } from "@/lib/products";

export default function Providers({
  products,
  children,
}: {
  products: Product[];
  children: ReactNode;
}) {
  return (
    <ProductsProvider products={products}>
      <CartProvider>
        {children}
        <CartSheet />
      </CartProvider>
    </ProductsProvider>
  );
}
