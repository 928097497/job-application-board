import { NextResponse } from "next/server";

import { normalizeApplicationFilters } from "@/lib/applications/filters";
import { createApplication, getApplications } from "@/lib/applications/queries";
import { validateApplicationPayload } from "@/lib/applications/validation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const supabase = await createSupabaseServerClient();
  const { data: claimsData } = await supabase.auth.getClaims();

  if (!claimsData?.claims) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const filters = normalizeApplicationFilters(searchParams);
  const result = await getApplications(filters);

  if (result.error) {
    return NextResponse.json({ error: result.error }, { status: 500 });
  }

  return NextResponse.json({ data: result.applications, filters });
}

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const { data: claimsData } = await supabase.auth.getClaims();

  if (!claimsData?.claims) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await request.json();
  const { data, error: validationError } = validateApplicationPayload(payload);

  if (!data) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const result = await createApplication(data);

  if (result.error) {
    return NextResponse.json({ error: result.error }, { status: 500 });
  }

  return NextResponse.json({ data: result.application }, { status: 201 });
}
