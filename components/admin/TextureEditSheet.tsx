"use client";

import { useState } from "react";
import { PiPencilSimpleLight } from "react-icons/pi";
import TextureForm from "@/components/admin/TextureForm";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { updateTexture } from "@/app/admin/(protected)/textures/actions";
import type { TextureGuide } from "@/lib/data/textures";

export default function TextureEditSheet({
  texture,
}: {
  texture: TextureGuide;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex shrink-0 items-center gap-1.5 text-[0.78rem] font-medium text-cocoa underline underline-offset-2"
      >
        <PiPencilSimpleLight size={14} />
        Edit
      </button>
      <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>Edit {texture.name}</SheetTitle>
        </SheetHeader>
        <div className="px-4 pb-6">
          <TextureForm
            texture={texture}
            action={updateTexture.bind(null, texture.slug)}
            onDone={() => setOpen(false)}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
