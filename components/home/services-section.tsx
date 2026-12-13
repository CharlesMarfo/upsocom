import {
  Layout,
  Smartphone,
  Code2,
  PhoneCall,
  BrainCircuit,
  Headset,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import { type Service } from "@/lib/services";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { Stagger, StaggerItem } from "@/components/ui/animations";

const icons = [Layout, Smartphone, Code2, PhoneCall, BrainCircuit, Headset];

export function ServicesSection({
  title,
  intro,
  services: serviceList,
}: {
  title: string;
  intro: string;
  services: Service[];
}) {
  return (
    <Section id="services" className="bg-white dark:bg-brand-950">
      <Container>
        <SectionHeader eyebrow="What we do" title={title} description={intro} />

        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {serviceList.map((service, i) => {
            const Icon = icons[i % icons.length];
            return (
              <StaggerItem key={service.id}>
                <Link
                  href="/services"
                  className={[
                    "group relative flex h-full min-h-64 flex-col justify-end gap-4 overflow-hidden rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/10",
                    service.image
                      ? "border border-brand-800"
                      : "border border-brand-100 bg-brand-50/50 hover:border-brand-300 hover:bg-brand-50",
                  ].join(" ")}
                >
                  {service.image ? (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={service.image}
                        alt=""
                        aria-hidden
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/60 to-brand-950/20" />
                    </>
                  ) : null}

                  <span
                    className={[
                      "relative grid size-12 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110",
                      service.image
                        ? "border border-white/20 bg-white/10 text-white backdrop-blur"
                        : "bg-brand-600 text-white shadow-lg shadow-brand-600/25",
                    ].join(" ")}
                  >
                    <Icon className="size-6" />
                  </span>

                  <div className="relative">
                    <h3
                      className={[
                        "flex items-center gap-2 text-lg font-semibold",
                        service.image ? "text-white" : "text-brand-950 dark:text-white",
                      ].join(" ")}
                    >
                      {service.title}
                      <ArrowUpRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                    </h3>
                    <p
                      className={[
                        "mt-2 text-sm leading-relaxed",
                        service.image ? "text-brand-100/90" : "text-zinc-600 dark:text-zinc-300",
                      ].join(" ")}
                    >
                      {service.description}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}
