import { ShieldCheck, Lightbulb, Eye, Lock, Zap, Cpu, LifeBuoy } from "lucide-react";
import { companyValues } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/animations";

const valuesIcons = [ShieldCheck, Lightbulb, Eye];
const highlightIcons = [Cpu, Lock, Zap, LifeBuoy];

const highlights = [
  {
    stat: "Modern stack",
    text: "Next.js, React, Tailwind CSS, and clean TypeScript by default.",
  },
  {
    stat: "Secure by design",
    text: "Auth, environments, and permissions handled properly from day one.",
  },
  {
    stat: "Fast by default",
    text: "Server-rendered, cached, and optimized for real-world connections.",
  },
  {
    stat: "Support included",
    text: "Ongoing maintenance, monitoring, and IT support baked in.",
  },
];

export function ValuesSection() {
  return (
    <Section className="bg-brand-950 text-white">
      <Container>
        <SectionHeader
          eyebrow="Why choose us"
          title="A partner, not just a vendor"
          description="We keep the process simple, honest, and transparent — so your team can focus on outcomes."
        />

        <Reveal className="grid gap-6 sm:grid-cols-3">
          {companyValues.map((value, i) => {
            const Icon = valuesIcons[i % valuesIcons.length];
            return (
              <div
                key={value.title}
                className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-brand-600 text-white">
                  <Icon className="size-5" />
                </span>
                <h3 className="text-lg font-semibold">{value.title}</h3>
                <p className="text-sm leading-relaxed text-white/70">{value.description}</p>
              </div>
            );
          })}
        </Reveal>

        <div className="mt-16 grid gap-6 rounded-2xl border border-white/10 bg-white/5 p-8 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, i) => {
            const Icon = highlightIcons[i];
            return (
              <div key={item.stat} className="flex flex-col gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-white/10 text-brand-200">
                  <Icon className="size-4" />
                </span>
                <p className="text-sm font-semibold">{item.stat}</p>
                <p className="text-xs leading-relaxed text-white/60">{item.text}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
