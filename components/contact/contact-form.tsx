"use client";

import * as React from "react";
import { useActionState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { submitContactForm, type ContactFormState } from "@/app/actions/contact";
import { services } from "@/lib/content";
import { cn } from "@/lib/utils";

const initialState: ContactFormState = { status: "idle" };

const inputClasses =
  "w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm text-foreground placeholder:text-zinc-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100 dark:bg-brand-900 dark:border-white/10 transition-colors";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContactForm, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-5" noValidate={state.status !== "error"}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className={cn(inputClasses, state.fieldErrors?.name && "border-red-400")}
            aria-invalid={Boolean(state.fieldErrors?.name)}
          />
          {state.fieldErrors?.name?.map((e) => (
            <p key={e} className="text-xs text-red-500">
              {e}
            </p>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className={cn(inputClasses, state.fieldErrors?.email && "border-red-400")}
            aria-invalid={Boolean(state.fieldErrors?.email)}
          />
          {state.fieldErrors?.email?.map((e) => (
            <p key={e} className="text-xs text-red-500">
              {e}
            </p>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="service" className="text-sm font-medium">
          Service
        </label>
        <select
          id="service"
          name="service"
          defaultValue=""
          className={cn(inputClasses, state.fieldErrors?.service && "border-red-400")}
          aria-invalid={Boolean(state.fieldErrors?.service)}
        >
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((s) => (
            <option key={s.title} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Other">Other / not sure yet</option>
        </select>
        {state.fieldErrors?.service?.map((e) => (
          <p key={e} className="text-xs text-red-500">
            {e}
          </p>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium">
          Project details
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell us about your project, timeline, and goals…"
          className={cn(inputClasses, "resize-y", state.fieldErrors?.message && "border-red-400")}
          aria-invalid={Boolean(state.fieldErrors?.message)}
        />
        {state.fieldErrors?.message?.map((e) => (
          <p key={e} className="text-xs text-red-500">
            {e}
          </p>
        ))}
      </div>

      {state.status === "success" ? (
        <div
          className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
          role="status"
        >
          <CheckCircle2 className="size-5 shrink-0" />
          {state.message}
        </div>
      ) : null}

      {state.status === "error" && state.message ? (
        <div
          className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          role="alert"
        >
          <AlertCircle className="size-5 shrink-0" />
          {state.message}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
