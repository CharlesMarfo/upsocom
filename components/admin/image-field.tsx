"use client";

import { useState } from "react";
import { Link2, UploadCloud, Trash2 } from "lucide-react";
import { UploadButton } from "@/lib/uploadthing";

type UploadEndpoint =
  "projectImage" | "teamImage" | "serviceImage" | "aboutImage" | "pageHeroImage" | "blogCoverImage";

/**
 * Admin image field. A hidden `<input>` carries the resulting file URL so it
 * is submitted as part of the surrounding server-action form.
 */
export function ImageField({
  name,
  label,
  endpoint,
  defaultValue,
  hint,
}: {
  name: string;
  label: string;
  endpoint: UploadEndpoint;
  defaultValue?: string | null;
  hint?: string;
}) {
  const [value, setValue] = useState(defaultValue ?? "");
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium">{label}</label>
      <input type="hidden" name={name} value={value} />

      {value ? (
        <div className="overflow-hidden rounded-xl border border-brand-100 dark:border-white/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt={label} className="h-40 w-full object-cover" />
          <div className="flex items-center justify-between gap-2 bg-brand-50 p-2 pl-3 dark:bg-brand-900">
            <a
              href={value}
              target="_blank"
              rel="noreferrer"
              className="flex min-w-0 items-center gap-1.5 truncate text-xs text-brand-600 hover:underline dark:text-brand-300"
            >
              <Link2 className="size-3 shrink-0" />
              {value}
            </a>
            <button
              type="button"
              onClick={() => {
                setValue("");
                setError(null);
              }}
              className="grid size-8 shrink-0 place-items-center rounded-lg text-red-600 transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
              aria-label={`Remove ${label}`}
            >
              <Trash2 className="size-4" />
            </button>
          </div>
        </div>
      ) : (
        <UploadButton
          endpoint={endpoint}
          content={{
            button({ ready, isUploading }) {
              if (isUploading) return "Uploading…";
              if (ready)
                return (
                  <span className="inline-flex items-center gap-2">
                    <UploadCloud className="size-4" /> Upload image
                  </span>
                );
              return "Loading…";
            },
          }}
          onClientUploadComplete={(res) => {
            if (res[0]?.ufsUrl) setValue(res[0].ufsUrl);
          }}
          onUploadError={(err) => setError(err.message)}
        />
      )}

      {error ? <p className="text-xs text-red-600">{error}</p> : null}
      {hint ? <p className="text-xs text-zinc-500 dark:text-zinc-400">{hint}</p> : null}
    </div>
  );
}
