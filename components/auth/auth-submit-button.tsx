"use client";

import { useFormStatus } from "react-dom";

type AuthSubmitButtonProps = {
  pendingLabel: string;
  children: React.ReactNode;
};

export function AuthSubmitButton({
  pendingLabel,
  children,
}: AuthSubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      aria-disabled={pending}
      disabled={pending}
      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--brand-ink)] px-4 text-sm font-semibold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? (
        <span className="size-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
      ) : null}
      {pending ? pendingLabel : children}
    </button>
  );
}
