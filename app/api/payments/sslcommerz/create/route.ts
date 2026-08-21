import { NextResponse } from "next/server";
import { sslcommerzConfig } from "@/lib/payments/providers/sslcommerz";
export async function POST() {
  try { const c=sslcommerzConfig(); return NextResponse.json({configured:true,provider:"SSLCOMMERZ",sandbox:c.sandbox}); }
  catch { return NextResponse.json({configured:false,provider:"SSLCOMMERZ"},{status:503}); }
}
