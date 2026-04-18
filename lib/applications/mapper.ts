import type { Application, ApplicationStatus } from "@/types/application";

type ApplicationRow = {
  id: string;
  user_id?: string | null;
  company_name: string;
  job_title: string;
  deadline: string;
  status: ApplicationStatus;
  note: string | null;
  created_at: string;
  updated_at: string;
};

export function mapApplicationRow(row: ApplicationRow): Application {
  return {
    id: row.id,
    userId: row.user_id ?? undefined,
    companyName: row.company_name,
    jobTitle: row.job_title,
    deadline: row.deadline,
    status: row.status,
    note: row.note,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function mapApplicationRows(rows: ApplicationRow[]) {
  return rows.map(mapApplicationRow);
}
