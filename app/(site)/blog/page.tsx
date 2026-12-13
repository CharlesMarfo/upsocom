import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, Newspaper } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/animations";
import { CTASection } from "@/components/home/cta-section";
import { getPublishedPosts } from "@/lib/blog";
import { getPageHero } from "@/lib/page-hero";
import { formatDate, readingTime } from "@/lib/format";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes, guides, and updates from upsocom on web, mobile, software, USSD, AI, and IT support.",
};

export default async function BlogIndexPage() {
  const [posts, hero] = await Promise.all([getPublishedPosts(), getPageHero("blog")]);

  return (
    <>
      <PageHero
        breadcrumb="Blog"
        title={hero?.title ?? "Ideas, notes & updates"}
        description={
          hero?.description ??
          "Practical thinking on building and running digital products — from web and mobile to USSD and AI."
        }
        image={hero?.image}
      />

      <Section className="bg-white dark:bg-brand-950">
        <Container>
          {posts.length === 0 ? (
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-brand-200 py-20 text-center dark:border-white/10">
              <span className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-white/10">
                <Newspaper className="size-7" />
              </span>
              <h2 className="text-xl font-semibold">No posts published yet</h2>
              <p className="max-w-md text-sm text-zinc-500 dark:text-zinc-400">
                New articles will appear here as soon as they are published from the admin
                dashboard.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <Reveal key={post.slug} delay={Math.min(index * 0.05, 0.3)}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/10 dark:border-white/10 dark:bg-brand-900">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="flex h-full flex-col focus:outline-none"
                    >
                      {post.coverImage ? (
                        <div className="relative h-48 overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={post.coverImage}
                            alt=""
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      ) : (
                        <div className="relative h-48 overflow-hidden bg-brand-950">
                          <span className="absolute inset-0 bg-grid opacity-60" />
                          <span className="absolute -top-16 -right-10 size-48 rounded-full bg-brand-600/30 blur-3xl" />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col gap-3 p-6">
                        <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays className="size-3.5" />
                            {formatDate(post.publishedAt)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{readingTime(post.content)} min read</span>
                        </div>
                        <h2 className="text-lg font-semibold text-brand-950 dark:text-white">
                          {post.title}
                        </h2>
                        {post.excerpt ? (
                          <p className="line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                            {post.excerpt}
                          </p>
                        ) : null}
                        <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium text-brand-600 dark:text-brand-300">
                          Read article <ArrowRight className="size-4" />
                        </span>
                      </div>
                    </Link>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </Section>

      <CTASection />
    </>
  );
}
