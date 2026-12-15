import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** On desktop (1024px and up) every section fills at least one screen (minus the sticky header), so each nav
 *  click lands on a "page" of its own. On phones and tablets sections are only as tall as their content, so there is no blank gap. The heading sits near the top with a small margin; taller content grows the section. */
export function Section({
  id,
  labelledBy,
  className,
  children,
}: {
  id: string;
  labelledBy: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "flex items-start pb-12 pt-10 sm:pb-16 sm:pt-14 lg:min-h-[calc(100svh-4rem)]",
        className,
      )}
    >
      <div className="w-full">{children}</div>
    </section>
  );
}