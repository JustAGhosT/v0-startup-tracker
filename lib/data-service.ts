import { isMockMode } from "@/lib/mock-data"
import * as mockData from "@/lib/mock-data"

/**
 * Data Service
 *
 * This service provides a unified interface for accessing data,
 * whether it's from the real database or mock data.
 */

/**
 * Get user profile
 */
export async function getUserProfile(userId: string) {
  if (isMockMode(userId)) {
    try {
      const profile = await mockData.getMockUserProfile()
      return { data: profile, error: null }
    } catch (error) {
      console.error("Error getting mock user profile:", error)
      return { data: null, error }
    }
  }

  try {
    // Import the appropriate Supabase client based on the execution context
    // This ensures that next/headers is only imported in server components
    const { createClient } = await import("@/lib/supabase/client")
    const supabase = createClient()

    return await supabase.from("profiles").select("*").eq("id", userId).single()
  } catch (error) {
    console.error("Error getting user profile:", error)
    return { data: null, error }
  }
}

/**
 * Get team programs
 */
export async function getTeamPrograms(teamId: string, userId: string) {
  if (isMockMode(userId)) {
    try {
      const programs = await mockData.getMockPrograms(teamId)
      return { data: programs, error: null }
    } catch (error) {
      console.error("Error getting mock programs:", error)
      return { data: null, error }
    }
  }

  try {
    // Import the appropriate Supabase client based on the execution context
    const { createClient } = await import("@/lib/supabase/client")
    const supabase = createClient()

    return await supabase
      .from("programs")
      .select("*")
      .eq("team_id", teamId)
      .order("deadline", { ascending: true, nullsLast: true })
  } catch (error) {
    console.error("Error getting team programs:", error)
    return { data: null, error }
  }
}

/**
 * Get upcoming deadlines for a team
 */
export async function getUpcomingDeadlines(teamId: string, userId: string) {
  if (isMockMode(userId)) {
    try {
      const upcomingDeadlines = await mockData.getMockUpcomingDeadlines(teamId)
      return { data: upcomingDeadlines, error: null }
    } catch (error) {
      console.error("Error getting mock upcoming deadlines:", error)
      return { data: null, error }
    }
  }

  try {
    // Import the appropriate Supabase client based on the execution context
    const { createClient } = await import("@/lib/supabase/client")
    const supabase = createClient()

    const today = new Date().toISOString()
    return await supabase
      .from("programs")
      .select("*")
      .eq("team_id", teamId)
      .gt("deadline", today)
      .order("deadline", { ascending: true })
      .limit(3)
  } catch (error) {
    console.error("Error getting upcoming deadlines:", error)
    return { data: null, error }
  }
}
