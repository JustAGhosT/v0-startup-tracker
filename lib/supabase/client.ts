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

// Add a helper function to check if we're being rate limited
export const checkRateLimiting = async () => {
  try {
    const client = getSupabaseClient()
    const { error } = await client.from("profiles").select("id").limit(1)
    return !error || !error.message.includes("Too many requests")
  } catch (error) {
    console.error("Error checking rate limiting:", error)
    return false
  }
}
