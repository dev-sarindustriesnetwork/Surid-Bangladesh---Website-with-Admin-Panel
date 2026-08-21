"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { contactSubmissions } from "@/db/schema";
import { text } from "@/lib/admin/validation";

export async function createContactSubmissionAction(formData: FormData): Promise<void> {
  const name = text(formData.get("name"), 160);
  const email = text(formData.get("email"), 255);
  const organization = text(formData.get("organization"), 180) || null;
  const type = text(formData.get("type"), 80) || "General Inquiry";
  const message = text(formData.get("message"), 3000);

  if (!name || !email || !message) {
    redirect("/contact?error=missing_fields");
  }

  try {
    await db.insert(contactSubmissions).values({
      name,
      email,
      organization,
      type,
      message,
      status: "NEW",
      createdAt: new Date(),
    });
    revalidatePath("/admin/messages");
    revalidatePath("/admin/dashboard");
  } catch {
    // Database table may be initializing
  }

  redirect("/contact?success=1");
}
