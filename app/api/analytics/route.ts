import { NextResponse } from "next/server";
import { createAdminSupabaseClient, hasSupabaseConfig } from "../../../lib/supabase/server";

const events = new Set(["page_view", "resume_download", "presentation_download", "scorm_launch"]);

function chicagoDate() {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts();
  const value = (type: string) => parts.find((part) => part.type === type)?.value;
  return `${value("year")}-${value("month")}-${value("day")}`;
}

export async function POST(request: Request) {
  if (!hasSupabaseConfig) return new NextResponse(null, { status: 204 });
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host) return new NextResponse(null, { status: 403 });

  const body = await request.json().catch(() => null);
  if (!body || typeof body.event !== "string" || !events.has(body.event)) return new NextResponse(null, { status: 400 });

  const { error } = await createAdminSupabaseClient().rpc("record_analytics_event", { event_name: body.event, event_day: chicagoDate() });
  if (error) return new NextResponse(null, { status: 500 });
  return new NextResponse(null, { status: 204, headers: { "cache-control": "no-store" } });
}
