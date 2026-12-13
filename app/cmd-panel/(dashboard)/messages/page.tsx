import Link from "next/link";
import { Inbox, Mail, Check, CheckCheck, Trash2 } from "lucide-react";
import { listMessages } from "@/lib/queries";
import { toggleMessageRead, deleteMessage } from "@/app/actions/admin";

export const metadata = {
  title: "Messages",
  robots: { index: false },
};

function formatTime(createdAt: Date | string): string {
  const date = createdAt instanceof Date ? createdAt : new Date(createdAt);
  if (Number.isNaN(date.getTime())) return String(createdAt);
  return date.toLocaleString();
}

export default async function MessagesPage() {
  const messages = await listMessages();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Messages</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Submissions from the contact form. Newest first.
        </p>
      </div>

      {messages.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-brand-200 py-16 text-center">
          <Inbox className="size-8 text-brand-300" />
          <p className="text-sm text-zinc-500">No messages yet.</p>
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {messages.map((message) => (
            <li
              key={message.id}
              className={`rounded-2xl border p-6 dark:border-white/10 ${
                message.read
                  ? "border-brand-100 bg-white dark:bg-brand-900"
                  : "border-brand-300 bg-brand-50 dark:bg-brand-900/60"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <p className="flex items-center gap-2 font-semibold text-brand-950 dark:text-white">
                    {message.name}
                    {!message.read ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-2 py-0.5 text-xs font-medium text-white">
                        new
                      </span>
                    ) : null}
                  </p>
                  <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-500 dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="size-3.5" /> {message.email}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="size-3.5" /> {message.service}
                    </span>
                    <span className="text-xs">{formatTime(message.createdAt)}</span>
                  </p>
                </div>
                <div className="flex gap-2">
                  <form action={toggleMessageRead}>
                    <input type="hidden" name="id" value={message.id} />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 px-3 py-2 text-xs font-medium text-brand-700 transition-colors hover:bg-brand-600 hover:text-white dark:border-white/15 dark:text-brand-200"
                    >
                      <CheckCheck className="size-3.5" />{" "}
                      {message.read ? "Mark unread" : "Mark read"}
                    </button>
                  </form>
                  <form action={deleteMessage}>
                    <input type="hidden" name="id" value={message.id} />
                    <button
                      type="submit"
                      aria-label="Delete message"
                      className="grid size-9 place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-50"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </form>
                </div>
              </div>
              <p className="mt-4 rounded-xl bg-white/70 p-4 text-sm leading-relaxed text-zinc-700 dark:bg-white/5 dark:text-zinc-200">
                {message.message}
              </p>
            </li>
          ))}
        </ul>
      )}

      <Link href="/contact" className="text-sm font-medium text-brand-600 hover:underline">
        ← Open the public contact page
      </Link>
    </div>
  );
}
