"use client";

import { useState } from "react";
import { PiPlusLight } from "react-icons/pi";
import DiscountForm from "@/components/admin/DiscountForm";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { addProductDiscount } from "@/app/admin/(protected)/discounts/actions";
import type { Product } from "@/lib/products";

export default function AddDiscountButton({
  products,
}: {
  products: Product[];
}) {
  const [open, setOpen] = useState(false);

  if (products.length === 0) {
    return (
      <Button type="button" disabled title="Every product is already on sale">
        <PiPlusLight size={16} />
        Add discount
      </Button>
    );
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <Button onClick={() => setOpen(true)}>
        <PiPlusLight size={16} />
        Add discount
      </Button>
      <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>Add discount</SheetTitle>
        </SheetHeader>
        <div className="px-4 pb-6">
          <DiscountForm
            productOptions={products}
            action={addProductDiscount}
            onDone={() => setOpen(false)}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
