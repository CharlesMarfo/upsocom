import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Infinite horizontal marquee, powered by CSS only.
 * Renders two identical tracks translating -100% for a seamless loop.
 * Edge-fade mask, pause on hover, and reduced-motion safe.
 */
export function Marquee({
  children,
  className,
  speed = 48,
  reverse = false,
  pauseOnHover = true,
}: {
  children: React.ReactNode;
  className?: string;
  /** Seconds for one full loop of the track. */
  speed?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
}) {
  return (
    <div
      role="marquee"
      className={cn(
        "group relative flex w-full overflow-hidden",
        "[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
        className
      )}
    >
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1}
          className={cn(
            "flex w-max shrink-0 animate-marquee items-center gap-6 pr-6",
            "motion-reduce:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]",
            pauseOnHover && "group-hover:[animation-play-state:paused]"
          )}
          style={{ "--marquee-duration": `${speed}s` } as React.CSSProperties}
        >
          {children}
        </ul>
      ))}
    </div>
  );
}
