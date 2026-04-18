"use client";

import { useFormStatus } from "react-dom";

type DeleteApplicationButtonProps = {
  children?: React.ReactNode;
  pendingLabel?: string;
  variant?: "inline" | "danger";
};

export function DeleteApplicationButton({
  children = "删除",
  pendingLabel = "删除中...",
  variant = "inline",
}: DeleteApplicationButtonProps) {
  const { pending } = useFormStatus();

  const className =
    variant === "danger"
      ? "inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-5 text-sm font-semibold text-rose-700 transition hover:border-rose-300 hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-70"
      : "inline-flex items-center gap-1 text-xs font-semibold text-rose-600 transition hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-70";

  return (
    <button
      type="submit"
      disabled={pending}
      aria-disabled={pending}
      onClick={(event) => {
        if (pending) {
          return;
        }

        const confirmed = window.confirm("确认删除这条申请记录吗？此操作无法撤销。");

        if (!confirmed) {
          event.preventDefault();
        }
      }}
      className={className}
    >
      {pending ? (
        <span className="size-3.5 animate-spin rounded-full border-2 border-current/30 border-t-current" />
      ) : null}
      {pending ? pendingLabel : children}
    </button>
  );
}
