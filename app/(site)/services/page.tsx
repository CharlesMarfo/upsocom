import type { Metadata } from "next";
import {
  Layout,
  Smartphone,
  Code2,
  PhoneCall,
  BrainCircuit,
  Headset,
  Search,
  PenTool,
  Hammer,
  Rocket,
  LifeBuoy,
  ArrowRight,
} from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { Stagger, StaggerItem, Reveal } from "@/components/ui/animations";
import { CTASection } from "@/components/home/cta-section";
import { getPublicServices } from "@/lib/services";
import { getPageHero } from "@/lib/page-hero";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, mobile development, software development, USSD services, AI integration, and IT support from upsocom.",
};

const serviceIcons = [Layout, Smartphone, Code2, PhoneCall, BrainCircuit, Headset];

const processSteps = [
  {
    icon: Search,
    step: "01",
    title: "Discover",
    text: "We dig into your goals, users, and constraints to frame the right solution.",
  },
  {
    icon: PenTool,
    step: "02",
    title: "Design",
    text: "Wireframes and prototypes give you something tangible before we build.",
  },
  {
    icon: Hammer,
    step: "03",
    title: "Build",
    text: "Clean, tested code shipped in short iterations so you can course-correct.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Launch & support",
    text: "We deploy, monitor, and stay on call with ongoing IT support.",
  },
];

export default async function ServicesPage() {
  const [serviceList, hero] = await Promise.all([getPublicServices(), getPageHero("services")]);

  return (
    <>
      <PageHero
        breadcrumb="Services"
        title={hero?.title ?? "Our Services"}
        description={
          hero?.description ?? "We build digital products that help your business scale."
        }
        image={hero?.image}
      />

      <Section className="bg-white dark:bg-brand-950">
        <Container>
          <Stagger className="flex flex-col gap-8">
            {serviceList.map((service, i) => {
              const Icon = serviceIcons[i % serviceIcons.length];
              return (
                <StaggerItem key={service.id}>
                  <div
                    className={[
                      "group flex flex-col gap-6 overflow-hidden rounded-2xl border transition-all duration-300 hover:shadow-xl hover:shadow-brand-600/10 md:flex-row md:items-stretch",
                      service.image
                        ? "border-brand-800"
                        : "border-brand-100 bg-brand-50/40 hover:border-brand-300 hover:bg-brand-50 dark:bg-brand-900/30 dark:border-white/10",
                    ].join(" ")}
                  >
                    {service.image ? (
                      <div className="relative h-56 overflow-hidden md:h-auto md:w-2/5 md:shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={service.image}
                          alt={service.title}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-brand-950/70 to-transparent md:bg-gradient-to-r" />
                      </div>
                    ) : null}
                    <div className="flex flex-col gap-4 p-8 md:p-10">
                      <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/25 transition-transform duration-300 group-hover:scale-110">
                        <Icon className="size-7" />
                      </span>
                      <div className="flex flex-col gap-3">
                        <h2 className="text-xl font-semibold text-brand-950 dark:text-white">
                          {service.title}
                        </h2>
                        <p className="max-w-2xl leading-relaxed text-zinc-600 dark:text-zinc-300">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </Section>

      <Section className="bg-surface dark:bg-brand-900/40">
        <Container>
          <SectionHeader
            eyebrow="How we work"
            title="A clear process, from idea to launch"
            description="No surprises. You always know what's happening, what's next, and what it costs."
          />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <StaggerItem key={step.step}>
                <div className="flex h-full flex-col gap-4 rounded-2xl border border-brand-100 bg-white p-7 dark:bg-brand-900 dark:border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-xl bg-brand-600/10 text-brand-600 dark:text-brand-300">
                      <step.icon className="size-5" />
                    </span>
                    <span className="text-sm font-bold text-brand-200 dark:text-brand-800">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="flex items-center gap-2 font-semibold text-brand-950 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {step.text}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-14">
            <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-brand-100 bg-white p-8 sm:flex-row dark:bg-brand-900 dark:border-white/10">
              <div className="flex items-center gap-4">
                <LifeBuoy className="size-8 text-brand-600" />
                <p className="max-w-xl text-sm text-zinc-600 dark:text-zinc-300">
                  Not sure which service fits? Talk to us and we&apos;ll recommend the right path
                  for your budget and roadmap.
                </p>
              </div>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
              >
                Talk to us <ArrowRight className="size-4" />
              </a>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CTASection />
    </>
  );
}
