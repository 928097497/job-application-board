import Link from "next/link";

import { deleteApplicationAction } from "@/app/applications/actions";
import { DeleteApplicationButton } from "@/components/applications/delete-application-button";
import { DeadlineBadge } from "@/components/applications/deadline-badge";
import { StatusBadge } from "@/components/applications/status-badge";
import { formatDeadline } from "@/lib/utils/date";
import type { Application } from "@/types/application";

export function ApplicationCard({
  application,
}: {
  application: Application;
}) {
  const deleteAction = deleteApplicationAction.bind(null, application.id);

  return (
    <article className="group flex h-full flex-col rounded-[24px] border border-black/8 bg-[var(--panel-strong)] p-5 shadow-[0_20px_70px_rgba(22,34,66,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_24px_80px_rgba(22,34,66,0.12)]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--brand-accent)]">
            {application.companyName}
          </p>
          <h3 className="text-lg font-semibold tracking-tight text-[var(--brand-ink)] sm:text-xl">
            {application.jobTitle}
          </h3>
          <p className="text-xs text-slate-500">ID：{application.id.slice(0, 8)}</p>
        </div>
        <div className="flex flex-col items-start gap-2 sm:items-end">
          <StatusBadge status={application.status} />
          <div className="flex items-center gap-3">
            <Link
              href={`/applications/${application.id}/edit`}
              className="text-xs font-semibold text-[var(--brand-accent)] transition hover:text-[var(--brand-ink)]"
            >
              编辑
            </Link>
            <form action={deleteAction}>
              <DeleteApplicationButton />
            </form>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-4 rounded-2xl bg-slate-50/85 p-4">
        <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-start">
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
              截止日期
            </p>
            <p className="text-sm font-medium text-slate-700">
              {formatDeadline(application.deadline)}
            </p>
            <DeadlineBadge deadline={application.deadline} />
          </div>

          <div className="rounded-2xl bg-white px-3 py-2 text-left text-xs leading-6 text-slate-500 shadow-[inset_0_0_0_1px_rgba(148,163,184,0.12)] sm:max-w-[10rem] sm:text-right">
            最后更新时间
            <div className="font-medium text-slate-700">
              {new Date(application.updatedAt).toLocaleDateString("zh-CN")}
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white/85 px-4 py-3 text-sm leading-6 text-slate-600 shadow-[inset_0_0_0_1px_rgba(148,163,184,0.12)]">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
            备注
          </p>
          <p className="line-clamp-4">
            {application.note ? application.note : "当前没有备注，可在后续编辑模块中补充。"}
          </p>
        </div>
      </div>
    </article>
  );
}
