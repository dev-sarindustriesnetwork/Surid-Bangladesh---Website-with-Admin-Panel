import { NextResponse } from "next/server";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  let database = "not_configured";
  if (process.env.DATABASE_URL) {
    try {
      const { sql } = await import("drizzle-orm");
      const { db } = await import("@/lib/db");
      await db.execute(sql`select 1`);
      database = "ok";
    } catch {
      database = "error";
    }
  }

  const healthy = database === "ok";
  return NextResponse.json({
    status: healthy ? "ok" : "degraded",
    service: "suridbangladesh.com",
    version: "1.7.0",
    database,
    environment: process.env.NODE_ENV ?? "development",
    timestamp: new Date().toISOString(),
  }, { status: healthy ? 200 : 503 });
}
