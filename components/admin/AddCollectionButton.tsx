"use client";

import { useState } from "react";
import { PiPlusLight } from "react-icons/pi";
import CollectionForm from "@/components/admin/CollectionForm";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { createCollection } from "@/app/admin/(protected)/collections/actions";

export default function AddCollectionButton() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <Button onClick={() => setOpen(true)}>
        <PiPlusLight size={16} />
        Add collection
      </Button>
      <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>Add collection</SheetTitle>
        </SheetHeader>
        <div className="px-4 pb-6">
          <CollectionForm action={createCollection} onDone={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
