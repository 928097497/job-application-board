export const APPLICATION_STATUSES = [
  "todo",
  "applied",
  "written_test",
  "interviewing",
  "closed",
] as const;

export const APPLICATION_STATUS_LABELS = {
  todo: "待投递",
  applied: "已投递",
  written_test: "笔试中",
  interviewing: "面试中",
  closed: "已结束",
} as const;

export const DEADLINE_STATUSES = ["normal", "urgent", "expired"] as const;

export const DEADLINE_STATUS_LABELS = {
  normal: "正常",
  urgent: "即将截止",
  expired: "已截止",
} as const;

export const DEFAULT_APPLICATION_STATUS = "todo";
