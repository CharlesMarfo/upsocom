import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/animations";
import { ContactForm } from "@/components/contact/contact-form";
import { getSettings } from "@/lib/settings";
import { getPageHero } from "@/lib/page-hero";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with upsocom about your next project — web, mobile, software, USSD, AI, or support.",
};

export default async function ContactPage() {
  const [settings, hero] = await Promise.all([getSettings(), getPageHero("contact")]);

  const contactDetails = [
    {
      icon: Mail,
      label: "Email",
      value: settings.email,
      href: `mailto:${settings.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: settings.phone,
      href: `tel:${settings.phone.replace(/\s/g, "")}`,
    },
    { icon: MapPin, label: "Location", value: settings.location },
    { icon: Clock, label: "Response time", value: "Within 24 hours" },
  ];

  return (
    <>
      <PageHero
        breadcrumb="Contact"
        title={hero?.title ?? "Let's start a conversation"}
        description={
          hero?.description ??
          "Tell us what you're building — we'll get back to you with next steps."
        }
        image={hero?.image}
      />

      <Section className="bg-white dark:bg-brand-950">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <div className="flex flex-col gap-6">
                <h2 className="text-2xl font-bold tracking-tight">Contact information</h2>
                <p className="text-zinc-600 dark:text-zinc-300">
                  Prefer email or a quick call? Reach us directly, or use the form and we&apos;ll
                  route it to the right person.
                </p>

                <ul className="flex flex-col gap-4">
                  {contactDetails.map((item) => {
                    const Inner = (
                      <>
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-600/10 text-brand-600 dark:text-brand-300">
                          <item.icon className="size-5" />
                        </span>
                        <span className="flex flex-col">
                          <span className="text-xs tracking-wider text-zinc-500 uppercase">
                            {item.label}
                          </span>
                          <span className="font-medium text-brand-950 dark:text-white">
                            {item.value}
                          </span>
                        </span>
                      </>
                    );
                    return (
                      <li key={item.label}>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-brand-50 dark:hover:bg-white/5"
                          >
                            {Inner}
                          </a>
                        ) : (
                          <span className="flex items-center gap-4 rounded-2xl p-3">{Inner}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>

                <div className="flex items-center gap-3 rounded-2xl border border-brand-100 bg-brand-50/60 p-5 dark:border-white/10 dark:bg-white/5">
                  <MessageCircle className="size-6 shrink-0 text-brand-600" />
                  <p className="text-sm text-zinc-600 dark:text-zinc-300">
                    We reply within one business day. For urgent support, email us directly.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-brand-100 bg-surface p-6 sm:p-10 dark:bg-brand-900/40 dark:border-white/10">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
