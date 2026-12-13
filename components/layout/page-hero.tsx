import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function PageHero({
  title,
  description,
  breadcrumb,
  image,
  className,
}: {
  title: string;
  description?: string;
  breadcrumb?: string;
  /** Optional background image — overrides the default brand gradient. */
  image?: string | null;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden pt-32 pb-20 text-white",
        image ? "bg-brand-950" : "bg-brand-gradient",
        className
      )}
    >
      {image ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/70 to-brand-950/30" />
        </>
      ) : (
        <div className="bg-grid absolute inset-0" aria-hidden="true" />
      )}
      <div className="relative mx-auto w-full max-w-6xl px-6 lg:px-8">
        {breadcrumb ? (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-sm text-white/70">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-4" />
              </li>
              <li className="font-medium text-white">{breadcrumb}</li>
            </ol>
          </nav>
        ) : null}
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{description}</p>
        ) : null}
      </div>
    </section>
  );
}
