import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/animations";
import { buttonClassNames } from "@/components/ui/button";

export function CTASection() {
  return (
    <Section className="px-6">
      <Reveal>
        <div className="bg-brand-gradient relative mx-auto max-w-6xl overflow-hidden rounded-3xl px-8 py-16 text-center text-white sm:px-16">
          <div className="bg-grid absolute inset-0" aria-hidden="true" />
          <div className="relative flex flex-col items-center gap-6">
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Let&apos;s build what your business needs next
            </h2>
            <p className="max-w-xl text-white/80">
              Tell us about your project and we&apos;ll come back with a plan, timeline, and honest
              estimate.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className={buttonClassNames({ size: "lg" })}>
                <Mail className="size-5" /> Request a Quote
              </Link>
              <Link
                href="/services"
                className={buttonClassNames({
                  variant: "outline",
                  size: "lg",
                  className: "border-white/30 text-white hover:bg-white/10",
                })}
              >
                See Services <ArrowRight className="size-5" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
