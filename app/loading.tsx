function LoadingCard() {
  return (
    <div className="overflow-hidden rounded-[24px] border border-black/6 bg-white/75 p-5 shadow-[0_20px_60px_rgba(22,34,66,0.06)]">
      <div className="h-3 w-20 animate-pulse rounded-full bg-slate-200" />
      <div className="mt-4 h-6 w-40 animate-pulse rounded-full bg-slate-200" />
      <div className="mt-6 h-20 animate-pulse rounded-2xl bg-slate-100" />
    </div>
  );
}

export default function Loading() {
  return (
    <main className="min-h-screen px-6 py-8 lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div className="rounded-[30px] border border-black/8 bg-white/70 p-6 shadow-[0_24px_80px_rgba(22,34,66,0.08)]">
          <div className="h-3 w-28 animate-pulse rounded-full bg-slate-200" />
          <div className="mt-4 h-9 w-72 animate-pulse rounded-full bg-slate-200" />
          <div className="mt-4 h-4 w-96 max-w-full animate-pulse rounded-full bg-slate-100" />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <LoadingCard />
          <LoadingCard />
          <LoadingCard />
        </div>

        <div className="rounded-[28px] border border-black/8 bg-white/75 p-5 shadow-[0_20px_70px_rgba(22,34,66,0.06)]">
          <div className="grid gap-4 md:grid-cols-[1.4fr_0.8fr_auto]">
            <div className="h-11 animate-pulse rounded-xl bg-slate-100" />
            <div className="h-11 animate-pulse rounded-xl bg-slate-100" />
            <div className="h-11 animate-pulse rounded-xl bg-slate-200" />
          </div>
        </div>

        <div className="grid gap-4">
          <LoadingCard />
          <LoadingCard />
          <LoadingCard />
        </div>
      </div>
    </main>
  );
}
