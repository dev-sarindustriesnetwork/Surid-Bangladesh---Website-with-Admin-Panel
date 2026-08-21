import { db } from "@/lib/db";
import { programs as programsTable } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { defaultPrograms } from "@/lib/db/seed";
import type { ProgramItem } from "@/types";

export class ProgramsService {
  static async getPublished(): Promise<ProgramItem[]> {
    try {
      const rows = await db
        .select()
        .from(programsTable)
        .where(eq(programsTable.status, "PUBLISHED"))
        .orderBy(desc(programsTable.featured), desc(programsTable.updatedAt));

      if (rows.length > 0) {
        return rows.map((r) => ({
          id: r.id,
          title: r.title,
          slug: r.slug,
          summary: r.summary,
          content: r.content,
          status: r.status,
          featured: Boolean(r.featured),
          createdAt: r.createdAt,
          updatedAt: r.updatedAt,
        }));
      }
    } catch {
      // Fallback on initialization or offline database
    }

    return defaultPrograms.map((p, idx) => ({
      id: idx + 1,
      title: p.title,
      slug: p.slug || `program-${idx + 1}`,
      summary: p.summary,
      content: p.content,
      status: "PUBLISHED",
      featured: Boolean(p.featured),
    }));
  }

  static async getAll(): Promise<ProgramItem[]> {
    try {
      const rows = await db
        .select()
        .from(programsTable)
        .orderBy(desc(programsTable.createdAt));

      if (rows.length > 0) {
        return rows.map((r) => ({
          id: r.id,
          title: r.title,
          slug: r.slug,
          summary: r.summary,
          content: r.content,
          status: r.status,
          featured: Boolean(r.featured),
          createdAt: r.createdAt,
          updatedAt: r.updatedAt,
        }));
      }
    } catch {
      // Fallback
    }

    return this.getPublished();
  }

  static async getBySlug(slug: string): Promise<ProgramItem | null> {
    try {
      const rows = await db
        .select()
        .from(programsTable)
        .where(eq(programsTable.slug, slug))
        .limit(1);

      if (rows.length > 0) {
        const r = rows[0];
        return {
          id: r.id,
          title: r.title,
          slug: r.slug,
          summary: r.summary,
          content: r.content,
          status: r.status,
          featured: Boolean(r.featured),
          createdAt: r.createdAt,
          updatedAt: r.updatedAt,
        };
      }
    } catch {
      // Fallback
    }

    const matched = defaultPrograms.find((p) => p.slug === slug);
    if (matched) {
      return {
        id: 1,
        title: matched.title,
        slug: matched.slug,
        summary: matched.summary,
        content: matched.content,
        status: matched.status,
        featured: Boolean(matched.featured),
      };
    }
    return null;
  }
}
