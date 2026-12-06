import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || !body.name || !body.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) return NextResponse.json({ error: "Valid name and email are required." }, { status: 400 });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ error: "Lead storage is not configured yet. Add Supabase environment variables." }, { status: 503 });
  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from("leads").insert({ name: String(body.name).slice(0,120), email: String(body.email).slice(0,180), phone: String(body.phone ?? "").slice(0,40), zip: String(body.zip ?? "").slice(0,20), details: String(body.details ?? "").slice(0,3000), source: "website" });
  if (error) return NextResponse.json({ error: "Unable to save request." }, { status: 500 });
  return NextResponse.json({ ok: true });
}