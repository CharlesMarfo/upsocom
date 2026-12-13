import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { CTASection } from "@/components/home/cta-section";
import { ProjectsGrid } from "@/components/projects/projects-grid";
import { getPublicProjects } from "@/lib/projects";
import { getPageHero } from "@/lib/page-hero";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A look at what upsocom builds — our own products and the work we deliver for clients across web, mobile, software, USSD, and AI.",
};

export default async function ProjectsPage() {
  const [items, hero] = await Promise.all([getPublicProjects(), getPageHero("projects")]);

  return (
    <>
      <PageHero
        breadcrumb="Projects"
        title={hero?.title ?? "Work that moves businesses forward"}
        description={
          hero?.description ??
          "A selection of what we build — our own products and the projects we deliver for clients."
        }
        image={hero?.image}
      />

      <Section className="bg-white dark:bg-brand-950">
        <Container>
          <ProjectsGrid projects={items} />
        </Container>
      </Section>

      <CTASection />
    </>
  );
}
