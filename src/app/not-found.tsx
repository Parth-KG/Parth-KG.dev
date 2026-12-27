import type { Metadata } from "next";
import Link from "next/link";

import { Mark } from "@/components/mark";
import { Providers } from "@/components/providers";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Providers storageKey="theme-research" defaultTheme="system">
      <main className="flex min-h-screen max-w-screen items-center justify-center overflow-x-clip px-2">
        <div className="screen-line-before screen-line-after mx-auto w-full border-x border-edge p-8 text-center md:max-w-3xl">
          <Mark className="mx-auto mb-6 size-8" />
          <p className="font-mono text-8xl font-medium">404</p>
          <p className="mt-4 font-mono text-sm text-muted-foreground">
            Nothing here. The number may have been real once.
          </p>
          <p className="mt-6 font-mono text-sm">
            <Link className="link" href="/research">Research</Link> · <Link className="link" href="/engineering">Engineering</Link>
          </p>
        </div>
      </main>
    </Providers>
  );
}
