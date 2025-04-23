import { createClient } from "@/lib/supabase/client"
import { isMockMode } from "@/lib/mock-data"
import * as mockData from "@/lib/mock-data"
import type { Tables } from "./database.types"

/**
 * Data Service
 *
 * This service provides a unified interface for accessing data,
 * whether it's from the real database or mock data.
 */

// Initialize Supabase client
const supabase = createClient()

/**
 * Get user profile
 */
export async function getUserProfile(userId: string) {
  if (isMockMode(userId)) {
    return { data: await mockData.getMockUserProfile(), error: null }
  }

  return await supabase.from("profiles").select("*").eq("id", userId).single()
}

/**
 * Get user teams
 */
export async function getUserTeams(userId: string) {
  if (isMockMode(userId)) {
    return { data: await mockData.getMockTeamMembers(), error: null }
  }

  return await supabase.from("team_members").select("team_id, role, teams(*)").eq("user_id", userId)
}

/**
 * Get team programs
 */
export async function getTeamPrograms(teamId: string, userId: string) {
  if (isMockMode(userId)) {
    return { data: await mockData.getMockPrograms(teamId), error: null }
  }

  return await supabase
    .from("programs")
    .select("*")
    .eq("team_id", teamId)
    .order("deadline", { ascending: true, nullsLast: true })
}

/**
 * Get user notifications
 */
export async function getUserNotifications(userId: string, limit = 5) {
  if (isMockMode(userId)) {
    const notifications = await mockData.getMockNotifications()
    return { data: notifications.slice(0, limit), error: null }
  }

  return await supabase.from("program_activities").select("*").order("created_at", { ascending: false }).limit(limit)
}

/**
 * Get upcoming deadlines
 */
export async function getUpcomingDeadlines(teamId: string, userId: string) {
  if (isMockMode(userId)) {
    return { data: await mockData.getMockUpcomingDeadlines(teamId), error: null }
  }

  const today = new Date().toISOString()
  return await supabase
    .from("programs")
    .select("*")
    .eq("team_id", teamId)
    .gt("deadline", today)
    .order("deadline", { ascending: true })
    .limit(3)
}

/**
 * Create a new program
 */
export async function createProgram(program: Partial<Tables<"programs">>, userId: string) {
  if (isMockMode(userId)) {
    // Get existing programs
    const programs = await mockData.getMockPrograms(program.team_id!)

    // Create new program with UUID
    const newProgram = {
      ...program,
      id: crypto.randomUUID(),
      created_by: userId,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    } as Tables<"programs">

    // Add to programs and save to local storage
    programs.push(newProgram)
    mockData.storeMockData(`programs-${program.team_id}`, programs)

    return { data: newProgram, error: null }
  }

  return await supabase
    .from("programs")
    .insert({
      ...program,
      created_by: userId,
    })
    .select()
    .single()
}

/**
 * Update a program
 */
export async function updateProgram(programId: string, updates: Partial<Tables<"programs">>, userId: string) {
  if (isMockMode(userId)) {
    // Get existing programs
    const programs = await mockData.getMockPrograms(updates.team_id!)

    // Find and update the program
    const updatedPrograms = programs.map((program) => {
      if (program.id === programId) {
        return {
          ...program,
          ...updates,
          updated_at: new Date().toISOString(),
        }
      }
      return program
    })

    // Save to local storage
    mockData.storeMockData(`programs-${updates.team_id}`, updatedPrograms)

    // Return the updated program
    const updatedProgram = updatedPrograms.find((p) => p.id === programId)
    return { data: updatedProgram, error: null }
  }

  return await supabase
    .from("programs")
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq("id", programId)
    .select()
    .single()
}

/**
 * Delete a program
 */
export async function deleteProgram(programId: string, teamId: string, userId: string) {
  if (isMockMode(userId)) {
    // Get existing programs
    const programs = await mockData.getMockPrograms(teamId)

    // Filter out the program to delete
    const updatedPrograms = programs.filter((program) => program.id !== programId)

    // Save to local storage
    mockData.storeMockData(`programs-${teamId}`, updatedPrograms)

    return { error: null }
  }

  return await supabase.from("programs").delete().eq("id", programId)
}
