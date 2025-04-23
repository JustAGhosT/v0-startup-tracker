import { createServerComponentClient } from "@supabase/auth-helpers-nextjs"
import { cookies } from "next/headers"
import type { Database } from "../database.types"

// This function should only be used in server components
export const getSupabaseServer = () => {
  // Check if we're in a server component environment
  try {
    const cookieStore = cookies()
    return createServerComponentClient<Database>({ cookies: () => cookieStore })
  } catch (error) {
    console.error("Error creating server component client:", error)
    throw new Error(
      "getSupabaseServer can only be used in Server Components within the app directory. For client components, use getSupabaseClient from lib/supabase/client.ts",
    )
  }
}

// Export createClient as a named export for compatibility
export const createClient = () => {
  return getSupabaseServer()
}
