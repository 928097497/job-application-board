import { redirect } from "next/navigation";

import { AuthForm } from "@/components/auth/auth-form";
import { login } from "@/app/auth/actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type SearchParams = Promise<{
  error?: string;
  message?: string;
  email?: string;
}>;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const supabase = await createSupabaseServerClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const claims = claimsData?.claims;

  if (claims) {
    redirect("/");
  }

  const params = await searchParams;

  return (
    <main className="grid min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(244,173,92,0.24),_transparent_28%),linear-gradient(180deg,_#f7f4ec_0%,_#eef3fb_100%)] px-6 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
      <section className="hidden flex-col justify-between rounded-[32px] bg-[var(--brand-ink)] p-10 text-white lg:flex">
        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-white/70">
            登录模块
          </p>
          <h2 className="max-w-lg text-5xl font-semibold leading-tight tracking-tight">
            把求职进度和身份认证先稳稳接上。
          </h2>
          <p className="max-w-md text-base leading-7 text-white/72">
            当前模块使用 Supabase Auth 邮箱密码登录，适合先把求职看板做成可登录、可扩展的标准 Web 应用。
          </p>
        </div>

        <div className="grid gap-4 text-sm text-white/80">
          <div className="rounded-2xl border border-white/10 bg-white/8 p-4">
            登录成功后会写入 Cookie，会话可在服务端页面中直接读取。
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/8 p-4">
            页面刷新时由 `proxy.ts` 负责更新认证状态，后续加权限控制会顺很多。
          </div>
        </div>
      </section>

      <section className="flex items-center justify-center px-0 py-6 lg:px-8">
        <AuthForm
          title="登录你的求职看板"
          description="输入邮箱和密码进入系统。首次使用的话，先注册一个账号。"
          submitLabel="登录"
          pendingLabel="登录中..."
          action={login}
          defaultEmail={params.email}
          errorMessage={params.error}
          successMessage={params.message}
          footerPrompt="还没有账号？"
          footerHref="/auth/sign-up"
          footerLabel="去注册"
        />
      </section>
    </main>
  );
}
