import { DEADLINE_STATUS_LABELS } from "@/lib/applications/constants";
import { getDeadlineHint, getDeadlineStatus } from "@/lib/utils/date";

const DEADLINE_STYLES = {
  normal: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  urgent: "bg-amber-50 text-amber-700 ring-amber-200",
  expired: "bg-rose-50 text-rose-700 ring-rose-200",
};

export function DeadlineBadge({ deadline }: { deadline: string }) {
  const status = getDeadlineStatus(deadline);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${DEADLINE_STYLES[status]}`}
      >
        {DEADLINE_STATUS_LABELS[status]}
      </span>
      <span className="text-xs text-slate-500">{getDeadlineHint(deadline)}</span>
    </div>
  );
}
