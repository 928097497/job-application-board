"use server";

import { redirect } from "next/navigation";

import {
  createApplication,
  deleteApplication,
  updateApplication,
} from "@/lib/applications/queries";
import { validateApplicationFormData } from "@/lib/applications/validation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function buildRedirectPath(
  pathname: string,
  params: Record<string, string | null | undefined>,
) {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value) {
      searchParams.set(key, value);
    }
  }

  const query = searchParams.toString();

  return query ? `${pathname}?${query}` : pathname;
}

export async function createApplicationAction(formData: FormData) {
  const supabase = await createSupabaseServerClient();
  const { data: claimsData } = await supabase.auth.getClaims();

  if (!claimsData?.claims) {
    redirect("/auth/login");
  }

  const { data, error: validationError } = validateApplicationFormData(formData);

  if (!data) {
    redirect(
      buildRedirectPath("/applications/new", {
        error: validationError,
        companyName: typeof formData.get("companyName") === "string"
          ? formData.get("companyName")?.toString()
          : "",
        jobTitle: typeof formData.get("jobTitle") === "string"
          ? formData.get("jobTitle")?.toString()
          : "",
        deadline: typeof formData.get("deadline") === "string"
          ? formData.get("deadline")?.toString()
          : "",
        status: typeof formData.get("status") === "string"
          ? formData.get("status")?.toString()
          : "",
        note: typeof formData.get("note") === "string"
          ? formData.get("note")?.toString()
          : "",
      }),
    );
  }

  const result = await createApplication(data);

  if (result.error) {
    redirect(
      buildRedirectPath("/applications/new", {
        error: result.error,
        companyName: data.companyName,
        jobTitle: data.jobTitle,
        deadline: data.deadline,
        status: data.status,
        note: data.note,
      }),
    );
  }

  redirect("/");
}

export async function updateApplicationAction(
  id: string,
  formData: FormData,
) {
  const supabase = await createSupabaseServerClient();
  const { data: claimsData } = await supabase.auth.getClaims();

  if (!claimsData?.claims) {
    redirect("/auth/login");
  }

  const { data, error: validationError } = validateApplicationFormData(formData);

  if (!data) {
    redirect(
      buildRedirectPath(`/applications/${id}/edit`, {
        error: validationError,
        companyName:
          typeof formData.get("companyName") === "string"
            ? formData.get("companyName")?.toString()
            : "",
        jobTitle:
          typeof formData.get("jobTitle") === "string"
            ? formData.get("jobTitle")?.toString()
            : "",
        deadline:
          typeof formData.get("deadline") === "string"
            ? formData.get("deadline")?.toString()
            : "",
        status:
          typeof formData.get("status") === "string"
            ? formData.get("status")?.toString()
            : "",
        note:
          typeof formData.get("note") === "string"
            ? formData.get("note")?.toString()
            : "",
      }),
    );
  }

  const result = await updateApplication(id, data);

  if (result.error) {
    redirect(
      buildRedirectPath(`/applications/${id}/edit`, {
        error: result.error,
        companyName: data.companyName,
        jobTitle: data.jobTitle,
        deadline: data.deadline,
        status: data.status,
        note: data.note,
      }),
    );
  }

  redirect("/");
}

export async function deleteApplicationAction(id: string) {
  const supabase = await createSupabaseServerClient();
  const { data: claimsData } = await supabase.auth.getClaims();

  if (!claimsData?.claims) {
    redirect("/auth/login");
  }

  const result = await deleteApplication(id);

  if (result.error) {
    redirect(
      buildRedirectPath(`/applications/${id}/edit`, {
        error: result.error,
      }),
    );
  }

  redirect("/");
}
