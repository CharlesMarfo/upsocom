import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Renders trusted, admin-authored Markdown. react-markdown does not evaluate
 * raw HTML by default, so there is no `dangerouslySetInnerHTML` sink here.
 */
export function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="flex flex-col gap-5 text-zinc-700 dark:text-zinc-300">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="mt-8 mb-2 text-3xl font-bold tracking-tight text-brand-950 dark:text-white">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="mt-8 mb-2 text-2xl font-bold tracking-tight text-brand-950 dark:text-white">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-6 mb-1 text-xl font-semibold text-brand-950 dark:text-white">
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 className="mt-6 mb-1 text-lg font-semibold text-brand-950 dark:text-white">
              {children}
            </h4>
          ),
          p: ({ children }) => <p className="leading-relaxed">{children}</p>,
          a: ({ href, children }) => (
            <a
              href={href}
              className="font-medium text-brand-600 underline underline-offset-2 hover:text-brand-700 dark:text-brand-300"
              target={href?.startsWith("http") ? "_blank" : undefined}
              rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {children}
            </a>
          ),
          ul: ({ children }) => (
            <ul className="flex list-disc flex-col gap-2 pl-6 marker:text-brand-500">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="flex list-decimal flex-col gap-2 pl-6 marker:text-brand-500">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-brand-300 bg-brand-50/60 py-2 pr-3 pl-5 text-zinc-600 italic dark:border-brand-600 dark:bg-white/5 dark:text-zinc-300">
              {children}
            </blockquote>
          ),
          code: ({ children }) => (
            <code className="rounded-md bg-brand-50 px-1.5 py-0.5 font-mono text-[0.9em] text-brand-700 dark:bg-white/10 dark:text-brand-200">
              {children}
            </code>
          ),
          pre: ({ children }) => (
            <pre className="overflow-x-auto rounded-xl bg-brand-950 p-5 text-sm text-brand-100 dark:bg-black/50">
              {children}
            </pre>
          ),
          hr: () => <hr className="my-8 border-brand-100 dark:border-white/10" />,
          img: ({ src, alt }) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={typeof src === "string" ? src : undefined}
              alt={alt ?? ""}
              className="rounded-xl"
            />
          ),
          table: ({ children }) => (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border-b border-brand-100 px-3 py-2 text-left font-semibold dark:border-white/10">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border-b border-brand-100 px-3 py-2 dark:border-white/10">{children}</td>
          ),
        }}
      >
        {content}
      </Markdown>
    </div>
  );
}
