import Link from "next/link";

import { SOURCE_CODE_GITHUB_URL } from "@/config/site";
import { cn } from "@/lib/utils";

const LINKS = [
  { title: "GitHub", href: "https://github.com/Parth-KG" },
  { title: "LinkedIn", href: "https://www.linkedin.com/in/parth-krishan-goswami/" },
  { title: "Hashnode", href: "https://parthkg.hashnode.dev" },
  { title: "ORCID", href: "https://orcid.org/0009-0004-8674-6002" },
];

type Other = { title: string; href: string; note: string };

export function SiteFooter({ other, others }: { other?: Other; others?: Other[] }) {
  const links = others ?? (other ? [other] : []);
  return (
    <footer className="max-w-screen overflow-x-hidden px-2">
      <div className="screen-line-before mx-auto border-x border-edge pt-4 md:max-w-3xl">
        <p className="mb-1 px-4 font-mono text-sm text-muted-foreground">
          © 2026 Parth Krishan Goswami. Built on the{" "}
          <a className="link" href={SOURCE_CODE_GITHUB_URL} target="_blank" rel="noopener">
            chanhdai.com
          </a>{" "}
          layout by Nguyen Chanh Dai, MIT licence.
        </p>
        <div className="mb-4 space-y-1 px-4 font-mono text-sm text-muted-foreground">
          {links.map((l) => (
            <p key={l.href}>
              <Link className="link text-foreground" href={l.href}>
                {l.title}
              </Link>
              : {l.note}
            </p>
          ))}
        </div>

        <div
          className={cn(
            "screen-line-before screen-line-after flex w-full before:z-1 after:z-1",
            "bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] [--pattern-foreground:var(--color-edge)]/56"
          )}
        >
          <div className="mx-auto flex items-center justify-center border-x border-edge bg-background">
            {LINKS.map((l, i) => (
              <span key={l.href} className="flex items-center">
                {i > 0 && <span className="flex h-11 w-px bg-edge" aria-hidden />}
                <a
                  className="flex px-4 font-mono text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {l.title}
                </a>
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="pb-[env(safe-area-inset-bottom,0px)]">
        <div className="flex h-2" />
      </div>
    </footer>
  );
}
