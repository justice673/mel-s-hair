"use client";

import { useEffect, useRef, useState } from "react";

/**
 * React resets uncontrolled form fields to their mounted defaultValue after
 * every action submission, success or failure. Remounting the <form> (via
 * this key) whenever `state` changes lets a fresh defaultValue — built from
 * the server-echoed submitted values — take effect instead.
 */
export function useFormKey(state: unknown) {
  const [key, setKey] = useState(0);
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    setKey((value) => value + 1);
  }, [state]);

  return key;
}
