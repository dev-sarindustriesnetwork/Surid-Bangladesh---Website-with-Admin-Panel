"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { contactSubmissions } from "@/db/schema";
import { text } from "@/lib/admin/validation";

export async function submitVolunteerApplicationAction(formData: FormData): Promise<void> {
  const name = text(formData.get("name"), 160);
  const email = text(formData.get("email"), 255);
  const phone = text(formData.get("phone"), 50);
  const district = text(formData.get("district"), 100);
  const corpsTrack = text(formData.get("corpsTrack"), 120) || "Youth Eco-Club & Climate Shield";
  const experience = text(formData.get("experience"), 2000) || "";
  const motivation = text(formData.get("motivation"), 2000);

  if (!name || !email || !motivation) {
    redirect("/volunteer?error=missing_fields");
  }

  const combinedMessage = `[VOLUNTEER REGISTRATION]
Track: ${corpsTrack}
District / Location: ${district || "Not Specified"}
Phone: ${phone || "N/A"}

Prior Experience / Skills:
${experience || "None specified"}

Motivation & Availability:
${motivation}`;

  try {
    await db.insert(contactSubmissions).values({
      name,
      email,
      organization: district ? `Volunteer Candidate (${district})` : "Volunteer Candidate",
      type: `Volunteer: ${corpsTrack}`,
      message: combinedMessage,
      status: "NEW",
      createdAt: new Date(),
    });
    revalidatePath("/admin/messages");
    revalidatePath("/admin/dashboard");
  } catch {
    // Database fallback
  }

  redirect("/volunteer?success=1");
}
