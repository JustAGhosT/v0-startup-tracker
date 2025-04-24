import { CreateProgramForm } from "@/components/programs/create-program-form"
import { getMockTeams, MOCK_USER_ID } from "@/lib/mock-data"
import { getServerSession } from "@/lib/auth-utils"

// Helper to check if we're using mock data
const isMockMode = () => {
  return process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_USE_MOCK_DATA === "true"
}

export default async function CreateProgramPage() {
  // Get user ID - either from session or mock
  let userId = MOCK_USER_ID
  let teams = []

  if (isMockMode()) {
    // Use mock data
    teams = await getMockTeams()
  } else {
    // Get real session and teams
    const session = await getServerSession()
    userId = session?.user.id || MOCK_USER_ID

    // Here you would fetch real teams from the database
    // For now, we'll use mock teams as a fallback
    teams = await getMockTeams()
  }

  return (
    <div className="container py-8 px-4">
      <h1 className="text-3xl font-bold mb-2">Add New Program</h1>
      <p className="text-muted-foreground mb-8">Track a new startup program or application</p>
      <CreateProgramForm teams={teams} userId={userId} />
    </div>
  )
}
