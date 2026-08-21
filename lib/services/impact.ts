import { db } from "@/lib/db";
import { impactMetrics as impactTable } from "@/db/schema";
import { desc } from "drizzle-orm";
import { defaultImpactMetrics } from "@/lib/db/seed";
import type { ImpactMetricItem } from "@/types";

export class ImpactService {
  static async getAll(): Promise<ImpactMetricItem[]> {
    try {
      const rows = await db
        .select()
        .from(impactTable)
        .orderBy(desc(impactTable.createdAt));

      if (rows.length > 0) {
        return rows.map((r) => ({
          id: r.id,
          label: r.label,
          value: r.value,
          unit: r.unit,
          period: r.period,
          source: r.source,
          verified: Boolean(r.verified),
          createdAt: r.createdAt,
        }));
      }
    } catch {
      // Fallback
    }

    return defaultImpactMetrics.map((m) => ({
      label: m.label,
      value: m.value,
      unit: m.unit,
      period: m.period,
      source: m.source,
      verified: Boolean(m.verified),
    }));
  }
}
