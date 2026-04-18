import Link from "next/link";

import { ApplicationCard } from "@/components/applications/application-card";
import type { Application } from "@/types/application";

export function ApplicationList({
  applications,
  error,
  hasFilters = false,
}: {
  applications: Application[];
  error: string | null;
  hasFilters?: boolean;
}) {
  if (error) {
    return (
      <div className="rounded-[28px] border border-rose-200 bg-gradient-to-br from-rose-50 to-white p-6 text-sm leading-7 text-rose-700 shadow-[0_20px_70px_rgba(22,34,66,0.05)]">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-500">
          Error State
        </p>
        <p className="mt-3 text-xl font-semibold text-rose-800">申请列表读取失败</p>
        <p className="mt-3">{error}</p>
        <div className="mt-5">
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-xl border border-rose-200 bg-white px-4 text-sm font-semibold text-rose-700 transition hover:bg-rose-50"
          >
            返回首页重试
          </Link>
        </div>
      </div>
    );
  }

  if (applications.length === 0) {
    return (
      <div className="rounded-[28px] border border-dashed border-slate-300 bg-[var(--panel)] p-8 text-center shadow-[0_20px_70px_rgba(22,34,66,0.06)]">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--brand-accent)]">
          Empty State
        </p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--brand-ink)]">
          {hasFilters ? "没有匹配的申请记录" : "申请列表还是空的"}
        </h3>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">
          {hasFilters
            ? "说明筛选已经生效，但当前条件下没有命中的结果。你可以调整关键词或状态条件，或者直接清空筛选。"
            : "说明列表页已经跑通，但数据库里还没有申请记录。下一步接新增申请模块后，这里就会展示真实数据。"}
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {hasFilters ? (
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-[var(--brand-ink)] transition hover:border-slate-400 hover:bg-slate-50"
            >
              清空筛选
            </Link>
          ) : null}
          <Link
            href="/applications/new"
            className="inline-flex h-10 items-center justify-center rounded-xl bg-[var(--brand-ink)] px-4 text-sm font-semibold text-white transition hover:bg-black"
          >
            新增第一条申请
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
      {applications.map((application) => (
        <ApplicationCard key={application.id} application={application} />
      ))}
    </div>
  );
}
