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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import CollectionForm from "@/components/admin/CollectionForm";
import {
  deleteCollection,
  updateCollection,
} from "@/app/admin/(protected)/collections/actions";
import type { Collection } from "@/lib/data/collections";

export default function CollectionsTable({
  collections,
}: {
  collections: Collection[];
}) {
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const editingCollection = collections.find(
    (collection) => collection.slug === editingSlug,
  );

  if (collections.length === 0) {
    return (
      <p className="border border-line px-6 py-10 text-center text-cocoa-muted">
        No collections yet.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto border border-line">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Collection</TableHead>
            <TableHead>Slug</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {collections.map((collection) => (
            <TableRow key={collection.slug}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="relative size-11 shrink-0 overflow-hidden bg-blush">
                    <Image
                      src={collection.image}
                      alt=""
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-medium text-cocoa">
                      {collection.name}
                    </p>
                    <p className="truncate text-[0.78rem] text-cocoa-muted">
                      {collection.detail}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-cocoa-muted">
                {collection.slug}
              </TableCell>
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
                          setEditingSlug(collection.slug);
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
                              Delete this collection?
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                              {collection.name} will be removed. Products in it
                              become uncategorized. This can&apos;t be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <form
                              action={deleteCollection.bind(
                                null,
                                collection.slug,
                              )}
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
          ))}
        </TableBody>
      </Table>

      <Sheet
        open={Boolean(editingCollection)}
        onOpenChange={(value) => {
          if (!value) setEditingSlug(null);
        }}
      >
        <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-xl">
          <SheetHeader>
            <SheetTitle>Edit collection</SheetTitle>
          </SheetHeader>
          <div className="px-4 pb-6">
            {editingCollection ? (
              <CollectionForm
                collection={editingCollection}
                action={updateCollection.bind(null, editingCollection.slug)}
                onDone={() => setEditingSlug(null)}
              />
            ) : null}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
