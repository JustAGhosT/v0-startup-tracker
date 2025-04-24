import { v4 as uuidv4 } from "uuid"
import { addDays, subDays } from "date-fns"
import type { Tables } from "./database.types"
import { retrieveMockData, storeMockData, simulateNetworkDelay } from "./mock-config"

// Constants for mock mode
export const MOCK_USER_ID = "test-user-id"
export const MOCK_TEAM_IDS = {
  TEAM_1: "team-1",
  TEAM_2: "team-2",
}

// Helper to check if we're using mock data
export function isMockMode(userId?: string): boolean {
  // If mock mode is explicitly enabled via environment variable, use that
  if (process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_USE_MOCK_DATA === "true") {
    return true
  }

  // Otherwise, fall back to checking the user ID
  return userId === MOCK_USER_ID
}

/**
 * Generate a mock user profile
 */
export async function getMockUserProfile(): Promise<Tables<"profiles">> {
  // Simulate network delay for a more realistic experience
  await simulateNetworkDelay()

  // Try to get from local storage first
  const storedProfile = retrieveMockData<Tables<"profiles">>("userProfile", null)

  if (storedProfile) {
    return storedProfile
  }

  // Otherwise, create a default profile
  const defaultProfile = {
    id: MOCK_USER_ID,
    email: "test@example.com",
    full_name: "Test User",
    avatar_url: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  // Store in local storage for future use
  storeMockData("userProfile", defaultProfile)

  return defaultProfile
}

/**
 * Generate mock teams
 */
export async function getMockTeams(): Promise<Tables<"teams">[]> {
  // Simulate network delay
  await simulateNetworkDelay()

  // Try to get from local storage first
  const storedTeams = retrieveMockData<Tables<"teams">[]>("teams", null)

  if (storedTeams && storedTeams.length > 0) {
    return storedTeams
  }

  // Otherwise, create default teams
  const defaultTeams = [
    {
      id: MOCK_TEAM_IDS.TEAM_1,
      name: "Test Team 1",
      description: "A test team for development",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: MOCK_TEAM_IDS.TEAM_2,
      name: "Test Team 2",
      description: "Another test team for development",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ]

  // Store in local storage for future use
  storeMockData("teams", defaultTeams)

  return defaultTeams
}

/**
 * Generate mock team members
 */
export async function getMockTeamMembers(): Promise<
  Array<{
    team_id: string
    role: string
    teams: Tables<"teams">
  }>
> {
  // Simulate network delay
  await simulateNetworkDelay()

  // Try to get from local storage first
  const storedMembers = retrieveMockData<
    Array<{
      team_id: string
      role: string
      teams: Tables<"teams">
    }>
  >("teamMembers", null)

  if (storedMembers && storedMembers.length > 0) {
    return storedMembers
  }

  // Otherwise, create default team members
  const teams = await getMockTeams()
  const defaultMembers = teams.map((team) => ({
    team_id: team.id,
    role: team.id === MOCK_TEAM_IDS.TEAM_1 ? "owner" : "member",
    teams: team,
  }))

  // Store in local storage for future use
  storeMockData("teamMembers", defaultMembers)

  return defaultMembers
}

/**
 * Generate mock programs for a specific team
 */
export async function getMockPrograms(teamId: string): Promise<Tables<"programs">[]> {
  // Simulate network delay
  await simulateNetworkDelay()

  // Try to get from local storage first
  const storedPrograms = retrieveMockData<Tables<"programs">[]>(`programs-${teamId}`, null)

  if (storedPrograms && storedPrograms.length > 0) {
    return storedPrograms
  }

  // Otherwise, create default programs
  const today = new Date()
  const defaultPrograms = [
    {
      id: uuidv4(),
      team_id: teamId,
      name: "AWS Startup Program",
      provider: "Amazon Web Services",
      description: "Cloud credits and technical support for startups",
      category: "CLOUD_CREDITS",
      benefits: "$100,000 in AWS credits",
      application_url: "https://aws.amazon.com/startups/",
      deadline: addDays(today, 7).toISOString(), // 7 days from now
      status: "IN_PROGRESS",
      notes: "Need to complete application form",
      created_by: MOCK_USER_ID,
      created_at: subDays(today, 5).toISOString(),
      updated_at: subDays(today, 2).toISOString(),
    },
    {
      id: uuidv4(),
      team_id: teamId,
      name: "Y Combinator",
      provider: "Y Combinator",
      description: "Startup accelerator program",
      category: "ACCELERATOR",
      benefits: "Funding, mentorship, and network",
      application_url: "https://www.ycombinator.com/apply/",
      deadline: addDays(today, 30).toISOString(), // 30 days from now
      status: "NOT_STARTED",
      notes: "Need to prepare pitch deck",
      created_by: MOCK_USER_ID,
      created_at: subDays(today, 10).toISOString(),
      updated_at: subDays(today, 10).toISOString(),
    },
    {
      id: uuidv4(),
      team_id: teamId,
      name: "Google Cloud for Startups",
      provider: "Google Cloud",
      description: "Cloud credits for startups",
      category: "CLOUD_CREDITS",
      benefits: "$100,000 in Google Cloud credits",
      application_url: "https://cloud.google.com/startup",
      deadline: addDays(today, 14).toISOString(), // 14 days from now
      status: "SUBMITTED",
      notes: "Application submitted on " + subDays(today, 3).toLocaleDateString(),
      created_by: MOCK_USER_ID,
      created_at: subDays(today, 15).toISOString(),
      updated_at: subDays(today, 3).toISOString(),
    },
    {
      id: uuidv4(),
      team_id: teamId,
      name: "Microsoft for Startups",
      provider: "Microsoft",
      description: "Azure credits and technical support",
      category: "CLOUD_CREDITS",
      benefits: "$150,000 in Azure credits",
      application_url: "https://startups.microsoft.com/",
      deadline: subDays(today, 30).toISOString(), // 30 days ago
      status: "ACCEPTED",
      notes: "Received credits on " + subDays(today, 15).toLocaleDateString(),
      created_by: MOCK_USER_ID,
      created_at: subDays(today, 60).toISOString(),
      updated_at: subDays(today, 15).toISOString(),
    },
    {
      id: uuidv4(),
      team_id: teamId,
      name: "Techstars",
      provider: "Techstars",
      description: "Startup accelerator and mentorship program",
      category: "ACCELERATOR",
      benefits: "Funding, mentorship, and network",
      application_url: "https://www.techstars.com/",
      deadline: addDays(today, 45).toISOString(), // 45 days from now
      status: "NOT_STARTED",
      notes: "Need to research which program is the best fit",
      created_by: MOCK_USER_ID,
      created_at: subDays(today, 2).toISOString(),
      updated_at: subDays(today, 2).toISOString(),
    },
    {
      id: uuidv4(),
      team_id: teamId,
      name: "Stripe Atlas",
      provider: "Stripe",
      description: "Startup incorporation and banking",
      category: "GRANT",
      benefits: "Incorporation, banking, and tax services",
      application_url: "https://stripe.com/atlas",
      deadline: null, // No deadline
      status: "ACCEPTED",
      notes: "Incorporated through Atlas on " + subDays(today, 90).toLocaleDateString(),
      created_by: MOCK_USER_ID,
      created_at: subDays(today, 100).toISOString(),
      updated_at: subDays(today, 90).toISOString(),
    },
  ]

  // Store in local storage for future use
  storeMockData(`programs-${teamId}`, defaultPrograms)

  return defaultPrograms
}

/**
 * Generate mock notifications/activities
 */
export async function getMockNotifications(): Promise<
  Array<{
    id: string
    action: string
    details: any
    created_at: string
  }>
> {
  // Simulate network delay
  await simulateNetworkDelay()

  // Try to get from local storage first
  const storedNotifications = retrieveMockData<
    Array<{
      id: string
      action: string
      details: any
      created_at: string
    }>
  >("notifications", null)

  if (storedNotifications && storedNotifications.length > 0) {
    return storedNotifications
  }

  // Otherwise, create default notifications
  const today = new Date()
  const defaultNotifications = [
    {
      id: uuidv4(),
      action: "Program Deadline Approaching",
      details: { program: { name: "AWS Startup Program" } },
      created_at: today.toISOString(),
    },
    {
      id: uuidv4(),
      action: "Application Status Updated",
      details: { program: { name: "Google Cloud for Startups" } },
      created_at: subDays(today, 1).toISOString(),
    },
    {
      id: uuidv4(),
      action: "New Program Added",
      details: { program: { name: "Techstars" } },
      created_at: subDays(today, 2).toISOString(),
    },
    {
      id: uuidv4(),
      action: "Team Member Invited",
      details: { user: { name: "Jane Doe" } },
      created_at: subDays(today, 5).toISOString(),
    },
    {
      id: uuidv4(),
      action: "Application Accepted",
      details: { program: { name: "Microsoft for Startups" } },
      created_at: subDays(today, 15).toISOString(),
    },
  ]

  // Store in local storage for future use
  storeMockData("notifications", defaultNotifications)

  return defaultNotifications
}

/**
 * Get upcoming deadlines for a team
 */
export async function getMockUpcomingDeadlines(teamId: string): Promise<Tables<"programs">[]> {
  const today = new Date()
  const programs = await getMockPrograms(teamId)

  return programs
    .filter((program) => program.deadline && new Date(program.deadline) > today)
    .sort((a, b) => new Date(a.deadline!).getTime() - new Date(b.deadline!).getTime())
    .slice(0, 3)
}

/**
 * Generate calendar events from programs
 */
export async function getMockCalendarEvents(teamId: string) {
  const programs = await getMockPrograms(teamId)

  return programs
    .filter((program) => program.deadline)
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
    })
}

/**
 * Helper function to get active team ID from localStorage or use default
 */
export function getActiveTeamId(): string {
  if (typeof window !== "undefined") {
    const savedTeamId = localStorage.getItem("activeTeamId")
    if (savedTeamId && (savedTeamId === MOCK_TEAM_IDS.TEAM_1 || savedTeamId === MOCK_TEAM_IDS.TEAM_2)) {
      return savedTeamId
    }
  }
  return MOCK_TEAM_IDS.TEAM_1
}

/**
 * Set active team ID in localStorage
 */
export function setActiveTeamId(teamId: string): void {
  if (typeof window !== "undefined") {
    localStorage.setItem("activeTeamId", teamId)
  }
}

/**
 * Initialize mock data in local storage
 * This should be called when the app starts or when mock data is reset
 */
export async function initializeMockData(): Promise<void> {
  // Initialize all mock data entities
  await getMockUserProfile()
  await getMockTeams()
  await getMockTeamMembers()
  await getMockPrograms(MOCK_TEAM_IDS.TEAM_1)
  await getMockPrograms(MOCK_TEAM_IDS.TEAM_2)
  await getMockNotifications()

  console.log("Mock data initialized in local storage")
}

// Listen for reset events
if (typeof window !== "undefined") {
  window.addEventListener("reset-mock-data", () => {
    initializeMockData()
  })
}
