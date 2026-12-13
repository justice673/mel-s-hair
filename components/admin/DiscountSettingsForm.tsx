"use client";

import { useActionState } from "react";
import { useFormKey } from "@/components/admin/useFormKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { updateDiscountSettings } from "@/app/admin/(protected)/discounts/actions";
import type { Settings } from "@/lib/data/settings";

function toLocalInputValue(iso: string) {
  const date = new Date(iso);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export default function DiscountSettingsForm({
  settings,
}: {
  settings: Settings;
}) {
  const [state, formAction, pending] = useActionState(
    updateDiscountSettings,
    undefined,
  );
  const errors = state?.fieldErrors ?? {};
  const formKey = useFormKey(state);
  const v = state?.values;

  return (
    <form key={formKey} action={formAction} className="max-w-xl space-y-6">
      {state?.success ? (
        <p className="border border-line-strong bg-blush/40 px-4 py-3 text-[0.85rem] text-cocoa">
          Sale settings updated.
        </p>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="saleHeadline">Headline (small label)</Label>
        <Input
          id="saleHeadline"
          name="saleHeadline"
          required
          defaultValue={v?.saleHeadline ?? settings.saleHeadline}
        />
        {errors.saleHeadline ? (
          <p className="text-[0.8rem] text-red-600">{errors.saleHeadline}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="saleHeading">Heading</Label>
        <Input
          id="saleHeading"
          name="saleHeading"
          required
          defaultValue={v?.saleHeading ?? settings.saleHeading}
        />
        {errors.saleHeading ? (
          <p className="text-[0.8rem] text-red-600">{errors.saleHeading}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="saleEndsAt">Sale ends at</Label>
        <Input
          id="saleEndsAt"
          name="saleEndsAt"
          type="datetime-local"
          required
          defaultValue={v?.saleEndsAt ?? toLocalInputValue(settings.saleEndsAt)}
        />
        {errors.saleEndsAt ? (
          <p className="text-[0.8rem] text-red-600">{errors.saleEndsAt}</p>
        ) : null}
      </div>

      <label className="flex items-center gap-2 text-[0.9rem] text-cocoa">
        <Checkbox
          name="saleActive"
          defaultChecked={v ? v.saleActive === "on" : settings.saleActive}
          value="on"
        />
        Show the flash sale on the homepage
      </label>

      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save sale settings"}
      </Button>
    </form>
  );
}
