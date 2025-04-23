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

/**
 * Get teams for a user
 */
export async function getUserTeams(userId: string) {
  if (isMockMode(userId)) {
    try {
      const teams = await mockData.getMockTeams()
      return { data: teams, error: null }
    } catch (error) {
      console.error("Error getting mock teams:", error)
      return { data: null, error }
    }
  }

  try {
    // Import the appropriate Supabase client based on the execution context
    const { createClient } = await import("@/lib/supabase/client")
    const supabase = createClient()

    return await supabase.from("teams").select("*").order("name")
  } catch (error) {
    console.error("Error getting user teams:", error)
    return { data: null, error }
  }
}

/**
 * Get calendar events for a team
 */
export async function getCalendarEvents(teamId: string, userId: string) {
  if (isMockMode(userId)) {
    try {
      const events = await mockData.getMockCalendarEvents(teamId)
      return { data: events, error: null }
    } catch (error) {
      console.error("Error getting mock calendar events:", error)
      return { data: null, error }
    }
  }

  try {
    // Import the appropriate Supabase client based on the execution context
    const { createClient } = await import("@/lib/supabase/client")
    const supabase = createClient()

    const { data: programs, error } = await supabase
      .from("programs")
      .select("*")
      .eq("team_id", teamId)
      .not("deadline", "is", null)

    if (error) throw error

    // Convert programs to calendar events
    const calendarEvents =
      programs
        ?.filter((program) => program.deadline)
        .map((program) => {
          const deadlineDate = new Date(program.deadline as string)
          return {
            id: program.id,
            title: program.name,
            start: deadlineDate,
            end: deadlineDate,
            program,
            allDay: true,
          }
        }) || []

    return { data: calendarEvents, error: null }
  } catch (error) {
    console.error("Error getting calendar events:", error)
    return { data: null, error }
  }
}
