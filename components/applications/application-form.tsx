import Link from "next/link";

import { ApplicationFormSubmitButton } from "@/components/applications/application-form-submit-button";
import {
  APPLICATION_STATUSES,
  APPLICATION_STATUS_LABELS,
} from "@/lib/applications/constants";
import {
  getApplicationFormDefaults,
} from "@/lib/applications/validation";
import type { ApplicationFormValues } from "@/types/application";

type ApplicationFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  errorMessage?: string;
  initialValues?: Partial<ApplicationFormValues>;
  mode?: "create" | "edit";
};

export function ApplicationForm({
  action,
  errorMessage,
  initialValues,
  mode = "create",
}: ApplicationFormProps) {
  const defaults = getApplicationFormDefaults(initialValues);
  const isEditMode = mode === "edit";

  return (
    <div className="w-full rounded-[30px] border border-black/8 bg-[var(--panel-strong)] p-6 shadow-[0_24px_80px_rgba(22,34,66,0.12)] backdrop-blur sm:p-8">
      <div className="mb-8 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--brand-accent)]">
          {isEditMode ? "Edit Application" : "New Application"}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--brand-ink)]">
          {isEditMode ? "编辑申请记录" : "新增申请记录"}
        </h1>
        <p className="max-w-2xl text-sm leading-7 text-slate-600">
          {isEditMode
            ? "在这里修改公司、岗位、截止日期、状态和备注。保存成功后会返回列表页，并展示最新内容。"
            : "先把公司、岗位、截止日期和当前状态记录下来。第一版只做核心信息录入，保证列表页能持续展示真实数据。"}
        </p>
      </div>

      <form action={action} className="grid gap-6">
        <div className="rounded-[24px] border border-slate-200/80 bg-white/80 p-4 sm:p-5">
          <div className="mb-4">
            <p className="text-sm font-semibold text-[var(--brand-ink)]">基础信息</p>
            <p className="mt-1 text-xs leading-6 text-slate-500">
              先确认公司和岗位名称，后面的列表、搜索和筛选都会依赖这两个字段。
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="companyName"
                className="text-sm font-medium text-[var(--brand-ink)]"
              >
                公司名称
              </label>
              <input
                id="companyName"
                name="companyName"
                type="text"
                defaultValue={defaults.companyName}
                placeholder="例如：美团"
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[var(--brand-ink)] outline-none transition focus:border-[var(--brand-accent)] focus:bg-white"
                required
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="jobTitle"
                className="text-sm font-medium text-[var(--brand-ink)]"
              >
                岗位名称
              </label>
              <input
                id="jobTitle"
                name="jobTitle"
                type="text"
                defaultValue={defaults.jobTitle}
                placeholder="例如：产品经理实习生"
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[var(--brand-ink)] outline-none transition focus:border-[var(--brand-accent)] focus:bg-white"
                required
              />
            </div>
          </div>
        </div>

        <div className="rounded-[24px] border border-slate-200/80 bg-white/80 p-4 sm:p-5">
          <div className="mb-4">
            <p className="text-sm font-semibold text-[var(--brand-ink)]">进度与时间</p>
            <p className="mt-1 text-xs leading-6 text-slate-500">
              截止日期会影响首页的优先级提示，状态会影响筛选和统计卡片。
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="deadline"
                className="text-sm font-medium text-[var(--brand-ink)]"
              >
                截止日期
              </label>
              <input
                id="deadline"
                name="deadline"
                type="date"
                defaultValue={defaults.deadline}
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[var(--brand-ink)] outline-none transition focus:border-[var(--brand-accent)] focus:bg-white"
                required
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="status"
                className="text-sm font-medium text-[var(--brand-ink)]"
              >
                当前状态
              </label>
              <select
                id="status"
                name="status"
                defaultValue={defaults.status}
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[var(--brand-ink)] outline-none transition focus:border-[var(--brand-accent)] focus:bg-white"
              >
                {APPLICATION_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {APPLICATION_STATUS_LABELS[status]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="rounded-[24px] border border-slate-200/80 bg-white/80 p-4 sm:p-5">
          <div className="mb-4">
            <p className="text-sm font-semibold text-[var(--brand-ink)]">补充备注</p>
            <p className="mt-1 text-xs leading-6 text-slate-500">
              建议记录投递渠道、材料要求、面试提醒等信息，方便后续回看。
            </p>
          </div>
          <div className="space-y-2">
            <label
              htmlFor="note"
              className="text-sm font-medium text-[var(--brand-ink)]"
            >
              备注
            </label>
            <textarea
              id="note"
              name="note"
              rows={5}
              defaultValue={defaults.note}
              placeholder="例如：官网投递，需要补作品集；一面时间待定。"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm leading-6 text-[var(--brand-ink)] outline-none transition focus:border-[var(--brand-accent)] focus:bg-white"
            />
          </div>
        </div>

        {errorMessage ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            <p className="font-semibold">保存失败</p>
            <p className="mt-1 leading-6">{errorMessage}</p>
          </div>
        ) : null}

        <div className="sticky bottom-4 rounded-[24px] border border-black/8 bg-white/90 p-3 shadow-[0_20px_60px_rgba(22,34,66,0.12)] backdrop-blur">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">
              {isEditMode
                ? "修改后会直接返回列表页。"
                : "保存后会自动跳回列表页。"}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-[var(--brand-ink)] transition hover:border-slate-400 hover:bg-slate-50"
              >
                返回列表
              </Link>
              <ApplicationFormSubmitButton pendingLabel="保存中...">
                {isEditMode ? "保存修改" : "保存申请"}
              </ApplicationFormSubmitButton>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
