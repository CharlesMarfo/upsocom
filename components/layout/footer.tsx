import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { Mail, MapPin, Phone } from "lucide-react";
import { navLinks } from "@/lib/content";
import { getFooter } from "@/lib/footer";
import { Container } from "@/components/ui/container";
import Image from "next/image";

/** Rendered at request time so the year never freezes in the static shell. */
async function CopyrightYear() {
  await connection();
  return <>{new Date().getFullYear()}</>;
}

function socialInitials(label: string): string {
  const base = label.includes("/") ? label.split("/")[1] : label;
  const initials = base
    .trim()
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(0, 2);
  return initials || label.slice(0, 2).toUpperCase();
}

export async function Footer() {
  const footer = await getFooter();

  return (
    <footer className="border-t border-brand-100 bg-brand-950 text-zinc-300">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="flex flex-col gap-4 md:col-span-2">
            <span className="grid size-10 place-items-center rounded-lg bg-brand-600 text-sm font-bold text-white">
              <Image
                src="/upsocom.png"
                alt="upsocom logo"
                width={1478}
                height={1257}
                priority
                className="w-32 select-none drop-shadow-2xl"
              />
            </span>
            <p className="max-w-xs text-sm leading-relaxed text-zinc-400">
              {footer.name}. {footer.about}
            </p>
            <div className="flex gap-3">
              {footer.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="grid size-9 place-items-center rounded-full border border-white/10 text-xs font-semibold transition-colors hover:bg-brand-600 hover:border-brand-600"
                >
                  {socialInitials(social.label)}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-white">Company</h3>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-zinc-400 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-white">Contact</h3>
            <a
              href={`mailto:${footer.contact.email}`}
              className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
            >
              <Mail className="size-4" /> {footer.contact.email}
            </a>
            <span className="inline-flex items-center gap-2 text-sm text-zinc-400">
              <Phone className="size-4" /> {footer.contact.phone}
            </span>
            <span className="inline-flex items-center gap-2 text-sm text-zinc-400">
              <MapPin className="size-4" /> {footer.contact.location}
            </span>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-zinc-500">
            ©{" "}
            <Suspense fallback={null}>
              <CopyrightYear />
            </Suspense>{" "}
            {footer.name}. All rights reserved.
          </p>
          <p className="max-w-md text-xs text-zinc-600">
            Web · Mobile · Software · USSD · AI Integration · IT Support
          </p>
        </div>
      </Container>
    </footer>
  );
}
