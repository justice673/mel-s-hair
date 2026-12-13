"use client";

import { useActionState, useEffect } from "react";
import { useFormKey } from "@/components/admin/useFormKey";
import { Button } from "@/components/ui/button";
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
import { formatPrice } from "@/lib/products";
import type { Product } from "@/lib/products";
import type { ProductDiscountFormState } from "@/app/admin/(protected)/discounts/actions";

type DiscountFormProps = {
  product?: Product;
  productOptions?: Product[];
  action: (
    state: ProductDiscountFormState,
    formData: FormData,
  ) => Promise<ProductDiscountFormState>;
  onDone?: () => void;
};

export default function DiscountForm({
  product,
  productOptions,
  action,
  onDone,
}: DiscountFormProps) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const errors = state?.fieldErrors ?? {};
  const formKey = useFormKey(state);
  const v = state?.values;

  useEffect(() => {
    if (state?.success) onDone?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  return (
    <form key={formKey} action={formAction} className="space-y-6">
      {state?.error ? (
        <p className="border border-line-strong bg-blush/40 px-4 py-3 text-[0.85rem] text-cocoa">
          {state.error}
        </p>
      ) : null}

      {product ? (
        <div className="space-y-2">
          <Label>Product</Label>
          <p className="border border-line bg-blush/20 px-3 py-2 text-[0.9rem] text-cocoa">
            {product.name}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <Label htmlFor="productId">Product</Label>
          <Select name="productId" defaultValue={v?.productId}>
            <SelectTrigger className="w-full" id="productId">
              <SelectValue placeholder="Select a product" />
            </SelectTrigger>
            <SelectContent>
              {(productOptions ?? []).map((option) => (
                <SelectItem key={option.id} value={option.id}>
                  {option.name} · {formatPrice(option.price)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.productId ? (
            <p className="text-[0.8rem] text-red-600">{errors.productId}</p>
          ) : null}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="salePrice">Sale price (FCFA)</Label>
        <Input
          id="salePrice"
          name="salePrice"
          type="number"
          min={0}
          required
          defaultValue={v?.salePrice ?? product?.salePrice}
        />
        {product ? (
          <p className="text-[0.78rem] text-cocoa-muted">
            Regular price: {formatPrice(product.price)}
          </p>
        ) : null}
        {errors.salePrice ? (
          <p className="text-[0.8rem] text-red-600">{errors.salePrice}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="saleTagline">Sale tagline (optional)</Label>
        <Textarea
          id="saleTagline"
          name="saleTagline"
          rows={2}
          placeholder="Short marketing line shown in the flash sale carousel"
          defaultValue={v?.saleTagline ?? product?.saleTagline}
        />
      </div>

      <div className="flex items-center gap-3 border-t border-line pt-6">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : product ? "Save discount" : "Add discount"}
        </Button>
        <Button type="button" variant="outline" onClick={() => onDone?.()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
