import { redirect } from "next/navigation";

import { signUp } from "@/app/auth/actions";
import { AuthForm } from "@/components/auth/auth-form";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type SearchParams = Promise<{
  error?: string;
  message?: string;
  email?: string;
}>;

export default async function SignUpPage({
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
    <main className="grid min-h-screen bg-[radial-gradient(circle_at_bottom_right,_rgba(93,174,255,0.2),_transparent_24%),linear-gradient(180deg,_#eef3fb_0%,_#f7f4ec_100%)] px-6 py-10 lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
      <section className="flex items-center justify-center px-0 py-6 lg:px-8">
        <AuthForm
          title="创建账号"
          description="注册后就可以把你的求职申请记录和后续看板数据绑定到同一个身份下。"
          submitLabel="注册"
          pendingLabel="注册中..."
          action={signUp}
          defaultEmail={params.email}
          errorMessage={params.error}
          successMessage={params.message}
          footerPrompt="已经有账号？"
          footerHref="/auth/login"
          footerLabel="返回登录"
        />
      </section>

      <section className="hidden flex-col justify-between rounded-[32px] bg-white/75 p-10 text-[var(--brand-ink)] shadow-[0_24px_80px_rgba(22,34,66,0.12)] lg:flex">
        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--brand-accent)]">
            注册说明
          </p>
          <h2 className="max-w-lg text-5xl font-semibold leading-tight tracking-tight">
            先建账号，再接后面的申请数据和权限。
          </h2>
          <p className="max-w-md text-base leading-7 text-slate-600">
            如果你的 Supabase 项目开启了邮箱确认，注册后需要先去邮箱点确认链接，完成后才能登录。
          </p>
        </div>

        <div className="space-y-4 text-sm text-slate-600">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            确认链接会走 `/auth/confirm`，由服务端完成 OTP 校验并建立会话。
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            如果项目关闭了邮箱确认，注册成功后会直接进入首页。
          </div>
        </div>
      </section>
    </main>
  );
}
