import { redirect } from "next/navigation";

import { createApplicationAction } from "@/app/applications/actions";
import { ApplicationForm } from "@/components/applications/application-form";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ApplicationFormValues } from "@/types/application";

type SearchParams = Promise<
  Partial<ApplicationFormValues> & {
    error?: string;
  }
>;

export default async function NewApplicationPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const supabase = await createSupabaseServerClient();
  const { data: claimsData } = await supabase.auth.getClaims();

  if (!claimsData?.claims) {
    redirect("/auth/login");
  }

  const params = await searchParams;

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <ApplicationForm
          action={createApplicationAction}
          errorMessage={params.error}
          initialValues={params}
        />

        <section className="rounded-[30px] bg-[linear-gradient(135deg,_rgba(19,32,51,0.96)_0%,_rgba(33,54,87,0.94)_100%)] p-8 text-white shadow-[0_24px_80px_rgba(22,34,66,0.18)]">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
            Form Module
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight">
            先把申请录进去，列表页才会真正开始有价值。
          </h2>
          <div className="mt-6 grid gap-4 text-sm leading-7 text-white/76">
            <p>
              当前版本聚焦 MVP，表单只收集公司名称、岗位名称、截止日期、当前状态和备注，正好覆盖最核心的申请闭环。
            </p>
            <p>
              保存成功后会直接回到首页列表。你插入的记录会按截止日期排序，并自动显示“正常 / 即将截止 / 已截止”标签。
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[24px] border border-white/10 bg-white/8 p-4">
              <p className="text-sm font-semibold text-white">表单体验</p>
              <p className="mt-2 text-sm leading-7 text-white/72">
                现在字段按信息层级分组，移动端也能更稳定地完成录入，不会一口气看到一整屏输入框。
              </p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/8 p-4">
              <p className="text-sm font-semibold text-white">加载反馈</p>
              <p className="mt-2 text-sm leading-7 text-white/72">
                提交按钮会显示加载状态，底部操作栏会固定在视口内，减少长表单来回滚动。
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
