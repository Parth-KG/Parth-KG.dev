"use client";

import { MotionConfig } from "motion/react";
import dynamic from "next/dynamic";
import { ThemeProvider } from "next-themes";

const Toaster = dynamic(
  () => import("@/components/ui/sonner").then((mod) => mod.Toaster),
  { ssr: false }
);

/**
 * Each page keeps its own theme choice: home and research default to the OS
 * setting, engineering to dark. Separate storage keys keep them apart.
 */
export function Providers({
  children,
  storageKey = "theme",
  defaultTheme = "system",
}: {
  children: React.ReactNode;
  storageKey?: string;
  defaultTheme?: "system" | "light" | "dark";
}) {
  return (
    <ThemeProvider
      enableSystem
      disableTransitionOnChange
      enableColorScheme
      storageKey={storageKey}
      defaultTheme={defaultTheme}
      attribute="class"
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      <Toaster />
    </ThemeProvider>
  );
}
