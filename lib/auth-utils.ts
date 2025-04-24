import { cookies } from "next/headers"
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs"
import type { Database } from "./database.types"
import { MOCK_USER_ID } from "./mock-data"

// Helper to check if we're using mock data
const isMockMode = () => {
  return process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_USE_MOCK_DATA === "true"
}

export async function getServerSession() {
  // If we're in mock mode, return a mock session
  if (isMockMode()) {
    return {
      user: { id: MOCK_USER_ID },
    }
  }

  const supabase = createServerComponentClient<Database>({ cookies })

  try {
    const {
      data: { session },
    } = await supabase.auth.getSession()

    return session
  } catch (error) {
    console.error("Error getting server session:", error)
    return null
  }
}

export async function getServerUser() {
  const session = await getServerSession()
  return session?.user || null
}

export async function getUserProfile(userId: string) {
  if (!userId) return null

  // If we're in mock mode, return a mock profile
  if (isMockMode()) {
    return {
      id: userId,
      email: "user@example.com",
      full_name: "Mock User",
      avatar_url: null,
    }
  }

  const supabase = createServerComponentClient<Database>({ cookies })

  try {
    const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).single()

    if (error) {
      // Check if this is a rate limiting error
      if (error.message?.includes("Too Many")) {
        console.warn("Rate limiting detected when fetching user profile")

        // Return a minimal profile to avoid breaking the UI
        return {
          id: userId,
          email: "user@example.com",
          full_name: "User",
          avatar_url: null,
        }
      }

      throw error
    }

    return data
  } catch (error) {
    console.error("Error getting user profile:", error)
    return null
  }
}
