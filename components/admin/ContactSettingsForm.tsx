"use client";

import { useActionState } from "react";
import { useFormKey } from "@/components/admin/useFormKey";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateContactSettings } from "@/app/admin/(protected)/settings/actions";
import type { Settings } from "@/lib/data/settings";

export default function ContactSettingsForm({
  settings,
}: {
  settings: Settings;
}) {
  const [state, formAction, pending] = useActionState(
    updateContactSettings,
    undefined,
  );
  const errors = state?.fieldErrors ?? {};
  const formKey = useFormKey(state);
  const v = state?.values;

  return (
    <form key={formKey} action={formAction} className="max-w-xl space-y-6">
      {state?.success ? (
        <p className="border border-line-strong bg-blush/40 px-4 py-3 text-[0.85rem] text-cocoa">
          Contact details updated.
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="ownerWhatsapp">
            WhatsApp number (digits only, intl.)
          </Label>
          <Input
            id="ownerWhatsapp"
            name="ownerWhatsapp"
            required
            placeholder="237600000000"
            defaultValue={v?.ownerWhatsapp ?? settings.ownerWhatsapp}
          />
          {errors.ownerWhatsapp ? (
            <p className="text-[0.8rem] text-red-600">
              {errors.ownerWhatsapp}
            </p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="whatsappDisplay">WhatsApp display</Label>
          <Input
            id="whatsappDisplay"
            name="whatsappDisplay"
            required
            placeholder="+237 6XX XXX XXX"
            defaultValue={v?.whatsappDisplay ?? settings.whatsappDisplay}
          />
          {errors.whatsappDisplay ? (
            <p className="text-[0.8rem] text-red-600">
              {errors.whatsappDisplay}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          defaultValue={v?.email ?? settings.email}
        />
        {errors.email ? (
          <p className="text-[0.8rem] text-red-600">{errors.email}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="instagramUrl">Instagram URL</Label>
        <Input
          id="instagramUrl"
          name="instagramUrl"
          type="url"
          required
          defaultValue={v?.instagramUrl ?? settings.instagramUrl}
        />
        {errors.instagramUrl ? (
          <p className="text-[0.8rem] text-red-600">{errors.instagramUrl}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="tiktokUrl">TikTok URL</Label>
        <Input
          id="tiktokUrl"
          name="tiktokUrl"
          type="url"
          required
          defaultValue={v?.tiktokUrl ?? settings.tiktokUrl}
        />
        {errors.tiktokUrl ? (
          <p className="text-[0.8rem] text-red-600">{errors.tiktokUrl}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="facebookUrl">Facebook URL (optional)</Label>
        <Input
          id="facebookUrl"
          name="facebookUrl"
          type="url"
          defaultValue={v?.facebookUrl ?? settings.facebookUrl ?? ""}
        />
        {errors.facebookUrl ? (
          <p className="text-[0.8rem] text-red-600">{errors.facebookUrl}</p>
        ) : null}
      </div>

      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save contact details"}
      </Button>
    </form>
  );
}
