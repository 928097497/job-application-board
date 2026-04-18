import { normalizeApplicationFilters, type ApplicationListFilters } from "@/lib/applications/filters";
import { mapApplicationRows } from "@/lib/applications/mapper";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Application, ApplicationFormValues } from "@/types/application";

type ApplicationsQueryResult = {
  applications: Application[];
  error: string | null;
};

type ApplicationQueryResult = {
  application: Application | null;
  error: string | null;
};

function mapApplicationsError(message: string, code?: string) {
  if (code === "42P01") {
    return "applications 表还没有创建，请先在 Supabase 中执行迁移 SQL。";
  }

  if (code === "42703") {
    return "applications 表缺少 user_id 字段，请执行最新的权限控制迁移 SQL。";
  }

  if (message.toLowerCase().includes("row-level security")) {
    return "applications 表当前没有可读权限，请检查 Supabase 的 RLS 策略。";
  }

  return "申请列表读取失败，请检查 Supabase 配置、表结构和访问权限。";
}

function mapApplicationMutationError(message: string, code?: string) {
  if (code === "42P01") {
    return "applications 表还没有创建，请先在 Supabase 中执行迁移 SQL。";
  }

  if (code === "42703") {
    return "applications 表缺少 user_id 字段，请执行最新的权限控制迁移 SQL。";
  }

  if (message.toLowerCase().includes("row-level security")) {
    return "applications 表当前没有对应数据权限，请检查 Supabase 的 RLS 策略，或确认这条记录属于当前登录用户。";
  }

  return "申请记录保存失败，请检查 Supabase 配置、表结构和访问权限。";
}

export async function getApplications(
  filters?: ApplicationListFilters,
): Promise<ApplicationsQueryResult> {
  const supabase = await createSupabaseServerClient();
  const normalizedFilters = normalizeApplicationFilters(filters);

  let query = supabase
    .from("applications")
    .select(
      "id, user_id, company_name, job_title, deadline, status, note, created_at, updated_at",
    )
    .order("deadline", { ascending: true })
    .order("created_at", { ascending: false });

  if (normalizedFilters.keyword) {
    const escapedKeyword = normalizedFilters.keyword.replaceAll(",", "\\,");
    query = query.or(
      `company_name.ilike.%${escapedKeyword}%,job_title.ilike.%${escapedKeyword}%`,
    );
  }

  if (normalizedFilters.status !== "all") {
    query = query.eq("status", normalizedFilters.status);
  }

  const { data, error } = await query;

  if (error) {
    return {
      applications: [],
      error: mapApplicationsError(error.message, error.code),
    };
  }

  return {
    applications: mapApplicationRows(data),
    error: null,
  };
}

export async function createApplication(values: ApplicationFormValues) {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("applications")
    .insert({
      company_name: values.companyName,
      job_title: values.jobTitle,
      deadline: values.deadline,
      status: values.status,
      note: values.note || null,
    })
    .select(
      "id, user_id, company_name, job_title, deadline, status, note, created_at, updated_at",
    )
    .single();

  if (error) {
    return {
      application: null,
      error: mapApplicationMutationError(error.message, error.code),
    };
  }

  return {
    application: mapApplicationRows([data])[0],
    error: null,
  };
}

export async function getApplicationById(id: string): Promise<ApplicationQueryResult> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("applications")
    .select(
      "id, user_id, company_name, job_title, deadline, status, note, created_at, updated_at",
    )
    .eq("id", id)
    .maybeSingle();

  if (error) {
    return {
      application: null,
      error: mapApplicationsError(error.message, error.code),
    };
  }

  if (!data) {
    return {
      application: null,
      error: "没有找到这条申请记录。",
    };
  }

  return {
    application: mapApplicationRows([data])[0],
    error: null,
  };
}

export async function updateApplication(
  id: string,
  values: ApplicationFormValues,
) {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("applications")
    .update({
      company_name: values.companyName,
      job_title: values.jobTitle,
      deadline: values.deadline,
      status: values.status,
      note: values.note || null,
    })
    .eq("id", id)
    .select(
      "id, user_id, company_name, job_title, deadline, status, note, created_at, updated_at",
    )
    .maybeSingle();

  if (error) {
    return {
      application: null,
      error: mapApplicationMutationError(error.message, error.code),
    };
  }

  if (!data) {
    return {
      application: null,
      error: "没有找到这条申请记录，无法更新。",
    };
  }

  return {
    application: mapApplicationRows([data])[0],
    error: null,
  };
}

export async function deleteApplication(id: string) {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("applications")
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) {
    return {
      deleted: false,
      error: mapApplicationMutationError(error.message, error.code),
    };
  }

  if (!data) {
    return {
      deleted: false,
      error: "没有找到这条申请记录，无法删除。",
    };
  }

  return {
    deleted: true,
    error: null,
  };
}
