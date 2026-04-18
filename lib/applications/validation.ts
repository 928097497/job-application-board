import {
  APPLICATION_STATUSES,
  DEFAULT_APPLICATION_STATUS,
} from "@/lib/applications/constants";
import { parseDateOnly } from "@/lib/utils/date";
import type { ApplicationFormValues, ApplicationStatus } from "@/types/application";

type RawApplicationInput = {
  companyName?: unknown;
  jobTitle?: unknown;
  deadline?: unknown;
  status?: unknown;
  note?: unknown;
};

function isApplicationStatus(value: string): value is ApplicationStatus {
  return APPLICATION_STATUSES.includes(value as ApplicationStatus);
}

function normalizeApplicationInput(input: RawApplicationInput) {
  return {
    companyName:
      typeof input.companyName === "string" ? input.companyName.trim() : "",
    jobTitle: typeof input.jobTitle === "string" ? input.jobTitle.trim() : "",
    deadline: typeof input.deadline === "string" ? input.deadline.trim() : "",
    status:
      typeof input.status === "string" ? input.status : DEFAULT_APPLICATION_STATUS,
    note: typeof input.note === "string" ? input.note.trim() : "",
  };
}

function validateNormalizedInput(input: ReturnType<typeof normalizeApplicationInput>) {
  if (!input.companyName) {
    return { data: null, error: "公司名称不能为空。" };
  }

  if (!input.jobTitle) {
    return { data: null, error: "岗位名称不能为空。" };
  }

  if (!input.deadline) {
    return { data: null, error: "请选择截止日期。" };
  }

  if (!parseDateOnly(input.deadline)) {
    return { data: null, error: "截止日期格式不正确。" };
  }

  if (!isApplicationStatus(input.status)) {
    return { data: null, error: "申请状态无效。" };
  }

  const data: ApplicationFormValues = {
    companyName: input.companyName,
    jobTitle: input.jobTitle,
    deadline: input.deadline,
    status: input.status,
    note: input.note,
  };

  return { data, error: null };
}

export function getApplicationFormDefaults(input?: Partial<ApplicationFormValues>) {
  return {
    companyName: input?.companyName ?? "",
    jobTitle: input?.jobTitle ?? "",
    deadline: input?.deadline ?? "",
    status: input?.status ?? DEFAULT_APPLICATION_STATUS,
    note: input?.note ?? "",
  };
}

export function validateApplicationFormData(formData: FormData) {
  const normalized = normalizeApplicationInput({
    companyName: formData.get("companyName"),
    jobTitle: formData.get("jobTitle"),
    deadline: formData.get("deadline"),
    status: formData.get("status"),
    note: formData.get("note"),
  });

  return validateNormalizedInput(normalized);
}

export function validateApplicationPayload(input: RawApplicationInput) {
  const normalized = normalizeApplicationInput(input);

  return validateNormalizedInput(normalized);
}
