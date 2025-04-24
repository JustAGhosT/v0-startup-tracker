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
  estimatedFunding?: number | null
}

export interface StartupProgram {
  name: string
  provider: string
  description: string
  category: string
  benefits: string
  applicationUrl: string
  deadline: string | null
  estimatedFunding?: number | null
}

export interface SharedSearch {
  id: string
  team_id: string
  user_id: string
  query: string
  provider: string
  filters?: any
  results: StartupProgram[]
  created_at: string
  name?: string
  description?: string
}
