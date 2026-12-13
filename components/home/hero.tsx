"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { buttonClassNames } from "@/components/ui/button";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

const stats = [
  { value: "6+", label: "Core services" },
  { value: "24/7", label: "Support" },
  { value: "100%", label: "Client-focused" },
];

export function Hero({
  badge: _unusedBadge,
  title,
  subtitle,
}: {
  badge: string;
  title: string;
  subtitle: string;
}) {
  void _unusedBadge;
  const videoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const tryPlay = () => {
      video.muted = true;
      video.defaultMuted = true;
      video.setAttribute("muted", "");
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Retry on first user interaction if browser blocks autoplay.
        });
      }
    };

    tryPlay();
    video.addEventListener("loadedmetadata", tryPlay);
    video.addEventListener("loadeddata", tryPlay);
    video.addEventListener("canplay", tryPlay);
    video.addEventListener("suspend", tryPlay);
    document.addEventListener("visibilitychange", tryPlay);

    const unlock = () => {
      tryPlay();
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
    };
    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock);
    window.addEventListener("touchstart", unlock, { passive: true });

    return () => {
      video.removeEventListener("loadedmetadata", tryPlay);
      video.removeEventListener("loadeddata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
      video.removeEventListener("suspend", tryPlay);
      document.removeEventListener("visibilitychange", tryPlay);
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
    };
  }, []);

  return (
    <section className="bg-brand-gradient relative overflow-hidden text-white">
      {/* Autoplay background video, blended under a brand gradient */}
      <div className="absolute inset-0" aria-hidden="true">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/hero-poster.jpg"
          src="/hero-video.mp4"
          className="size-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-950/70 via-brand-950/40 to-brand-950/80" />
      </div>
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      {/* Circular gradient glows — soft radial falloff, no blur blobs */}
      <div
        className="absolute -top-40 right-0 size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(74,151,245,0.35)_0%,rgba(255,255,255,0)_70%)]"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 -left-40 size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(3,86,197,0.45)_0%,rgba(255,255,255,0)_70%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 pt-24 pb-20 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex max-w-3xl flex-col items-start gap-6"
        >
          <motion.h1
            variants={item}
            className="text-4xl font-bold leading-[1.1] tracking-tight text-balance sm:text-6xl"
          >
            {title.split("|").map((part, i) =>
              i % 2 === 0 ? (
                <React.Fragment key={i}>{part}</React.Fragment>
              ) : (
                <span key={i} className="text-gradient">
                  {part}
                </span>
              )
            )}
          </motion.h1>

          <motion.p variants={item} className="max-w-xl text-lg leading-relaxed text-white/80">
            {subtitle}
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-4 pt-2">
            <Link href="/services" className={buttonClassNames({ size: "lg" })}>
              Explore Services <ArrowRight className="size-5" />
            </Link>
            <Link
              href="/contact"
              className={buttonClassNames({
                variant: "outline",
                size: "lg",
                className: "border-white/30 text-white hover:bg-white/10",
              })}
            >
              Get a Quote
            </Link>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-12 grid w-full max-w-xl grid-cols-3 divide-x divide-white/15 border-t border-white/15 pt-8"
          >
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1 px-4 first:pl-0">
                <dt className="order-2 text-xs tracking-wider text-white/60 uppercase">
                  {s.label}
                </dt>
                <dd className="order-1 text-2xl font-bold sm:text-3xl">{s.value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </div>
    </section>
  );
}
