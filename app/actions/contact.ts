"use server";

import { z } from "zod";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name.").max(100),
  email: z.string().email("Please enter a valid email address."),
  service: z.string().min(1, "Please choose a service."),
  message: z.string().min(10, "Tell us a little more (at least 10 characters).").max(2000),
});

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
};

export async function submitContactForm(
  _prev: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    service: formData.get("service"),
    message: formData.get("message"),
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors };
  }

  await db.insert(contactMessages).values({
    name: parsed.data.name,
    email: parsed.data.email,
    service: parsed.data.service,
    message: parsed.data.message,
  });

  // TODO: send a notification email (e.g. Resend) in the background.

  return {
    status: "success",
    message: "Thanks — we've received your message and will reply within 24 hours.",
  };
}
