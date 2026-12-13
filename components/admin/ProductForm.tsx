"use client";

import { useActionState, useEffect } from "react";
import ImageUploader from "@/components/admin/ImageUploader";
import { useFormKey } from "@/components/admin/useFormKey";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { Collection } from "@/lib/data/collections";
import type { Product } from "@/lib/products";
import {
  laceOptions,
  lengthOptions,
  textureOptions,
} from "@/lib/validation/product";
import type { ProductFormState } from "@/app/admin/(protected)/products/actions";

type ProductFormProps = {
  product?: Product;
  collections: Collection[];
  action: (
    state: ProductFormState,
    formData: FormData,
  ) => Promise<ProductFormState>;
  onDone?: () => void;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function ProductForm({
  product,
  collections,
  action,
  onDone,
}: ProductFormProps) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const errors = state?.fieldErrors ?? {};
  const formKey = useFormKey(state);
  const v = state?.values;

  useEffect(() => {
    if (state?.success) onDone?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  return (
    <form key={formKey} action={formAction} className="max-w-3xl space-y-8">
      {state?.error ? (
        <p className="border border-line-strong bg-blush/40 px-4 py-3 text-[0.85rem] text-cocoa">
          {state.error}
        </p>
      ) : null}

      <section className="space-y-5">
        <h2 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-champagne-deep">
          Basics
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              required
              defaultValue={v?.name ?? product?.name}
              onChange={(event) => {
                if (product) return;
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
              defaultValue={v?.slug ?? product?.slug}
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
            placeholder={'e.g. 13×4 lace · 22"'}
            defaultValue={v?.detail ?? product?.detail}
          />
          {errors.detail ? (
            <p className="text-[0.8rem] text-red-600">{errors.detail}</p>
          ) : null}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="price">Price (FCFA)</Label>
            <Input
              id="price"
              name="price"
              type="number"
              min={0}
              required
              defaultValue={v?.price ?? product?.price}
            />
            {errors.price ? (
              <p className="text-[0.8rem] text-red-600">{errors.price}</p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="stock">Stock</Label>
            <Input
              id="stock"
              name="stock"
              type="number"
              min={0}
              required
              defaultValue={v?.stock ?? product?.stock ?? 0}
            />
            {errors.stock ? (
              <p className="text-[0.8rem] text-red-600">{errors.stock}</p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div className="space-y-2">
            <Label>Texture</Label>
            <Select
              name="texture"
              defaultValue={v?.texture ?? product?.texture ?? "Straight"}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {textureOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Length</Label>
            <Select
              name="length"
              defaultValue={v?.length ?? product?.length ?? "Medium"}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {lengthOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Lace</Label>
            <Select
              name="lace"
              defaultValue={v?.lace ?? product?.lace ?? "HD lace"}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {laceOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Collection</Label>
          <Select
            name="collectionSlug"
            defaultValue={v?.collectionSlug ?? product?.collectionSlug ?? "none"}
          >
            <SelectTrigger className="w-full sm:w-64">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No collection</SelectItem>
              {collections.map((collection) => (
                <SelectItem key={collection.slug} value={collection.slug}>
                  {collection.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-[0.9rem] text-cocoa">
            <Checkbox
              name="isNew"
              defaultChecked={v ? v.isNew === "on" : product?.isNew}
              value="on"
            />
            Mark as new
          </label>
          <label className="flex items-center gap-2 text-[0.9rem] text-cocoa">
            <Checkbox
              name="isBestSeller"
              defaultChecked={v ? v.isBestSeller === "on" : product?.isBestSeller}
              value="on"
            />
            Mark as best seller
          </label>
        </div>
      </section>

      <section className="space-y-5 border-t border-line pt-6">
        <h2 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-champagne-deep">
          Photos
        </h2>
        <ImageUploader
          name="image"
          label="Primary photo"
          existingImages={product ? [product.image] : []}
        />
        {errors.image ? (
          <p className="text-[0.8rem] text-red-600">{errors.image}</p>
        ) : null}
        <ImageUploader
          name="gallery"
          label="Gallery photos (optional)"
          multiple
          existingImages={product?.images?.filter((img) => img !== product.image)}
          hint="Uploading new gallery photos replaces the existing set."
        />
      </section>

      <section className="space-y-5 border-t border-line pt-6">
        <h2 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-champagne-deep">
          Discount
        </h2>
        <label className="flex items-center gap-2 text-[0.9rem] text-cocoa">
          <Checkbox
            name="onSale"
            defaultChecked={v ? v.onSale === "on" : product?.onSale}
            value="on"
          />
          On sale
        </label>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="salePrice">Sale price (FCFA)</Label>
            <Input
              id="salePrice"
              name="salePrice"
              type="number"
              min={0}
              defaultValue={v?.salePrice ?? product?.salePrice}
            />
            {errors.salePrice ? (
              <p className="text-[0.8rem] text-red-600">{errors.salePrice}</p>
            ) : null}
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="saleTagline">Sale tagline</Label>
          <Textarea
            id="saleTagline"
            name="saleTagline"
            rows={2}
            placeholder="Short marketing line shown in the flash sale carousel"
            defaultValue={v?.saleTagline ?? product?.saleTagline}
          />
        </div>
      </section>

      <div className="flex items-center gap-3 border-t border-line pt-6">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : product ? "Save changes" : "Create product"}
        </Button>
        <Button type="button" variant="outline" onClick={() => onDone?.()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
