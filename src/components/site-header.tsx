import Link from "next/link";

import { Mark } from "@/components/mark";
import { PAGES } from "@/config/site";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types/nav";

import { MobileNav } from "./mobile-nav";
import { NavItem as NavLink } from "./nav";
import { ToggleTheme } from "./toggle-theme";

export function SiteHeader({
  current,
  sections = [],
}: {
  /** Which page this is; the home page highlights neither. */
  current: "/" | "/research" | "/engineering";
  /** In-page anchors for the desktop nav; the phone menu lists them too. */
  sections?: NavItem[];
}) {
  return (
    <header className="sticky top-0 z-50 max-w-screen overflow-x-hidden bg-background px-2 pt-2">
      <div
        className={cn(
          "screen-line-before screen-line-after mx-auto flex h-12 items-center gap-3 border-x border-edge px-3 after:z-1 md:max-w-3xl"
        )}
      >
        <Link href="/" aria-label="Home" className="flex items-center text-foreground">
          <Mark className="h-6" />
        </Link>

        <nav aria-label="Pages" className="flex items-center gap-3">
          {PAGES.map((p, i) => (
            <span key={p.href} className="flex items-center gap-3">
              {i > 0 && <span className="h-4 w-px bg-border" aria-hidden />}
              <NavLink href={p.href} active={p.href === current}>
                {p.title}
              </NavLink>
            </span>
          ))}
        </nav>

        <div className="flex-1" />

        <nav aria-label="Sections" className="hidden items-center gap-4 md:flex">
          {sections.map((s) => (
            <a
              key={s.href}
              href={s.href}
              className="font-mono text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {s.title}
            </a>
          ))}
        </nav>

        <ToggleTheme />
        <MobileNav items={[...sections, ...PAGES.filter((p) => p.href !== current)]} className="md:hidden" />
      </div>
      <div
        className={cn(
          "mx-auto h-2 border-x border-edge md:max-w-3xl",
          "bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] [--pattern-foreground:var(--color-edge)]/56"
        )}
      />
    </header>
  );
}
