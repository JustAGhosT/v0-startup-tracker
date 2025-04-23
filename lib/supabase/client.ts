"use client"

import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"
import type { Database } from "../database.types"

// Create a singleton instance of the Supabase client for client components
let supabaseClient: ReturnType<typeof createClientComponentClient<Database>>

export const getSupabaseClient = () => {
  if (!supabaseClient) {
    supabaseClient = createClientComponentClient<Database>()
  }
  return supabaseClient
}

// Export createClient as a named export for compatibility
export const createClient = () => {
  return getSupabaseClient()
}
