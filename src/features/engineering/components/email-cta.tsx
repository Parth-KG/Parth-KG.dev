"use client";

import { ClickSpark } from "@/components/fx/click-spark";
import { Magnetic } from "@/components/fx/magnetic";
import { Button } from "@/components/ui/button";
import { useIsClient } from "@/hooks/use-is-client";
import { decodeEmail } from "@/utils/string";

/** The one magnet on the site: the email button drifts toward the pointer from 60px away. */
export function EmailCta({ email }: { email: string }) {
  const isClient = useIsClient();
  const address = isClient ? decodeEmail(email) : "";

  return (
    <Magnetic reach={60} pull={6}>
      <ClickSpark color="var(--muted-foreground)" count={10} size={12} radius={28} duration={500}>
        <Button asChild size="lg" className="from-[oklch(0.72_0.16_245)] to-info text-zinc-950 text-shadow-none hover:text-zinc-950 hover:to-[oklch(0.62_0.17_245)] dark:from-[oklch(0.72_0.16_245)] dark:to-info dark:hover:to-[oklch(0.62_0.17_245)]">
          <a href={isClient ? `mailto:${address}` : "#"}>{isClient ? address : "Email me"}</a>
        </Button>
      </ClickSpark>
    </Magnetic>
  );
}
