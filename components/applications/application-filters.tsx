import Link from "next/link";

import {
  APPLICATION_STATUSES,
  APPLICATION_STATUS_LABELS,
} from "@/lib/applications/constants";
import type { ApplicationStatus } from "@/types/application";

type ApplicationFiltersProps = {
  keyword?: string;
  status?: ApplicationStatus | "all";
};

export function ApplicationFilters({
  keyword = "",
  status = "all",
}: ApplicationFiltersProps) {
  const hasActiveFilters = Boolean(keyword.trim()) || status !== "all";

  return (
    <section className="rounded-[28px] border border-black/8 bg-[var(--panel)] p-5 shadow-[0_20px_70px_rgba(22,34,66,0.08)] backdrop-blur sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--brand-accent)]">
            Search & Filter
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--brand-ink)]">
            搜索与筛选
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            支持按公司名、岗位名搜索，也可以按申请状态筛选。
          </p>
        </div>

        {hasActiveFilters ? (
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-[var(--brand-ink)] transition hover:border-slate-400 hover:bg-slate-50"
          >
            清空筛选
          </Link>
        ) : null}
      </div>

      {hasActiveFilters ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {keyword.trim() ? (
            <span className="inline-flex items-center rounded-full bg-[var(--brand-accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--brand-ink)]">
              关键词：{keyword}
            </span>
          ) : null}
          {status !== "all" ? (
            <span className="inline-flex items-center rounded-full bg-[var(--brand-sky)] px-3 py-1 text-xs font-semibold text-[var(--brand-ink)]">
              状态：{APPLICATION_STATUS_LABELS[status]}
            </span>
          ) : null}
        </div>
      ) : null}

      <form className="mt-5 grid gap-4 md:grid-cols-[1.4fr_0.8fr_auto]">
        <div className="space-y-2">
          <label
            htmlFor="q"
            className="text-sm font-medium text-[var(--brand-ink)]"
          >
            关键词
          </label>
          <input
            id="q"
            name="q"
            type="text"
            defaultValue={keyword}
            placeholder="输入公司名或岗位名"
            className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[var(--brand-ink)] outline-none transition focus:border-[var(--brand-accent)] focus:bg-white"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="status"
            className="text-sm font-medium text-[var(--brand-ink)]"
          >
            状态
          </label>
          <select
            id="status"
            name="status"
            defaultValue={status}
            className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[var(--brand-ink)] outline-none transition focus:border-[var(--brand-accent)] focus:bg-white"
          >
            <option value="all">全部状态</option>
            {APPLICATION_STATUSES.map((item) => (
              <option key={item} value={item}>
                {APPLICATION_STATUS_LABELS[item]}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center self-end rounded-xl bg-[var(--brand-ink)] px-5 text-sm font-semibold text-white transition hover:bg-black"
        >
          应用筛选
        </button>
      </form>
    </section>
  );
}
