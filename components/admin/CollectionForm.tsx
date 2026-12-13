"use client";

import { useActionState, useEffect } from "react";
import ImageUploader from "@/components/admin/ImageUploader";
import { useFormKey } from "@/components/admin/useFormKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Collection } from "@/lib/data/collections";
import type { CollectionFormState } from "@/app/admin/(protected)/collections/actions";

type CollectionFormProps = {
  collection?: Collection;
  action: (
    state: CollectionFormState,
    formData: FormData,
  ) => Promise<CollectionFormState>;
  onDone?: () => void;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function CollectionForm({
  collection,
  action,
  onDone,
}: CollectionFormProps) {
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

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            required
            defaultValue={v?.name ?? collection?.name}
            onChange={(event) => {
              if (collection) return;
              const slugField = document.getElementById(
                "slug",
              ) as HTMLInputElement | null;
              if (slugField && !slugField.dataset.touched) {
                slugField.value = slugify(event.target.value);
              }
            }}
          />
          {errors.name ? (
            <p className="text-[0.8rem] text-red-600">{errors.name}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="slug">Slug</Label>
          <Input
            id="slug"
            name="slug"
            required
            disabled={Boolean(collection)}
            defaultValue={v?.slug ?? collection?.slug}
            onChange={(event) => {
              event.target.dataset.touched = "true";
            }}
          />
          {errors.slug ? (
            <p className="text-[0.8rem] text-red-600">{errors.slug}</p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="detail">Detail</Label>
        <Input
          id="detail"
          name="detail"
          required
          placeholder="Short line shown on the collections page"
          defaultValue={v?.detail ?? collection?.detail}
        />
        {errors.detail ? (
          <p className="text-[0.8rem] text-red-600">{errors.detail}</p>
        ) : null}
      </div>

      <ImageUploader
        name="image"
        label="Photo"
        existingImages={collection ? [collection.image] : []}
      />
      {errors.image ? (
        <p className="text-[0.8rem] text-red-600">{errors.image}</p>
      ) : null}

      <div className="flex items-center gap-3 border-t border-line pt-6">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : collection ? "Save changes" : "Create collection"}
        </Button>
        <Button type="button" variant="outline" onClick={() => onDone?.()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
