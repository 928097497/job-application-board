"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { validateAuthForm } from "@/lib/auth/validation";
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

async function getOrigin() {
  const headerStore = await headers();
  const origin = headerStore.get("origin");

  if (origin) {
    return origin;
  }

  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host");
  const protocol = headerStore.get("x-forwarded-proto") ?? "http";

  if (host) {
    return `${protocol}://${host}`;
  }

  return "http://localhost:3000";
}

export async function login(formData: FormData) {
  const { data, error: validationError } = validateAuthForm(formData);

  if (!data) {
    redirect(
      buildRedirectPath("/auth/login", {
        error: validationError,
      }),
    );
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword(data);

  if (error) {
    redirect(
      buildRedirectPath("/auth/login", {
        error: error.message,
        email: data.email,
      }),
    );
  }

  redirect("/");
}

export async function signUp(formData: FormData) {
  const { data, error: validationError } = validateAuthForm(formData);

  if (!data) {
    redirect(
      buildRedirectPath("/auth/sign-up", {
        error: validationError,
      }),
    );
  }

  const supabase = await createSupabaseServerClient();
  const origin = await getOrigin();

  const { data: signUpData, error } = await supabase.auth.signUp({
    ...data,
    options: {
      emailRedirectTo: `${origin}/auth/confirm?next=/`,
    },
  });

  if (error) {
    redirect(
      buildRedirectPath("/auth/sign-up", {
        error: error.message,
        email: data.email,
      }),
    );
  }

  if (signUpData.session) {
    redirect("/");
  }

  redirect(
    buildRedirectPath("/auth/login", {
      message: "注册成功，请先检查邮箱并完成验证。",
      email: data.email,
    }),
  );
}

export async function signOut() {
  const supabase = await createSupabaseServerClient();

  await supabase.auth.signOut();

  redirect("/auth/login");
}
