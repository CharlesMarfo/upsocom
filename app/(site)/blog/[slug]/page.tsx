import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";
import { CTASection } from "@/components/home/cta-section";
import { MarkdownContent } from "@/components/blog/markdown";
import { getPostBySlug } from "@/lib/blog";
import { formatDate, readingTime } from "@/lib/format";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post not found" };

  return {
    title: post.title,
    description: post.excerpt || undefined,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt || undefined,
      publishedTime: post.publishedAt ?? undefined,
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

function PostSkeleton() {
  return (
    <Container className="pt-32 pb-24">
      <div className="mx-auto flex max-w-3xl flex-col gap-4">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-12 w-3/4" />
        <Skeleton className="h-5 w-1/2" />
        <Skeleton className="mt-8 h-64 w-full rounded-2xl" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-11/12" />
        <Skeleton className="h-4 w-4/5" />
      </div>
    </Container>
  );
}

async function PostDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-brand-950 pt-32 pb-16 text-white">
        <span className="bg-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <span
          className="absolute -top-24 right-0 size-72 rounded-full bg-brand-600/30 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-200 transition-colors hover:text-white"
          >
            <ArrowLeft className="size-4" /> All articles
          </Link>
          <h1 className="mt-6 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          {post.excerpt ? (
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-brand-100">{post.excerpt}</p>
          ) : null}
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-brand-200">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-4" />
              {formatDate(post.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" />
              {readingTime(post.content)} min read
            </span>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 dark:bg-brand-950">
        <Container>
          <article className="mx-auto max-w-3xl">
            {post.coverImage ? (
              <div className="mb-10 overflow-hidden rounded-2xl border border-brand-100 dark:border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.coverImage} alt="" className="w-full object-cover" />
              </div>
            ) : null}
            <MarkdownContent content={post.content} />
          </article>
        </Container>
      </section>

      <CTASection />
    </>
  );
}

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<PostSkeleton />}>
      <PostDetail params={params} />
    </Suspense>
  );
}
