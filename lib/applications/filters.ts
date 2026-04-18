import { APPLICATION_STATUSES } from "@/lib/applications/constants";
import type { ApplicationStatus } from "@/types/application";

export type ApplicationListFilters = {
  keyword?: string;
  status?: ApplicationStatus | "all";
};

function isApplicationStatus(value: string): value is ApplicationStatus {
  return APPLICATION_STATUSES.includes(value as ApplicationStatus);
}

export function normalizeApplicationFilters(
  filters?: ApplicationListFilters | URLSearchParams,
): Required<ApplicationListFilters> {
  if (!filters) {
    return {
      keyword: "",
      status: "all",
    };
  }

  const keyword =
    filters instanceof URLSearchParams
      ? filters.get("q") ?? ""
      : filters.keyword ?? "";

  const rawStatus =
    filters instanceof URLSearchParams
      ? filters.get("status") ?? "all"
      : filters.status ?? "all";

  const status =
    rawStatus === "all"
      ? "all"
      : typeof rawStatus === "string" && isApplicationStatus(rawStatus)
        ? rawStatus
        : "all";

  return {
    keyword: keyword.trim(),
    status,
  };
}
