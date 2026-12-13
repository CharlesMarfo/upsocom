import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { buttonClassNames } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-6 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-white/10">
        <Compass className="size-7" />
      </span>
      <div className="flex flex-col gap-2">
        <h1 className="text-6xl font-bold tracking-tight text-brand-600">404</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-300">
          This page doesn&apos;t exist or has moved.
        </p>
      </div>
      <Link href="/" className={buttonClassNames()}>
        <ArrowLeft className="size-4" /> Back to Home
      </Link>
    </div>
  );
}
