import Link from "next/link";
import { Eye, EyeOff, ExternalLink, Plus, Trash2 } from "lucide-react";
import { listBlogPosts } from "@/lib/queries";
import { deleteBlogPost, toggleBlogPostPublished } from "@/app/actions/admin";
import { NewBlogPostForm, BlogPostEditor } from "@/components/admin/blog-post-form";
import { ConfirmAction } from "@/components/admin/confirm-action";
import { formatDate } from "@/lib/format";

export const metadata = {
  title: "Blog",
  robots: { index: false },
};

export default async function BlogAdminPage() {
  const posts = await listBlogPosts();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Blog</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Write posts in Markdown, save drafts, and publish them to the public blog.
        </p>
      </div>

      <div className="rounded-2xl border border-brand-100 bg-white p-6 dark:border-white/10 dark:bg-brand-900">
        <h2 className="mb-4 flex items-center gap-2 font-semibold">
          <Plus className="size-4 text-brand-600" /> New post
        </h2>
        <NewBlogPostForm />
      </div>

      {posts.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {posts.map((post) => (
            <li
              key={post.id}
              className="rounded-2xl border border-brand-100 bg-white p-5 dark:border-white/10 dark:bg-brand-900"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <BlogPostEditor post={post} />
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {post.published ? (
                    <Link
                      href={`/blog/${post.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${post.title}`}
                      className="grid size-9 place-items-center rounded-lg text-zinc-400 transition-colors hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-white/10 dark:hover:text-white"
                    >
                      <ExternalLink className="size-4" />
                    </Link>
                  ) : null}
                  <form action={toggleBlogPostPublished}>
                    <input type="hidden" name="id" value={post.id} />
                    <button
                      type="submit"
                      aria-label={post.published ? "Unpublish post" : "Publish post"}
                      className={
                        post.published
                          ? "grid size-9 place-items-center rounded-lg bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400"
                          : "grid size-9 place-items-center rounded-lg text-zinc-400 hover:bg-brand-50 dark:hover:bg-white/10"
                      }
                    >
                      {post.published ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
                    </button>
                  </form>
                  <form action={deleteBlogPost}>
                    <input type="hidden" name="id" value={post.id} />
                    <ConfirmAction
                      action={deleteBlogPost}
                      confirmText={`Delete “${post.title}”? This cannot be undone.`}
                      className="grid size-9 place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
                    >
                      <Trash2 className="size-4" />
                    </ConfirmAction>
                  </form>
                </div>
              </div>
              <p className="mt-3 text-xs text-zinc-400">
                {post.published && post.publishedAt
                  ? `Published ${formatDate(post.publishedAt)}`
                  : "Draft"}{" "}
                · Updated {formatDate(post.updatedAt)}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-zinc-500">
          No posts yet — write your first one above. Drafts stay hidden from the public blog.
        </p>
      )}
    </div>
  );
}
