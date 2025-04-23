// This file should ONLY be imported in server components
// It should NEVER be imported in client components or pages directory

// DO NOT import next/headers at the top level
// Instead, import it inside the function where it's needed
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs"
import type { Database } from "../database.types"

// This function should only be used in server components within the app directory
export const createClient = () => {
  try {
    // Import cookies from next/headers only when the function is called
    // This prevents the import from being included in client bundles
    const { cookies } = require("next/headers")
    const cookieStore = cookies()
    return createServerComponentClient<Database>({ cookies: () => cookieStore })
  } catch (error) {
    console.error("Error creating server component client:", error)
    throw new Error(
      "createClient from lib/supabase/server can only be used in Server Components within the app directory.",
    )
  }
}

// DO NOT export any other functions that might import next/headers
