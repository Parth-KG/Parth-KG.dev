import { GraduationCapIcon, MapPinIcon } from "lucide-react";

import { SimpleTooltip } from "@/components/ui/tooltip";
import { EmailItem } from "@/features/profile/components/overview/email-item";
import { IntroItem } from "@/features/profile/components/overview/intro-item";
import { PronounceMyName } from "@/features/profile/components/pronounce-my-name";
import { VerifiedIcon } from "@/features/profile/components/verified-icon";
import { AVAILABILITY, EDUCATION_LINE, USER } from "@/features/profile/data/user";
import { cn } from "@/lib/utils";

import { HOME_INTRO, HOME_TAGLINE } from "../data/content";

/**
 * The home hero: a short cover with a colour wash taken from the mural in
 * the photo, the photo itself overlapping the cover, then name, tagline and
 * the intro paragraph. One accent (the site blue) for the verified mark.
 */
export function HomeHero() {
  return (
    <section className="border-x border-edge">
      <div
        className={cn(
          "screen-line-before screen-line-after relative h-32 select-none before:-top-px after:-bottom-px sm:h-40",
          "bg-[radial-gradient(var(--pattern-foreground)_1px,transparent_0)] bg-size-[10px_10px] bg-center",
          "[--pattern-foreground:var(--color-zinc-950)]/5 dark:[--pattern-foreground:var(--color-white)]/5"
        )}
      >
        {/* Colour wash: the orange and the leaf green of the mural behind the photo. */}
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0",
            "bg-[radial-gradient(60%_120%_at_12%_100%,oklch(0.72_0.17_45/0.32),transparent_72%),radial-gradient(50%_120%_at_88%_0%,oklch(0.72_0.14_145/0.26),transparent_70%)]",
            "dark:bg-[radial-gradient(60%_120%_at_12%_100%,oklch(0.72_0.17_45/0.38),transparent_72%),radial-gradient(50%_120%_at_88%_0%,oklch(0.72_0.14_145/0.3),transparent_70%)]"
          )}
        />
      </div>

      <div className="flex flex-col gap-4 px-4 sm:flex-row sm:items-end sm:gap-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="relative z-10 -mt-16 size-36 shrink-0 rounded-2xl ring-4 ring-background select-none sm:-mt-20 sm:size-48"
          alt={`${USER.displayName}, in front of a painted mural`}
          src={USER.avatar}
          width={192}
          height={192}
          fetchPriority="high"
        />
        <div className="min-w-0 pb-1">
          <h1 className="flex flex-wrap items-center text-3xl font-semibold tracking-tight sm:text-4xl">
            {USER.displayName}
            &nbsp;
            <SimpleTooltip content="Verified">
              <VerifiedIcon className="size-[0.55em] translate-y-px text-info select-none" />
            </SimpleTooltip>
            &nbsp;
            <PronounceMyName
              className="translate-y-px"
              name={USER.displayName}
              namePronunciationUrl={USER.namePronunciationUrl}
            />
          </h1>
          <p className="mt-1 font-mono text-sm text-muted-foreground sm:text-base">{HOME_TAGLINE}</p>
        </div>
      </div>

      <p className="max-w-[66ch] px-4 pt-4 text-base leading-snug font-medium text-balance">{AVAILABILITY}</p>

      <p className="max-w-[66ch] px-4 pt-3 pb-4 font-mono text-sm leading-relaxed text-foreground/90">{HOME_INTRO}</p>

      <div className="flex flex-col gap-2 border-t border-edge px-4 py-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
        <IntroItem icon={GraduationCapIcon} content={EDUCATION_LINE} />
        <IntroItem icon={MapPinIcon} content={USER.address} />
        <EmailItem email={USER.email} />
      </div>
    </section>
  );
}
