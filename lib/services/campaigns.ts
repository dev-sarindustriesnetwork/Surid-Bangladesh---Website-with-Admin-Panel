import { db } from "@/lib/db";
import { campaigns as campaignsTable } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { defaultCampaigns } from "@/lib/db/seed";
import type { CampaignItem } from "@/types";

export class CampaignsService {
  static async getAll(): Promise<CampaignItem[]> {
    try {
      const rows = await db
        .select()
        .from(campaignsTable)
        .orderBy(desc(campaignsTable.createdAt));

      if (rows.length > 0) {
        return rows.map((r) => ({
          id: r.id,
          projectId: r.projectId,
          title: r.title,
          slug: r.slug,
          summary: r.summary,
          goal: r.goal,
          raised: r.raised,
          currency: r.currency || "BDT",
          status: r.status,
          createdAt: r.createdAt,
          updatedAt: r.updatedAt,
        }));
      }
    } catch {
      // Fallback on initialization
    }

    return defaultCampaigns.map((c, idx) => ({
      id: idx + 1,
      title: c.title,
      slug: c.slug || `campaign-${idx + 1}`,
      summary: c.summary,
      goal: c.goal,
      raised: c.raised,
      currency: c.currency,
      status: c.status,
    }));
  }

  static async getBySlug(slug: string): Promise<CampaignItem | null> {
    try {
      const rows = await db
        .select()
        .from(campaignsTable)
        .where(eq(campaignsTable.slug, slug))
        .limit(1);

      if (rows.length > 0) {
        const r = rows[0];
        return {
          id: r.id,
          projectId: r.projectId,
          title: r.title,
          slug: r.slug,
          summary: r.summary,
          goal: r.goal,
          raised: r.raised,
          currency: r.currency || "BDT",
          status: r.status,
          createdAt: r.createdAt,
          updatedAt: r.updatedAt,
        };
      }
    } catch {
      // Fallback
    }

    const matched = defaultCampaigns.find((c) => c.slug === slug);
    if (matched) {
      return {
        id: 1,
        title: matched.title,
        slug: matched.slug,
        summary: matched.summary,
        goal: matched.goal,
        raised: matched.raised,
        currency: matched.currency,
        status: matched.status,
      };
    }
    return null;
  }
}
