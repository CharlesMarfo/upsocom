import type { Metadata } from "next";
import { Lock } from "lucide-react";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-950 px-6">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div className="relative w-full max-w-md">
        <div className="rounded-3xl border border-white/10 bg-white p-8 shadow-2xl sm:p-10 dark:bg-brand-900">
          <div className="mb-8 flex flex-col items-center gap-4 text-center">
            <span className="grid size-12 place-items-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/30">
              <Lock className="size-6" />
            </span>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-brand-950 dark:text-white">
                upsocom Admin
              </h1>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-300">
                Sign in to manage your site content
              </p>
            </div>
          </div>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
