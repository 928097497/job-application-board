import { notFound, redirect } from "next/navigation";

import {
  deleteApplicationAction,
  updateApplicationAction,
} from "@/app/applications/actions";
import { ApplicationForm } from "@/components/applications/application-form";
import { DeleteApplicationButton } from "@/components/applications/delete-application-button";
import { getApplicationById } from "@/lib/applications/queries";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ApplicationFormValues } from "@/types/application";

type SearchParams = Promise<
  Partial<ApplicationFormValues> & {
    error?: string;
  }
>;

export default async function EditApplicationPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: SearchParams;
}) {
  const supabase = await createSupabaseServerClient();
  const { data: claimsData } = await supabase.auth.getClaims();

  if (!claimsData?.claims) {
    redirect("/auth/login");
  }

  const { id } = await params;
  const { application, error } = await getApplicationById(id);

  if (!application) {
    if (error === "没有找到这条申请记录。") {
      notFound();
    }

    return (
      <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl rounded-[30px] border border-rose-200 bg-rose-50 p-8 text-rose-700 shadow-[0_24px_80px_rgba(22,34,66,0.12)]">
          <p className="text-lg font-semibold">申请记录读取失败</p>
          <p className="mt-3 text-sm leading-7">{error ?? "未知错误"}</p>
        </div>
      </main>
    );
  }

  const query = await searchParams;
  const initialValues: ApplicationFormValues = {
    companyName: query.companyName ?? application.companyName,
    jobTitle: query.jobTitle ?? application.jobTitle,
    deadline: query.deadline ?? application.deadline,
    status: query.status ?? application.status,
    note: query.note ?? (application.note ?? ""),
  };

  const boundAction = updateApplicationAction.bind(null, id);
  const boundDeleteAction = deleteApplicationAction.bind(null, id);

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <ApplicationForm
          action={boundAction}
          errorMessage={query.error}
          initialValues={initialValues}
          mode="edit"
        />

        <section className="rounded-[30px] bg-[linear-gradient(135deg,_rgba(19,32,51,0.96)_0%,_rgba(33,54,87,0.94)_100%)] p-8 text-white shadow-[0_24px_80px_rgba(22,34,66,0.18)]">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
            Edit Module
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight">
            直接在同一张表单里修改申请信息，不再拆第二套交互。
          </h2>
          <div className="mt-6 grid gap-4 text-sm leading-7 text-white/76">
            <p>
              当前这条记录来自 <span className="font-semibold text-white">{application.companyName}</span>，
              岗位是 <span className="font-semibold text-white">{application.jobTitle}</span>。
            </p>
            <p>
              保存成功后会回到首页列表。更新后的状态、截止日期和备注会立刻反映在卡片和概览区域里。
            </p>
          </div>

          <div className="mt-8 rounded-[24px] border border-white/10 bg-white/6 p-5">
            <p className="text-sm font-semibold text-white">危险操作</p>
            <p className="mt-2 text-sm leading-7 text-white/72">
              如果这条申请记录已经不需要保留，可以直接删除。删除后会返回首页，且当前记录不会再出现在列表里。
            </p>
            <form action={boundDeleteAction} className="mt-5">
              <DeleteApplicationButton variant="danger">
                删除这条申请
              </DeleteApplicationButton>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
