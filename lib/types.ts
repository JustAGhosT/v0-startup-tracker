export type ProgramCategory = "CLOUD_CREDITS" | "ACCELERATOR" | "INCUBATOR" | "GRANT" | "VENTURE"

export type ApplicationStatus = "NOT_STARTED" | "IN_PROGRESS" | "SUBMITTED" | "ACCEPTED" | "REJECTED"

export interface Program {
  id: string
  name: string
  provider: string
  description: string
  category: ProgramCategory
  benefits: string
  applicationUrl: string
  deadline: string
  status: ApplicationStatus
  notes: string
}
