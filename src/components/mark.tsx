import { cn } from "@/lib/utils";

/**
 * The mark: three descending bars. The tallest, the reported number, is
 * hollow; the two honest ones are solid.
 */
export function Mark({
  className,
  id,
  title = "Mark: three bars, the tallest left hollow",
}: {
  className?: string;
  id?: string;
  title?: string;
}) {
  return (
    <svg
      id={id}
      viewBox="0 0 24 24"
      role="img"
      aria-label={title}
      className={cn("h-6 w-auto", className)}
    >
      <rect x="3" y="4" width="5" height="16" rx="1" fill="none" stroke="currentColor" strokeWidth="1.75" />
      <rect x="10" y="8" width="5" height="12" rx="1" fill="currentColor" />
      <rect x="17" y="13" width="5" height="7" rx="1" fill="currentColor" />
    </svg>
  );
}
