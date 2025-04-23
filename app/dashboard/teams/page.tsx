import { TeamsList } from "@/components/teams/teams-list"
import { getMockTeamMembers, MOCK_USER_ID } from "@/lib/mock-data"

export default async function TeamsPage() {
  // For testing, use mock data
  const teamMembers = await getMockTeamMembers()
  const userId = MOCK_USER_ID

  return (
    <div className="container py-8 px-4">
      <h1 className="text-3xl font-bold mb-2">Teams</h1>
      <p className="text-muted-foreground mb-8">Manage your teams and collaborators</p>
      <TeamsList teamMembers={teamMembers} userId={userId} />
    </div>
  )
}
