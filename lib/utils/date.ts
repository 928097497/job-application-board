import type { DeadlineStatus } from "@/types/application";

const DAY_IN_MS = 24 * 60 * 60 * 1000;

function toUtcDate(value: Date) {
  return Date.UTC(value.getFullYear(), value.getMonth(), value.getDate());
}

export function parseDateOnly(value: string) {
  const [year, month, day] = value.split("-").map(Number);

  if (!year || !month || !day) {
    return null;
  }

  return new Date(Date.UTC(year, month - 1, day));
}

export function formatDeadline(value: string) {
  const date = parseDateOnly(value);

  if (!date) {
    return value;
  }

  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function getDaysUntilDeadline(value: string, referenceDate = new Date()) {
  const deadlineDate = parseDateOnly(value);

  if (!deadlineDate) {
    return null;
  }

  const today = toUtcDate(referenceDate);
  const deadline = toUtcDate(deadlineDate);

  return Math.round((deadline - today) / DAY_IN_MS);
}

export function getDeadlineStatus(value: string): DeadlineStatus {
  const days = getDaysUntilDeadline(value);

  if (days === null) {
    return "normal";
  }

  if (days < 0) {
    return "expired";
  }

  if (days <= 3) {
    return "urgent";
  }

  return "normal";
}

export function getDeadlineHint(value: string) {
  const days = getDaysUntilDeadline(value);

  if (days === null) {
    return "截止日期格式异常";
  }

  if (days < 0) {
    return `已截止 ${Math.abs(days)} 天`;
  }

  if (days === 0) {
    return "今天截止";
  }

  if (days === 1) {
    return "明天截止";
  }

  return `${days} 天后截止`;
}
