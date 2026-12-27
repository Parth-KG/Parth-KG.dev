import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PersonJsonLd } from "@/components/json-ld";
import { ScrollTop } from "@/components/scroll-top";
import { SeparatorBand } from "@/components/separator-band";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Tag } from "@/components/ui/tag";
import { ENGINEERING_NAV } from "@/config/site";
import { Overview } from "@/features/profile/components/overview";
import { Panel, PanelContent, PanelHeader, PanelTitle } from "@/features/profile/components/panel";
import { ProfileCover } from "@/features/profile/components/profile-cover";
import { ProfileHeader } from "@/features/profile/components/profile-header";
import { Results } from "@/features/profile/components/results";
import { TiltCard } from "@/features/profile/components/results/tilt-card";
import { TeckStack } from "@/features/profile/components/teck-stack";
import { ENGINEERING_STACK } from "@/features/profile/data/tech-stack";
import { USER, ENGINEERING_INTRO } from "@/features/profile/data/user";
import { CountUp } from "@/features/engineering/components/count-up";
import { EmailCta } from "@/features/engineering/components/email-cta";
import { LampGrid } from "@/features/engineering/components/lamp-grid";
import { StripReel } from "@/features/engineering/components/strip-reel";
import { Terminal } from "@/features/engineering/components/terminal";
import { TotaDiagram } from "@/features/engineering/components/tota-diagram";
import {
  CURRENTLY,
  PRODUCTS,
  RECEIPTS,
  SARKARI_DIAGRAM,
  SCREENS,
  STATS,
  TERMINAL_SCRIPT,
  TERMINAL_TITLE,
} from "@/features/engineering/data/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "Parth Krishan Goswami · Engineering" },
  description:
    "What Parth Krishan Goswami ships: Sarkari-Sahayak, Placement Copilot, Tota and a neural network written by hand. Python and ML systems.",
  alternates: { canonical: "/engineering" },
  openGraph: {
    url: "/engineering",
    images: [{ url: "/og-engineering.png", width: 1200, height: 630, alt: "Parth Krishan Goswami · Engineering" }],
  },
};

const DOTS =
  "[--pattern-foreground:var(--color-zinc-950)]/5 dark:[--pattern-foreground:var(--color-white)]/5 bg-[radial-gradient(var(--pattern-foreground)_1px,transparent_0)] bg-size-[10px_10px] bg-center bg-zinc-950/0.75 dark:bg-white/0.75";

export default function EngineeringPage() {
  return (
    <>
      <PersonJsonLd />
      <SiteHeader current="/engineering" sections={ENGINEERING_NAV} />

      <main className="max-w-screen overflow-x-clip px-2">
        <div className="mx-auto md:max-w-3xl">
          <ProfileCover />
          <ProfileHeader flipSentences={ENGINEERING_INTRO.flipSentences} hatchNote={ENGINEERING_INTRO.hatchNote} />
          <SeparatorBand />

          <Overview variant="engineering" />
          <SeparatorBand />

          {/* Terminal hero */}
          <section className="screen-line-before screen-line-after flex border-x border-edge">
            <div className="hidden w-40 shrink-0 flex-col border-r border-edge sm:flex">
              <div className="grow bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] [--pattern-foreground:var(--color-edge)]/56" />
              <p className="border-t border-edge px-4 py-3 font-mono text-xs leading-5 text-muted-foreground">
                02 · Engineering
                <br />
                what I ship
              </p>
            </div>
            <Terminal script={TERMINAL_SCRIPT} title={TERMINAL_TITLE} />
          </section>
          <SeparatorBand />

          {/* Products */}
          <Panel id="products">
            <PanelHeader className="flex flex-wrap items-end justify-between gap-2">
              <PanelTitle>
                Products
                <sup className="ml-1 font-mono text-sm font-normal text-muted-foreground select-none">
                  ({PRODUCTS.length})
                </sup>
              </PanelTitle>
            </PanelHeader>
            <LampGrid items={PRODUCTS} />
          </Panel>
          <SeparatorBand />

          {/* Architecture */}
          <Panel id="architecture">
            <PanelHeader>
              <PanelTitle>Architecture</PanelTitle>
            </PanelHeader>
            <PanelContent className="space-y-3">
              <p className="font-mono text-sm text-muted-foreground">
                Sarkari-Sahayak: one phone call, end to end. The model answers only through six retrieval tools, never from memory.
              </p>
              <figure className="relative m-0 aspect-[4/3] overflow-hidden rounded-xl border border-edge bg-muted/40">
                <Image
                  src={SARKARI_DIAGRAM.src}
                  alt={SARKARI_DIAGRAM.alt}
                  fill
                  sizes="(min-width: 768px) 736px, 100vw"
                  className="object-contain dark:hidden"
                />
                <Image
                  src={SARKARI_DIAGRAM.srcDark}
                  alt={SARKARI_DIAGRAM.alt}
                  fill
                  sizes="(min-width: 768px) 736px, 100vw"
                  className="hidden object-contain dark:block"
                />
              </figure>
              <p className="pt-3 font-mono text-sm text-muted-foreground">
                Tota: the engine never imports a platform. Three adapters in front, one engine behind, three services behind that.
              </p>
              <TotaDiagram />
            </PanelContent>
          </Panel>
          <SeparatorBand />

          {/* Screens */}
          <Panel id="screens">
            <PanelHeader>
              <PanelTitle>Screens</PanelTitle>
            </PanelHeader>
            <PanelContent>
              <StripReel items={SCREENS} />
            </PanelContent>
          </Panel>
          <SeparatorBand />

          {/* Receipts */}
          <Panel id="receipts">
            <PanelHeader>
              <PanelTitle>Receipts</PanelTitle>
            </PanelHeader>
            <PanelContent className="grid gap-4 sm:grid-cols-2">
              {RECEIPTS.map((r) => (
                <TiltCard key={r.kicker} className="flex h-full flex-col gap-2.5 p-4">
                  <span className="font-mono text-xs tracking-[.08em] text-muted-foreground uppercase">{r.kicker}</span>
                  <span className="font-medium">{r.title}</span>
                  <p className="font-mono text-sm leading-relaxed text-muted-foreground">{r.body}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-1">
                    {r.tags.map((t) => (
                      <li key={t} className="flex">
                        <Tag>{t}</Tag>
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              ))}
            </PanelContent>
          </Panel>
          <SeparatorBand />

          {/* Stats */}
          <section className="screen-line-before screen-line-after border-x border-edge">
            <div className="grid grid-cols-2 gap-4 px-4 py-6 text-center sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="font-mono text-[28px] leading-tight font-semibold">
                    <CountUp to={s.value} suffix={"suffix" in s ? s.suffix : ""} />
                  </div>
                  <div className="mt-1.5 font-mono text-xs tracking-[.06em] text-muted-foreground uppercase">{s.label}</div>
                </div>
              ))}
            </div>
          </section>
          <SeparatorBand />

          {/* Results, shared with the research */}
          <Results />
          <SeparatorBand />

          <TeckStack items={ENGINEERING_STACK} />
          <SeparatorBand />

          {/* Currently */}
          <Panel id="currently">
            <PanelHeader>
              <PanelTitle>Currently</PanelTitle>
            </PanelHeader>
            <PanelContent>
              <ul className="space-y-3">
                {CURRENTLY.map((c) => {
                  const internal = c.href.startsWith("/");
                  const cls =
                    "block rounded border border-transparent px-2 py-1 transition-colors hover:border-edge hover:bg-accent/40";
                  const inner = (
                    <>
                      <span className="text-sm leading-tight font-medium">{c.title}</span>
                      <br />
                      <span className="font-mono text-xs tracking-wide text-muted-foreground uppercase">{c.meta}</span>
                    </>
                  );
                  return (
                    <li key={c.title}>
                      {internal ? (
                        <Link href={c.href} className={cls}>
                          {inner}
                        </Link>
                      ) : (
                        <a href={c.href} target="_blank" rel="noopener noreferrer" className={cls}>
                          {inner}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </PanelContent>
          </Panel>
          <SeparatorBand />

          {/* CTA */}
          <section className={cn("screen-line-before screen-line-after border-x border-edge", DOTS)}>
            <div className="flex flex-col items-center gap-4 px-4 py-12 text-center">
              <p className="max-w-[40ch] font-mono text-sm text-balance text-muted-foreground">
                If you&apos;re about to quote a benchmark number, I&apos;d look at the split first.
              </p>
              <div className="p-10">
                <EmailCta email={USER.email} />
              </div>
            </div>
          </section>
          <SeparatorBand />
        </div>
      </main>

      <SiteFooter other={{ title: "Research", href: "/research", note: "studies, results and writing" }} />
      <ScrollTop />
    </>
  );
}
