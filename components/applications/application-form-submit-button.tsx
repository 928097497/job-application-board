"use client";

import { useFormStatus } from "react-dom";

export function ApplicationFormSubmitButton({
  children,
  pendingLabel,
}: {
  children: React.ReactNode;
  pendingLabel: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-disabled={pending}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[var(--brand-ink)] px-5 text-sm font-semibold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? (
        <span className="size-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
      ) : null}
      {pending ? pendingLabel : children}
    </button>
  );
}
