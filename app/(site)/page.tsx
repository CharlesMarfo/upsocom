import { Hero } from "@/components/home/hero";
import { ServicesSection } from "@/components/home/services-section";
import { TechStackMarquee } from "@/components/home/tech-stack-marquee";
import { ValuesSection } from "@/components/home/values-section";
import { CTASection } from "@/components/home/cta-section";
import { getSettings } from "@/lib/settings";
import { getPublicServices } from "@/lib/services";

export default async function Home() {
  const [settings, services] = await Promise.all([getSettings(), getPublicServices()]);

  return (
    <>
      <Hero
        badge={settings.heroBadge}
        title={settings.heroTitle}
        subtitle={settings.heroSubtitle}
      />
      <ServicesSection
        title={settings.servicesTitle}
        intro={settings.servicesIntro}
        services={services}
      />
      <TechStackMarquee />
      <ValuesSection />
      <CTASection />
    </>
  );
}
