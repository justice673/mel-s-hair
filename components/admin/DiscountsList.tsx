"use client";

import Image from "next/image";
import { useState } from "react";
import {
  PiDotsThreeVerticalLight,
  PiPencilSimpleLight,
  PiTrashSimpleLight,
} from "react-icons/pi";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import DiscountForm from "@/components/admin/DiscountForm";
import {
  removeProductDiscount,
  updateProductDiscount,
} from "@/app/admin/(protected)/discounts/actions";
import { formatPrice, getDiscountLabel } from "@/lib/products";
import type { Product } from "@/lib/products";

export default function DiscountsList({ products }: { products: Product[] }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const editingProduct = products.find((product) => product.id === editingId);

  if (products.length === 0) {
    return (
      <p className="border border-line px-6 py-10 text-center text-cocoa-muted">
        No products are on sale. Use &quot;Add discount&quot; above to put one
        on sale.
      </p>
    );
  }

  return (
    <>
      <ul className="divide-y divide-line border border-line">
        {products.map((product) => (
          <li key={product.id} className="flex items-center gap-4 p-4">
            <div className="relative size-14 shrink-0 overflow-hidden bg-blush">
              <Image
                src={product.image}
                alt=""
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-cocoa">
                {product.name}
              </p>
              <p className="text-[0.85rem] text-cocoa-muted">
                {formatPrice(product.salePrice ?? 0)}{" "}
                <span className="line-through">
                  {formatPrice(product.price)}
                </span>{" "}
                · {getDiscountLabel(product)}
              </p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <PiDotsThreeVerticalLight size={18} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onSelect={(event) => {
                    event.preventDefault();
                    setEditingId(product.id);
                  }}
                >
                  <PiPencilSimpleLight size={15} />
                  Edit
                </DropdownMenuItem>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <DropdownMenuItem
                      variant="destructive"
                      onSelect={(event) => event.preventDefault()}
                    >
                      <PiTrashSimpleLight size={15} />
                      Remove discount
                    </DropdownMenuItem>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        Remove this discount?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        {product.name} will go back to its regular price of{" "}
                        {formatPrice(product.price)}.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <form
                        action={removeProductDiscount.bind(null, product.id)}
                      >
                        <AlertDialogAction asChild>
                          <Button type="submit" variant="destructive">
                            Remove
                          </Button>
                        </AlertDialogAction>
                      </form>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </DropdownMenuContent>
            </DropdownMenu>
          </li>
        ))}
      </ul>

      <Sheet
        open={Boolean(editingProduct)}
        onOpenChange={(value) => {
          if (!value) setEditingId(null);
        }}
      >
        <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-xl">
          <SheetHeader>
            <SheetTitle>Edit discount</SheetTitle>
          </SheetHeader>
          <div className="px-4 pb-6">
            {editingProduct ? (
              <DiscountForm
                product={editingProduct}
                action={updateProductDiscount.bind(null, editingProduct.id)}
                onDone={() => setEditingId(null)}
              />
            ) : null}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
