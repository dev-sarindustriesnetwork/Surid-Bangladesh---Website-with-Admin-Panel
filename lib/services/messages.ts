import { db } from "@/lib/db";
import { contactSubmissions as messagesTable } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import type { ContactSubmissionItem } from "@/types";

export class MessagesService {
  static async getAll(): Promise<ContactSubmissionItem[]> {
    try {
      const rows = await db
        .select()
        .from(messagesTable)
        .orderBy(desc(messagesTable.createdAt));

      return rows.map((r) => ({
        id: r.id,
        name: r.name,
        email: r.email,
        organization: r.organization,
        type: r.type,
        message: r.message,
        status: r.status,
        createdAt: r.createdAt,
      }));
    } catch {
      return [];
    }
  }

  static async updateStatus(id: number, status: string): Promise<void> {
    await db
      .update(messagesTable)
      .set({ status })
      .where(eq(messagesTable.id, id));
  }
}
