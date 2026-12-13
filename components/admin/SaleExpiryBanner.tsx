"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PiWarningCircleLight } from "react-icons/pi";

export default function SaleExpiryBanner({
  saleEndsAt,
  saleActive,
}: {
  saleEndsAt: string;
  saleActive: boolean;
}) {
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    setExpired(new Date(saleEndsAt).getTime() <= Date.now());
  }, [saleEndsAt]);

  if (!saleActive || !expired) return null;

  return (
    <div className="flex items-start gap-3 border border-line-strong bg-blush/40 px-5 py-4 text-[0.9rem] text-cocoa">
      <PiWarningCircleLight size={20} className="mt-0.5 shrink-0" />
      <p>
        The flash sale countdown ended on{" "}
        {new Date(saleEndsAt).toLocaleDateString()} but is still marked
        active.{" "}
        <Link
          href="/admin/discounts"
          className="font-medium underline underline-offset-2"
        >
          Update the sale window
        </Link>
        .
      </p>
    </div>
  );
}
