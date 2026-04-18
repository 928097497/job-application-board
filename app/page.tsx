import Link from "next/link";
import { redirect } from "next/navigation";

import { signOut } from "@/app/auth/actions";
import { ApplicationFilters } from "@/components/applications/application-filters";
import { ApplicationList } from "@/components/applications/application-list";
import { APPLICATION_STATUS_LABELS } from "@/lib/applications/constants";
import { normalizeApplicationFilters } from "@/lib/applications/filters";
import { getApplications } from "@/lib/applications/queries";
import { getDeadlineStatus } from "@/lib/utils/date";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ApplicationStatus } from "@/types/application";

type SearchParams = Promise<{
  q?: string;
  status?: ApplicationStatus | "all";
}>;

export default async function Home({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const supabase = await createSupabaseServerClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const claims = claimsData?.claims;

  if (!claims) {
    redirect("/auth/login");
  }

  const email =
    typeof claims.email === "string" ? claims.email : "当前已登录用户";
  const userId =
    typeof claims.sub === "string" ? claims.sub : "未知用户";
  const rawSearchParams = await searchParams;
  const filters = normalizeApplicationFilters({
    keyword: rawSearchParams.q,
    status: rawSearchParams.status,
  });
  const hasFilters = Boolean(filters.keyword) || filters.status !== "all";
  const { applications, error } = await getApplications(filters);

  const statusSummary = Object.entries(APPLICATION_STATUS_LABELS).map(
    ([status, label]) => ({
      label,
      count: applications.filter((application) => application.status === status)
        .length,
    }),
  );

  const urgentCount = applications.filter(
    (application) => getDeadlineStatus(application.deadline) === "urgent",
  ).length;
  const expiredCount = applications.filter(
    (application) => getDeadlineStatus(application.deadline) === "expired",
  ).length;

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="overflow-hidden rounded-[32px] border border-black/8 bg-[var(--panel)] shadow-[0_24px_80px_rgba(22,34,66,0.12)] backdrop-blur">
          <div className="grid gap-6 p-5 sm:p-6 xl:grid-cols-[1.2fr_0.8fr]">
            <section className="rounded-[28px] bg-[linear-gradient(135deg,_rgba(19,32,51,0.96)_0%,_rgba(33,54,87,0.94)_100%)] p-6 text-white shadow-[0_24px_80px_rgba(22,34,66,0.18)] sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70">
                Job Application Board
              </p>
              <h1 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
                把求职进度整理成一张真正能用的行动面板
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/78">
                当前首页已经把登录、权限、列表、CRUD 和搜索筛选全部接到一起。你现在看到的每一条申请，都只属于当前登录用户。
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/applications/new"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-4 text-sm font-semibold text-[var(--brand-ink)] transition hover:bg-slate-100"
                >
                  新增申请
                </Link>
                <form action={signOut}>
                  <button
                    type="submit"
                    className="inline-flex h-11 items-center justify-center rounded-xl border border-white/14 bg-white/8 px-4 text-sm font-semibold text-white transition hover:bg-white/14"
                  >
                    退出登录
                  </button>
                </form>
              </div>
            </section>

            <section className="grid gap-4">
              <div className="rounded-[28px] bg-white/92 p-5 shadow-[0_20px_70px_rgba(22,34,66,0.1)]">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-accent)]">
                  当前身份
                </p>
                <p className="mt-3 break-all text-base font-semibold text-[var(--brand-ink)]">
                  {email}
                </p>
                <p className="mt-2 break-all text-xs leading-6 text-slate-500">
                  用户 ID：{userId}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
                <div className="rounded-[24px] bg-white/92 p-5 shadow-[0_20px_70px_rgba(22,34,66,0.08)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    总申请数
                  </p>
                  <p className="mt-3 text-3xl font-semibold tracking-tight text-[var(--brand-ink)]">
                    {applications.length}
                  </p>
                </div>
                <div className="rounded-[24px] bg-[linear-gradient(135deg,_#fff7e9_0%,_#fff2d7_100%)] p-5 shadow-[0_20px_70px_rgba(22,34,66,0.08)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600/70">
                    即将截止
                  </p>
                  <p className="mt-3 text-3xl font-semibold tracking-tight text-amber-700">
                    {urgentCount}
                  </p>
                </div>
                <div className="rounded-[24px] bg-[linear-gradient(135deg,_#fff0ef_0%,_#ffe4e1_100%)] p-5 shadow-[0_20px_70px_rgba(22,34,66,0.08)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-500/70">
                    已截止
                  </p>
                  <p className="mt-3 text-3xl font-semibold tracking-tight text-rose-700">
                    {expiredCount}
                  </p>
                </div>
              </div>
            </section>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {statusSummary.map((item) => (
            <div
              key={item.label}
              className="rounded-[24px] border border-black/8 bg-[var(--panel)] p-5 shadow-[0_20px_70px_rgba(22,34,66,0.06)] backdrop-blur"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                状态分布
              </p>
              <div className="mt-4 flex items-end justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-[var(--brand-ink)]">{item.label}</p>
                  <p className="mt-1 text-sm text-slate-500">当前筛选结果内统计</p>
                </div>
                <span className="text-3xl font-semibold tracking-tight text-[var(--brand-ink)]">
                  {item.count}
                </span>
              </div>
            </div>
          ))}
        </section>

        <ApplicationFilters keyword={filters.keyword} status={filters.status} />

        <section className="grid gap-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--brand-accent)]">
                Applications
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--brand-ink)]">
                {hasFilters ? "筛选结果" : "申请列表"}
              </h2>
            </div>
            {hasFilters ? (
              <p className="text-sm leading-6 text-slate-500">
                当前条件：{filters.keyword ? `关键词“${filters.keyword}”` : "无关键词"}
                {filters.status !== "all"
                  ? `，状态“${APPLICATION_STATUS_LABELS[filters.status]}”`
                  : "，全部状态"}
              </p>
            ) : null}
          </div>

          <ApplicationList
            applications={applications}
            error={error}
            hasFilters={hasFilters}
          />
        </section>
      </div>
    </main>
  );
}
