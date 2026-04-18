import { APPLICATION_STATUS_LABELS } from "@/lib/applications/constants";
import type { ApplicationStatus } from "@/types/application";

const STATUS_STYLES: Record<ApplicationStatus, string> = {
  todo: "bg-slate-100 text-slate-700 ring-slate-200",
  applied: "bg-sky-100 text-sky-700 ring-sky-200",
  written_test: "bg-amber-100 text-amber-700 ring-amber-200",
  interviewing: "bg-violet-100 text-violet-700 ring-violet-200",
  closed: "bg-zinc-200 text-zinc-700 ring-zinc-300",
};

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${STATUS_STYLES[status]}`}
    >
      {APPLICATION_STATUS_LABELS[status]}
    </span>
  );
}
