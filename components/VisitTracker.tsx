"use client";

import { useEffect } from "react";
import { trackVisit } from "@/app/actions/track-visit";

export default function VisitTracker() {
  useEffect(() => {
    trackVisit();
  }, []);

  return null;
}
