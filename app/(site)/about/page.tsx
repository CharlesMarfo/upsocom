import type { Metadata } from "next";
import { Code2 } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { Stagger, StaggerItem, Reveal } from "@/components/ui/animations";
import { CTASection } from "@/components/home/cta-section";
import { getSettings } from "@/lib/settings";
import { getPageHero } from "@/lib/page-hero";
import { getPublicTeam } from "@/lib/team";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet upsocom — the team behind digital products in web, mobile, software, USSD, AI, and IT support.",
};

export default async function AboutPage() {
  const [settings, team, hero] = await Promise.all([
    getSettings(),
    getPublicTeam(),
    getPageHero("about"),
  ]);
  const story = settings.aboutStory;
  return (
    <>
      <PageHero
        breadcrumb="About Us"
        title={hero?.title ?? "Who we are"}
        description={
          hero?.description ??
          "upsocom is a technology partner building reliable, modern digital products for growing businesses — from the web to artificial intelligence."
        }
        image={hero?.image}
      />

      <Section className="bg-white dark:bg-brand-950">
        <Container>
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div className="flex flex-col gap-6">
                <SectionHeader
                  align="left"
                  eyebrow="Our story"
                  title="Built to make technology work for you"
                />
                <p className="leading-relaxed text-zinc-600 dark:text-zinc-300">{story}</p>
                <p className="leading-relaxed text-zinc-600 dark:text-zinc-300">
                  Today we serve teams across web, mobile, and software development, with a full
                  support practice behind every product we ship.
                </p>
              </div>
              {settings.aboutImage ? (
                <div className="relative overflow-hidden rounded-2xl border border-brand-100 shadow-xl shadow-brand-600/10 dark:border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={settings.aboutImage}
                    alt="About upsocom"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
                </div>
              ) : (
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-brand-100 bg-brand-950 max-lg:hidden lg:block dark:border-white/10">
                  <span className="absolute inset-0 bg-grid opacity-60" />
                  <span className="absolute -top-20 -right-20 size-64 rounded-full bg-brand-600/30 blur-3xl" />
                  <span className="absolute bottom-10 left-10 right-10 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-600 text-white">
                      <Code2 className="size-6" />
                    </span>
                    <p className="text-sm text-brand-100">
                      upsocom — web, mobile, software, USSD, and AI, delivered as one dependable
                      partner.
                    </p>
                  </span>
                </div>
              )}
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section className="bg-surface dark:bg-brand-900/40">
        <Container>
          <SectionHeader
            eyebrow="Meet the team"
            title="The people behind the products"
            description="A growing team of engineers, designers, and problem solvers. Content managed from the admin dashboard."
          />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <StaggerItem key={`${member.name}-${index}`}>
                <div className="group flex h-full flex-col items-center gap-4 rounded-2xl border border-brand-100 bg-white p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/10 dark:bg-brand-900 dark:border-white/10">
                  {member.image ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={member.image}
                      alt={member.name}
                      className="size-16 rounded-full object-cover shadow-lg shadow-brand-600/20"
                    />
                  ) : (
                    <span className="grid size-16 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-lg font-bold text-white">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  )}
                  <div>
                    <h3 className="font-semibold text-brand-950 dark:text-white">{member.name}</h3>
                    <p className="mt-1 text-sm font-medium text-brand-600">{member.role}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {member.bio}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <CTASection />
    </>
  );
}
