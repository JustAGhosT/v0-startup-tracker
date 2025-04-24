import type { StartupProgram } from "@/lib/types"

export interface SearchOptions {
  query: string
  filters?: {
    category?: string[]
    deadline?: "upcoming" | "past" | "none" | "all"
    fundingMin?: number
    fundingMax?: number
  }
}

export interface SearchResult {
  programs: StartupProgram[]
  provider: string
  timestamp: number
  query: string
  filters?: SearchOptions["filters"]
}

export interface SearchProvider {
  id: string
  name: string
  description: string
  icon: string
  isConfigured: () => Promise<boolean>
  search?: (options: SearchOptions) => Promise<StartupProgram[]>
}
