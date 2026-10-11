import { ArrowRightIcon, FlaskConicalIcon, WrenchIcon } from "lucide-react";
import Link from "next/link";

import { Tag } from "@/components/ui/tag";
import { cn } from "@/lib/utils";

import { DOORS, type Door } from "../data/content";

const ICONS: Record<Door["href"], React.ComponentType<{ className?: string }>> = {
  "/research": FlaskConicalIcon,
  "/engineering": WrenchIcon,
};

/**
 * The two ways in. Each card is one link; hover and focus draw a blue rule
 * along the top and slide the arrow. No motion library needed.
 */
export function Doors() {
  return (
    <section className="border-x border-edge">
      <ul className="grid gap-px bg-edge sm:grid-cols-2">
        {DOORS.map((d) => {
          const Icon = ICONS[d.href];
          return (
            <li key={d.href} className="bg-background">
              <Link
                href={d.href}
                className={cn(
                  "group/door relative flex h-full flex-col gap-3 p-5 outline-offset-[-4px] transition-colors",
                  "hover:bg-info/[0.04] focus-visible:bg-info/[0.04] dark:hover:bg-info/[0.07] dark:focus-visible:bg-info/[0.07]"
                )}
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-info transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover/door:scale-x-100 group-focus-visible/door:scale-x-100 motion-reduce:transition-none"
                />

                <div className="flex items-center justify-between">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground dark:inset-shadow-[1px_1px_1px,0px_0px_2px] dark:inset-shadow-white/15">
                    <Icon className="size-4" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{d.audience}</span>
                </div>

                <h2 className="flex items-center gap-2 text-xl font-semibold">
                  {d.title}
                  <ArrowRightIcon
                    className="size-4 text-muted-foreground transition-transform duration-300 group-hover/door:translate-x-1 group-focus-visible/door:translate-x-1 motion-reduce:transition-none"
                    aria-hidden
                  />
                </h2>

                <p className="font-mono text-sm leading-relaxed text-muted-foreground">{d.body}</p>

                <ul className="mt-auto flex flex-wrap gap-1.5 pt-1">
                  {d.proof.map((t) => (
                    <li key={t} className="flex">
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
