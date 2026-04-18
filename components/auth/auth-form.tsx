import Link from "next/link";

import { AuthSubmitButton } from "@/components/auth/auth-submit-button";

type AuthFormProps = {
  title: string;
  description: string;
  submitLabel: string;
  pendingLabel: string;
  action: (formData: FormData) => void | Promise<void>;
  defaultEmail?: string;
  errorMessage?: string;
  successMessage?: string;
  footerPrompt: string;
  footerHref: string;
  footerLabel: string;
};

export function AuthForm({
  title,
  description,
  submitLabel,
  pendingLabel,
  action,
  defaultEmail,
  errorMessage,
  successMessage,
  footerPrompt,
  footerHref,
  footerLabel,
}: AuthFormProps) {
  return (
    <div className="w-full max-w-md rounded-[28px] border border-black/8 bg-white/90 p-8 shadow-[0_24px_80px_rgba(22,34,66,0.14)] backdrop-blur">
      <div className="mb-8 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--brand-accent)]">
          Job Application Board
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--brand-ink)]">
          {title}
        </h1>
        <p className="text-sm leading-6 text-slate-600">{description}</p>
      </div>

      <form action={action} className="space-y-4">
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-sm font-medium text-[var(--brand-ink)]"
          >
            邮箱
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={defaultEmail}
            placeholder="you@example.com"
            className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[var(--brand-ink)] outline-none transition focus:border-[var(--brand-accent)] focus:bg-white"
            required
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="password"
            className="text-sm font-medium text-[var(--brand-ink)]"
          >
            密码
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="至少 6 位"
            className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[var(--brand-ink)] outline-none transition focus:border-[var(--brand-accent)] focus:bg-white"
            required
          />
        </div>

        {errorMessage ? (
          <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
            {errorMessage}
          </p>
        ) : null}

        {successMessage ? (
          <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
            {successMessage}
          </p>
        ) : null}

        <AuthSubmitButton pendingLabel={pendingLabel}>
          {submitLabel}
        </AuthSubmitButton>
      </form>

      <p className="mt-6 text-sm text-slate-600">
        {footerPrompt}{" "}
        <Link
          href={footerHref}
          className="font-semibold text-[var(--brand-accent)] transition hover:text-[var(--brand-ink)]"
        >
          {footerLabel}
        </Link>
      </p>
    </div>
  );
}
