import { NextResponse } from "next/server";

import {
  deleteApplication,
  getApplicationById,
  updateApplication,
} from "@/lib/applications/queries";
import { validateApplicationPayload } from "@/lib/applications/validation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const supabase = await createSupabaseServerClient();
  const { data: claimsData } = await supabase.auth.getClaims();

  if (!claimsData?.claims) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const result = await getApplicationById(id);

  if (result.error) {
    const status = result.error === "没有找到这条申请记录。" ? 404 : 500;
    return NextResponse.json({ error: result.error }, { status });
  }

  return NextResponse.json({ data: result.application });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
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

  const { id } = await params;
  const result = await updateApplication(id, data);

  if (result.error) {
    const status = result.error === "没有找到这条申请记录，无法更新。" ? 404 : 500;
    return NextResponse.json({ error: result.error }, { status });
  }

  return NextResponse.json({ data: result.application });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const supabase = await createSupabaseServerClient();
  const { data: claimsData } = await supabase.auth.getClaims();

  if (!claimsData?.claims) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const result = await deleteApplication(id);

  if (result.error) {
    const status = result.error === "没有找到这条申请记录，无法删除。" ? 404 : 500;
    return NextResponse.json({ error: result.error }, { status });
  }

  return NextResponse.json({ success: true });
}
