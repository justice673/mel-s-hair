"use client";

import { useActionState, useEffect } from "react";
import ImageUploader from "@/components/admin/ImageUploader";
import { useFormKey } from "@/components/admin/useFormKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { TextureGuide } from "@/lib/data/textures";
import type { TextureFormState } from "@/app/admin/(protected)/textures/actions";

export default function TextureForm({
  texture,
  action,
  onDone,
}: {
  texture: TextureGuide;
  action: (
    state: TextureFormState,
    formData: FormData,
  ) => Promise<TextureFormState>;
  onDone?: () => void;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const errors = state?.fieldErrors ?? {};
  const formKey = useFormKey(state);
  const v = state?.values;

  useEffect(() => {
    if (state?.success) onDone?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  return (
    <form key={formKey} action={formAction} className="max-w-xl space-y-6">
      {state?.error ? (
        <p className="border border-line-strong bg-blush/40 px-4 py-3 text-[0.85rem] text-cocoa">
          {state.error}
        </p>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          name="name"
          required
          defaultValue={v?.name ?? texture.name}
        />
        {errors.name ? (
          <p className="text-[0.8rem] text-red-600">{errors.name}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="eyebrow">Eyebrow</Label>
        <Input
          id="eyebrow"
          name="eyebrow"
          required
          placeholder="Sleek · Silky · Soft"
          defaultValue={v?.eyebrow ?? texture.eyebrow}
        />
        {errors.eyebrow ? (
          <p className="text-[0.8rem] text-red-600">{errors.eyebrow}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          rows={3}
          required
          defaultValue={v?.description ?? texture.description}
        />
        {errors.description ? (
          <p className="text-[0.8rem] text-red-600">{errors.description}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Notes (one per line)</Label>
        <Textarea
          id="notes"
          name="notes"
          rows={4}
          defaultValue={v?.notes ?? texture.notes.join("\n")}
        />
      </div>

      <ImageUploader
        name="image"
        label="Photo"
        existingImages={[texture.image]}
      />

      <div className="flex items-center gap-3 border-t border-line pt-6">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save changes"}
        </Button>
        <Button type="button" variant="outline" onClick={() => onDone?.()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
