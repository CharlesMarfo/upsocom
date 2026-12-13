"use client";

import * as React from "react";
import { CheckCircle2, AlertCircle, Pencil, X } from "lucide-react";
import { addBlogPost, updateBlogPost } from "@/app/actions/admin";
import { initialActionState, type ActionState } from "@/lib/action-state";
import { ImageField } from "@/components/admin/image-field";

const inputClasses =
  "w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100 dark:bg-brand-900 dark:border-white/10 transition-colors";

function StatusMessage({ state }: { state: ActionState }) {
  if (state.status === "idle" || !state.message) return null;
  const success = state.status === "success";
  return (
    <p
      role="status"
      className={
        success
          ? "inline-flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700 dark:bg-green-500/10 dark:text-green-400"
          : "inline-flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-400"
      }
    >
      {success ? <CheckCircle2 className="size-4" /> : <AlertCircle className="size-4" />}
      {state.message}
    </p>
  );
}

export function NewBlogPostForm() {
  const [state, formAction, pending] = React.useActionState(addBlogPost, initialActionState);

  return (
    <form action={formAction} className="grid gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-2 sm:col-span-2">
        <label htmlFor="new-title" className="text-sm font-medium">
          Title
        </label>
        <input
          id="new-title"
          name="title"
          required
          maxLength={160}
          placeholder="e.g. Choosing the right stack for your startup"
          className={inputClasses}
        />
      </div>

      <div className="flex flex-col gap-2 sm:col-span-2">
        <label htmlFor="new-slug" className="text-sm font-medium">
          Slug (optional)
        </label>
        <input
          id="new-slug"
          name="slug"
          maxLength={160}
          placeholder="Generated from the title when left blank"
          className={inputClasses}
        />
      </div>

      <div className="flex flex-col gap-2 sm:col-span-2">
        <label htmlFor="new-excerpt" className="text-sm font-medium">
          Excerpt
        </label>
        <textarea
          id="new-excerpt"
          name="excerpt"
          rows={2}
          maxLength={400}
          placeholder="A short summary shown on the blog index and in search results."
          className={inputClasses}
        />
      </div>

      <div className="flex flex-col gap-2 sm:col-span-2">
        <label htmlFor="new-content" className="text-sm font-medium">
          Content (Markdown)
        </label>
        <textarea
          id="new-content"
          name="content"
          required
          rows={14}
          placeholder={"## Introduction\n\nWrite your post in Markdown…"}
          className={`${inputClasses} font-mono`}
        />
      </div>

      <div className="sm:col-span-2">
        <ImageField
          name="coverImage"
          label="Cover image (optional)"
          endpoint="blogCoverImage"
          hint="Shown on the blog card and at the top of the article."
        />
      </div>

      <label className="flex items-center gap-3 sm:col-span-2">
        <input
          type="checkbox"
          name="published"
          className="size-4 rounded border-brand-300 accent-brand-600"
        />
        <span className="text-sm font-medium">Publish immediately</span>
      </label>

      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700 disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save post"}
        </button>
        <StatusMessage state={state} />
      </div>
    </form>
  );
}

export function BlogPostEditor({
  post,
}: {
  post: {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImage: string | null;
    published: boolean;
  };
}) {
  const [open, setOpen] = React.useState(false);
  const [state, formAction, pending] = React.useActionState(updateBlogPost, initialActionState);

  return (
    <>
      <div className="flex w-full flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-semibold text-brand-950 dark:text-white">{post.title}</p>
            <span
              className={
                post.published
                  ? "rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700 dark:bg-green-500/10 dark:text-green-400"
                  : "rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-white/10 dark:text-zinc-300"
              }
            >
              {post.published ? "Published" : "Draft"}
            </span>
          </div>
          <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            /blog/{post.slug}
          </p>
          {post.excerpt ? (
            <p className="mt-1.5 max-w-2xl text-sm text-zinc-600 dark:text-zinc-300">
              {post.excerpt}
            </p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? `Close editor for ${post.title}` : `Edit ${post.title}`}
          aria-expanded={open}
          className="grid size-9 place-items-center rounded-lg text-zinc-400 transition-colors hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-white/10 dark:hover:text-white"
        >
          {open ? <X className="size-4" /> : <Pencil className="size-4" />}
        </button>
      </div>

      {open ? (
        <form
          action={formAction}
          className="mt-4 grid w-full gap-4 rounded-xl border border-brand-200 bg-brand-50/60 p-5 sm:grid-cols-2 dark:border-white/10 dark:bg-white/5"
        >
          <input type="hidden" name="id" value={post.id} />

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor={`edit-title-${post.id}`} className="text-sm font-medium">
              Title
            </label>
            <input
              id={`edit-title-${post.id}`}
              name="title"
              required
              maxLength={160}
              defaultValue={post.title}
              className={inputClasses}
            />
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor={`edit-slug-${post.id}`} className="text-sm font-medium">
              Slug
            </label>
            <input
              id={`edit-slug-${post.id}`}
              name="slug"
              maxLength={160}
              defaultValue={post.slug}
              className={inputClasses}
            />
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor={`edit-excerpt-${post.id}`} className="text-sm font-medium">
              Excerpt
            </label>
            <textarea
              id={`edit-excerpt-${post.id}`}
              name="excerpt"
              rows={2}
              maxLength={400}
              defaultValue={post.excerpt}
              className={inputClasses}
            />
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor={`edit-content-${post.id}`} className="text-sm font-medium">
              Content (Markdown)
            </label>
            <textarea
              id={`edit-content-${post.id}`}
              name="content"
              required
              rows={16}
              defaultValue={post.content}
              className={`${inputClasses} font-mono`}
            />
          </div>

          <div className="sm:col-span-2">
            <ImageField
              name="coverImage"
              label="Cover image (optional)"
              endpoint="blogCoverImage"
              defaultValue={post.coverImage}
            />
          </div>

          <label className="flex items-center gap-3 sm:col-span-2">
            <input
              type="checkbox"
              name="published"
              defaultChecked={post.published}
              className="size-4 rounded border-brand-300 accent-brand-600"
            />
            <span className="text-sm font-medium">Published</span>
          </label>

          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <button
              type="submit"
              disabled={pending}
              className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700 disabled:opacity-60"
            >
              {pending ? "Saving…" : "Save changes"}
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full border border-brand-200 px-6 py-3 text-sm font-medium text-zinc-600 transition-colors hover:bg-brand-50 dark:border-white/15 dark:text-zinc-300"
            >
              Cancel
            </button>
            <StatusMessage state={state} />
          </div>
        </form>
      ) : null}
    </>
  );
}
