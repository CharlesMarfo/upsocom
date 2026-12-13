import {
  FaReact,
  FaNodeJs,
  FaPhp,
  FaLaravel,
  FaDocker,
  FaAws,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiElectron,
  SiDjango,
  SiSpringboot,
  SiExpress,
  SiNestjs,
  SiReact,
  SiSwift,
  SiKotlin,
  SiFlutter,
  SiMysql,
  SiPostgresql,
  SiMongodb,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { Marquee } from "@/components/ui/marquee";

const techStack: { name: string; icon: IconType }[] = [
  { name: "React.js", icon: FaReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Electron.js", icon: SiElectron },
  { name: "PHP", icon: FaPhp },
  { name: "Laravel", icon: FaLaravel },
  { name: "Django", icon: SiDjango },
  { name: "Spring Boot", icon: SiSpringboot },
  { name: "Node.js", icon: FaNodeJs },
  { name: "Express.js", icon: SiExpress },
  { name: "NestJS", icon: SiNestjs },
  { name: "React Native", icon: SiReact },
  { name: "Swift", icon: SiSwift },
  { name: "Kotlin", icon: SiKotlin },
  { name: "Flutter", icon: SiFlutter },
  { name: "MySQL", icon: SiMysql },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Docker", icon: FaDocker },
  { name: "AWS", icon: FaAws },
  { name: "Git", icon: FaGitAlt },
  { name: "GitHub", icon: FaGithub },
];

export function TechStackMarquee() {
  return (
    <Section className="overflow-hidden py-16 lg:py-20">
      <Container>
        <SectionHeader
          eyebrow="Tech stack"
          title="Tools we build with"
          description="A stack we know well enough to ship fast and support long-term."
        />
      </Container>

      <div className="mt-4">
        <Marquee speed={40}>
          {techStack.map(({ name, icon: Icon }) => (
            <li
              key={name}
              className="group/chip flex shrink-0 items-center gap-2.5 rounded-full border border-brand-100 bg-white px-6 py-3.5 text-sm font-semibold text-brand-950 shadow-sm transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white dark:border-white/10 dark:bg-white/5 dark:text-white"
            >
              <Icon
                className="text-lg text-brand-600 transition-colors group-hover/chip:text-white dark:text-brand-300"
                aria-hidden="true"
              />
              <span className="whitespace-nowrap">{name}</span>
            </li>
          ))}
        </Marquee>
      </div>
    </Section>
  );
}
