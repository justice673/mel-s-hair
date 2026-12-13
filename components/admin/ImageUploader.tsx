"use client";

import Image from "next/image";
import { useState } from "react";
import { PiImageLight } from "react-icons/pi";
import { Label } from "@/components/ui/label";

type ImageUploaderProps = {
  name: string;
  label: string;
  multiple?: boolean;
  existingImages?: string[];
  hint?: string;
};

export default function ImageUploader({
  name,
  label,
  multiple = false,
  existingImages = [],
  hint,
}: ImageUploaderProps) {
  const [previews, setPreviews] = useState<string[]>([]);

  function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    setPreviews(files.map((file) => URL.createObjectURL(file)));
  }

  const thumbnails = previews.length > 0 ? previews : existingImages;

  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <input
        id={name}
        name={name}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        multiple={multiple}
        onChange={onChange}
        className="block w-full text-[0.85rem] text-cocoa-muted file:mr-3 file:border file:border-line-strong file:bg-pearl file:px-3 file:py-1.5 file:text-[0.78rem] file:font-medium file:uppercase file:tracking-[0.1em]"
      />
      {hint ? <p className="text-[0.78rem] text-cocoa-muted">{hint}</p> : null}
      {thumbnails.length > 0 ? (
        <div className="flex flex-wrap gap-2 pt-1">
          {thumbnails.map((src, index) => (
            <div
              key={src + index}
              className="relative size-16 overflow-hidden border border-line-strong bg-blush"
            >
              {src.startsWith("blob:") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src} alt="" className="size-full object-cover" />
              ) : (
                <Image src={src} alt="" fill sizes="64px" className="object-cover" />
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex size-16 items-center justify-center border border-dashed border-line-strong text-cocoa-muted">
          <PiImageLight size={22} />
        </div>
      )}
    </div>
  );
}
