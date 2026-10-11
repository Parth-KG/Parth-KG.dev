"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * True when the user asks for reduced motion. Unlike a one-time read, this
 * updates live if they flip the OS setting mid-session, so effects like the
 * fluid cursor unmount (and clean up) straight away.
 *
 * Server snapshot is `false`; CSS in globals.css covers the first paint.
 */
export function useReducedMotionLive() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
