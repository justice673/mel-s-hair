"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  PiArrowsDownUpLight,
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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import ProductForm from "@/components/admin/ProductForm";
import {
  deleteProduct,
  updateProduct,
} from "@/app/admin/(protected)/products/actions";
import { formatPrice } from "@/lib/products";
import type { Product } from "@/lib/products";
import type { Collection } from "@/lib/data/collections";

type SortKey = "name" | "price" | "stock";

export default function ProductsTable({
  products,
  collections,
}: {
  products: Product[];
  collections: Collection[];
}) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortAsc, setSortAsc] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const editingProduct = products.find((product) => product.id === editingId);

  function toggleSort(key: SortKey) {
    if (key === sortKey) {
      setSortAsc((value) => !value);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  }

  const rows = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    const filtered = trimmed
      ? products.filter((product) =>
          `${product.name} ${product.detail} ${product.texture}`
            .toLowerCase()
            .includes(trimmed),
        )
      : products;

    return [...filtered].sort((a, b) => {
      const direction = sortAsc ? 1 : -1;
      if (sortKey === "price") return (a.price - b.price) * direction;
      if (sortKey === "stock") return (a.stock - b.stock) * direction;
      return a.name.localeCompare(b.name) * direction;
    });
  }, [products, query, sortKey, sortAsc]);

  const columns: { key: SortKey | "texture"; label: string; sortable: boolean }[] = [
    { key: "name", label: "Product", sortable: true },
    { key: "price", label: "Price", sortable: true },
    { key: "stock", label: "Stock", sortable: true },
    { key: "texture", label: "Texture", sortable: false },
  ];

  return (
    <div className="space-y-4">
      <Input
        placeholder="Search products…"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="max-w-xs"
      />

      <div className="overflow-x-auto border border-line">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((column) => (
                <TableHead key={column.key}>
                  {column.sortable ? (
                    <button
                      type="button"
                      className="flex items-center gap-1"
                      onClick={() => toggleSort(column.key as SortKey)}
                    >
                      {column.label}
                      <PiArrowsDownUpLight size={13} />
                    </button>
                  ) : (
                    column.label
                  )}
                </TableHead>
              ))}
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length + 1}
                  className="py-10 text-center text-cocoa-muted"
                >
                  No products match that search.
                </TableCell>
              </TableRow>
            ) : (
              rows.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="relative size-11 shrink-0 overflow-hidden bg-blush">
                        <Image
                          src={product.image}
                          alt=""
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-medium text-cocoa">
                          {product.name}
                        </p>
                        <p className="truncate text-[0.78rem] text-cocoa-muted">
                          {product.detail}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p>{formatPrice(product.price)}</p>
                    {product.onSale && product.salePrice ? (
                      <p className="text-[0.78rem] text-champagne-deep">
                        Sale {formatPrice(product.salePrice)}
                      </p>
                    ) : null}
                  </TableCell>
                  <TableCell>
                    {product.stock <= 0 ? (
                      <Badge variant="destructive">Out of stock</Badge>
                    ) : (
                      product.stock
                    )}
                  </TableCell>
                  <TableCell>{product.texture}</TableCell>
                  <TableCell>
                    <div className="flex justify-end">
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
                                Delete
                              </DropdownMenuItem>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  Delete this product?
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  {product.name} will be removed from the shop.
                                  This can&apos;t be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <form
                                  action={deleteProduct.bind(null, product.id)}
                                >
                                  <AlertDialogAction asChild>
                                    <Button type="submit" variant="destructive">
                                      Delete
                                    </Button>
                                  </AlertDialogAction>
                                </form>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Sheet
        open={Boolean(editingProduct)}
        onOpenChange={(value) => {
          if (!value) setEditingId(null);
        }}
      >
        <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-2xl">
          <SheetHeader>
            <SheetTitle>Edit product</SheetTitle>
          </SheetHeader>
          <div className="px-4 pb-6">
            {editingProduct ? (
              <ProductForm
                product={editingProduct}
                collections={collections}
                action={updateProduct.bind(null, editingProduct.id)}
                onDone={() => setEditingId(null)}
              />
            ) : null}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
