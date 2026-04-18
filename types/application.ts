import type {
  APPLICATION_STATUSES,
  DEADLINE_STATUSES,
} from "@/lib/applications/constants";

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export type DeadlineStatus = (typeof DEADLINE_STATUSES)[number];

export type Application = {
  id: string;
  userId?: string;
  companyName: string;
  jobTitle: string;
  deadline: string;
  status: ApplicationStatus;
  note: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ApplicationFormValues = {
  companyName: string;
  jobTitle: string;
  deadline: string;
  status: ApplicationStatus;
  note: string;
};

export type ApplicationInsert = Omit<
  Application,
  "id" | "createdAt" | "updatedAt"
>;

export type ApplicationUpdate = Partial<ApplicationFormValues>;
