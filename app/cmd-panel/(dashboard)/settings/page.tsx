import { getSettings, defaultSettings } from "@/lib/settings";
import { resetSettings, saveSettings } from "@/app/actions/admin";
import { ImageField } from "@/components/admin/image-field";
import { ConfirmAction } from "@/components/admin/confirm-action";
import { SettingsForm } from "@/components/admin/settings-form";

export const metadata = {
  title: "Site Settings",
  robots: { index: false },
};

const inputClasses =
  "w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100 dark:bg-brand-900 dark:border-white/10 transition-colors";

const sections = [
  {
    title: "Company",
    fields: [
      { name: "name", label: "Company name", type: "text" as const },
      { name: "tagline", label: "Tagline", type: "text" as const },
      { name: "email", label: "Contact email", type: "email" as const },
      { name: "phone", label: "Phone", type: "text" as const },
      { name: "location", label: "Location", type: "text" as const },
    ],
  },
  {
    title: "Homepage hero",
    fields: [
      { name: "heroBadge", label: "Hero badge", type: "text" as const },
      { name: "heroTitle", label: "Hero title", type: "text" as const },
      { name: "heroSubtitle", label: "Hero subtitle", type: "textarea" as const },
    ],
  },
  {
    title: "Services section",
    fields: [
      { name: "servicesTitle", label: "Section title", type: "text" as const },
      { name: "servicesIntro", label: "Section intro", type: "textarea" as const },
    ],
  },
  {
    title: "About page",
    fields: [
      { name: "aboutStory", label: "Our story", type: "textarea" as const },
      { name: "aboutImage", label: "About image (optional)", type: "image" as const },
    ],
  },
];

function Field({
  name,
  label,
  type,
  value,
}: {
  name: string;
  label: string;
  type: "text" | "email" | "textarea" | "image";
  value: string;
}) {
  if (type === "image") {
    return <ImageField name={name} label={label} endpoint="aboutImage" defaultValue={value} />;
  }
  const shared = { id: name, name, defaultValue: value, className: inputClasses };
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      {type === "textarea" ? <textarea {...shared} rows={4} /> : <input type={type} {...shared} />}
    </div>
  );
}

export default async function SettingsPage() {
  const settings = await getSettings();
  const changed = Object.keys(defaultSettings).some(
    (key) =>
      settings[key as keyof typeof settings] !==
      defaultSettings[key as keyof typeof defaultSettings]
  );

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Site Settings</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Changes go live on the public site immediately.
        </p>
      </div>

      <SettingsForm action={saveSettings}>
        {sections.map((section) => (
          <fieldset
            key={section.title}
            className="rounded-2xl border border-brand-100 bg-white p-6 dark:bg-brand-900 dark:border-white/10"
          >
            <legend className="px-2 text-sm font-semibold">{section.title}</legend>
            <div className="grid gap-5 pt-2 sm:grid-cols-2">
              {section.fields.map((field) => (
                <Field
                  key={field.name}
                  name={field.name}
                  label={field.label}
                  type={field.type}
                  value={settings[field.name as keyof typeof settings]}
                />
              ))}
            </div>
          </fieldset>
        ))}

        <p className="-mt-2 text-xs text-zinc-500 dark:text-zinc-400">
          Tip: in the hero title, wrap highlighted words in pipes, e.g.{" "}
          <code className="rounded bg-brand-50 px-1.5 py-0.5">|business growth|</code>
        </p>

        <div className="flex flex-col gap-4 text-sm sm:flex-row sm:items-center">
          {changed ? (
            <>
              <ConfirmAction
                action={resetSettings}
                confirmText="Reset every setting to the built-in defaults? This can't be undone."
                className="inline-flex items-center justify-center rounded-full border border-red-200 px-6 py-3.5 font-medium text-red-600 transition-colors hover:bg-red-50 dark:border-red-500/30 dark:text-red-400"
              >
                Reset to defaults
              </ConfirmAction>
              <p className="text-xs text-zinc-500">
                You&apos;re using custom settings (not the defaults).
              </p>
            </>
          ) : null}
        </div>
      </SettingsForm>
    </div>
  );
}
