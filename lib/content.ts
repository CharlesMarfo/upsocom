// Canonical, publicly reachable origin. Defaults to the current Vercel URL so
// QR codes, sitemap, robots, and metadata all work before the .com domain is
// connected. Set NEXT_PUBLIC_SITE_URL in the hosting env when you switch.
// NEXT_PUBLIC_* is inlined at build time, so this is safe to import from client
// components (e.g. the navbar).
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://upsocom.vercel.app").replace(
  /\/+$/,
  ""
);

export const siteConfig = {
  name: "UPSOCOM",
  tagline: "Digital solutions built for your business",
  description:
    "upsocom delivers web, mobile, and software development, USSD services, AI integration, and dependable IT support for growing businesses.",
  url: siteUrl,
  contact: {
    email: "hello@upsocom.com",
    phone: "+233 XX XXX XXXX",
    location: "Ghana",
  },
  socials: {
    twitter: "https://twitter.com/upsocom",
    linkedin: "https://linkedin.com/company/upsocom",
    instagram: "https://instagram.com/upsocom",
  },
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const services = [
  {
    title: "Web Development",
    description:
      "Fast, responsive and SEO-friendly websites and web applications built with modern frameworks.",
  },
  {
    title: "Mobile Development",
    description: "Native and cross-platform iOS & Android apps designed around your users.",
  },
  {
    title: "Software Development",
    description: "Custom software solutions that automate operations and scale with your business.",
  },
  {
    title: "USSD Services",
    description: "Reliable USSD short-code and bulk-messaging integrations for telecom and beyond.",
  },
  {
    title: "AI Integration",
    description:
      "Embed AI and machine learning into your products — from chatbots to intelligent automation.",
  },
  {
    title: "IT Support",
    description: "Proactive maintenance, monitoring, and support that keeps your systems running.",
  },
];

export const companyValues = [
  {
    title: "Reliability",
    description: "We deliver on time and stand behind our work.",
  },
  {
    title: "Innovation",
    description: "We adopt the right tools for each challenge.",
  },
  {
    title: "Transparency",
    description: "Clear communication and honest estimates, always.",
  },
];

export const teamMembers = [
  {
    name: "Charles Marfo",
    role: "Founder & CEO",
    bio: "Leads vision, engineering, and client relationships.",
    image: null,
  },
  {
    name: "Team Member",
    role: "Role",
    bio: "Short bio placeholder — replaced from the admin dashboard.",
    image: null,
  },
  {
    name: "Team Member",
    role: "Role",
    bio: "Short bio placeholder. This content is driven by your data layer.",
    image: null,
  },
  {
    name: "Team Member",
    role: "Role",
    bio: "Short bio placeholder. Manage this in the admin panel.",
    image: null,
  },
] as const;

export type ProjectCategory = "own" | "client";

export const staticProjects = [
  {
    title: "Company Website & CMS",
    description:
      "This website — a fast, content-managed marketing site with a private admin dashboard for the upsocom team.",
    category: "own" as const,
    tags: ["Next.js", "Tailwind CSS", "SQLite", "Drizzle"],
    link: "https://upsocom.com",
    featured: true,
  },
  {
    title: "Retail Inventory & POS",
    description:
      "A point-of-sale and inventory system that keeps stock levels and sales in sync across a retail business.",
    category: "client" as const,
    tags: ["React", "Node.js", "PostgreSQL"],
    featured: true,
  },
  {
    title: "USSD Bulk-Message Platform",
    description:
      "A short-code USSD and bulk-messaging platform that lets a client run campaigns without a phone bank.",
    category: "client" as const,
    tags: ["USSD", "Mobile", "Telecom"],
    featured: false,
  },
  {
    title: "AI Customer Assistant",
    description:
      "An AI-powered assistant that triages support tickets and answers FAQs around the clock.",
    category: "own" as const,
    tags: ["AI", "LLM", "Automation"],
    featured: false,
  },
] as const;
