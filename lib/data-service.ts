import { createClient } from "@/lib/supabase/server"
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

  // For server components, use the server-side Supabase client
  if (typeof window === "undefined") {
    const supabase = createClient()
    return await supabase.from("profiles").select("*").eq("id", userId).single()
  }

  // For client components, use the client-side Supabase client
  const { createClient: createClientSide } = await import("@/lib/supabase/client")
  const supabase = createClientSide()
  return await supabase.from("profiles").select("*").eq("id", userId).single()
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

  // For server components, use the server-side Supabase client
  if (typeof window === "undefined") {
    const supabase = createClient()
    return await supabase
      .from("programs")
      .select("*")
      .eq("team_id", teamId)
      .order("deadline", { ascending: true, nullsLast: true })
  }

  // For client components, use the client-side Supabase client
  const { createClient: createClientSide } = await import("@/lib/supabase/client")
  const supabase = createClientSide()
  return await supabase
    .from("programs")
    .select("*")
    .eq("team_id", teamId)
    .order("deadline", { ascending: true, nullsLast: true })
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

  // For server components, use the server-side Supabase client
  if (typeof window === "undefined") {
    const supabase = createClient()
    const today = new Date().toISOString()
    return await supabase
      .from("programs")
      .select("*")
      .eq("team_id", teamId)
      .gt("deadline", today)
      .order("deadline", { ascending: true })
      .limit(3)
  }

  // For client components, use the client-side Supabase client
  const { createClient: createClientSide } = await import("@/lib/supabase/client")
  const supabase = createClientSide()
  const today = new Date().toISOString()
  return await supabase
    .from("programs")
    .select("*")
    .eq("team_id", teamId)
    .gt("deadline", today)
    .order("deadline", { ascending: true })
    .limit(3)
}
