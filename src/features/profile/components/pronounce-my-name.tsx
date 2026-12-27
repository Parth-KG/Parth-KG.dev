"use client";

import { Volume2Icon } from "lucide-react";
import { useState } from "react";

import { SimpleTooltip } from "@/components/ui/tooltip";
import soundManager from "@/lib/sound-manager";
import { cn } from "@/lib/utils";

export function PronounceMyName({
  className,
  name,
  namePronunciationUrl,
}: {
  className?: string;
  name: string;
  /** A recording. When empty, the browser's speech voice is used instead. */
  namePronunciationUrl?: string;
}) {
  const [speaking, setSpeaking] = useState(false);

  const play = () => {
    if (namePronunciationUrl) {
      soundManager.playAudio(namePronunciationUrl);
      return;
    }
    const ok = soundManager.speak(name, () => setSpeaking(false));
    if (ok) setSpeaking(true);
  };

  return (
    <SimpleTooltip content="Hear my name">
      <button
        type="button"
        className={cn(
          "relative text-muted-foreground transition-all select-none hover:text-foreground active:scale-[0.9]",
          "after:absolute after:-inset-1",
          speaking && "text-info-text",
          className
        )}
        onClick={play}
      >
        <Volume2Icon className="size-[0.6em]" />
        <span className="sr-only">Hear my name</span>
      </button>
    </SimpleTooltip>
  );
}
