"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(hover: hover) and (pointer: fine)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * True only on a device with a real mouse or trackpad. Every pointer-driven
 * effect (fluid cursor, magnets, proximity text) is gated on this: touch has
 * no hover, and running them there only costs battery.
 *
 * The server snapshot is `false`, so effects mount after hydration and never
 * cause a server/client mismatch.
 */
export function useFinePointer() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
