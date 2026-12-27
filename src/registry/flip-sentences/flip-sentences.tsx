"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export function FlipSentences({
  className,
  sentences,
}: {
  className?: string;
  sentences: string[];
}) {
  const [currentSentence, setCurrentSentence] = useState(0);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startAnimation = () => {
    intervalRef.current = setInterval(() => {
      setCurrentSentence((prev) => (prev + 1) % sentences.length);
    }, 2500);
  };

  useEffect(() => {
    startAnimation();

    const abortController = new AbortController();
    const { signal } = abortController;

    document.addEventListener(
      "visibilitychange",
      () => {
        if (document.visibilityState !== "visible" && intervalRef.current) {
          clearInterval(intervalRef.current); // Clear the interval when the tab is not visible
          intervalRef.current = null;
        } else if (document.visibilityState === "visible") {
          setCurrentSentence((prev) => (prev + 1) % sentences.length); // Show the next sentence immediately
          startAnimation(); // Restart the interval when the tab becomes visible
        }
      },
      { signal }
    );

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      abortController.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sentences]);

  const sentenceClassName = cn(
    "col-start-1 row-start-1 font-mono text-sm text-balance text-muted-foreground select-none",
    className
  );

  return (
    <div className="grid">
      {/* Every sentence, invisible, in the one grid cell: the cell is always as tall as the tallest, so nothing around it moves when a sentence wraps. */}
      {sentences.map((sentence) => (
        <p key={sentence} aria-hidden className={cn(sentenceClassName, "invisible")}>
          {sentence}
        </p>
      ))}
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={`current-sentence-${currentSentence}`}
          className={sentenceClassName}
          initial={{
            y: 8,
            opacity: 0,
          }}
          animate={{
            y: 0,
            opacity: 1,
          }}
          exit={{
            y: -8,
            opacity: 0,
          }}
          transition={{
            duration: 0.3,
            ease: "linear",
          }}
        >
          {sentences[currentSentence]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
