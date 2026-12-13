"use client";

import { useState } from "react";
import { PiPlusLight } from "react-icons/pi";
import ProductForm from "@/components/admin/ProductForm";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { createProduct } from "@/app/admin/(protected)/products/actions";
import type { Collection } from "@/lib/data/collections";

export default function AddProductButton({
  collections,
}: {
  collections: Collection[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <Button onClick={() => setOpen(true)}>
        <PiPlusLight size={16} />
        Add product
      </Button>
      <SheetContent
        side="right"
        className="w-full overflow-y-auto sm:max-w-2xl"
      >
        <SheetHeader>
          <SheetTitle>Add product</SheetTitle>
        </SheetHeader>
        <div className="px-4 pb-6">
          <ProductForm
            collections={collections}
            action={createProduct}
            onDone={() => setOpen(false)}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
