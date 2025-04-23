import { redirect } from "next/navigation"
import { TeamInvite } from "@/components/teams/team-invite"
import { getMockTeams, MOCK_USER_ID } from "@/lib/mock-data"

export default async function TeamInvitePage({
  params,
}: {
  params: { teamId: string }
}) {
  // For testing, use mock data
  const teams = await getMockTeams()
  const team = teams.find((t) => t.id === params.teamId)

  if (!team) {
    redirect("/dashboard/teams")
  }

  // Mock team members
  const members = [
    {
      user_id: MOCK_USER_ID,
      role: "owner" as const,
      profiles: {
        id: MOCK_USER_ID,
        email: "test@example.com",
        full_name: "Test User",
        avatar_url: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    },
  ]

  return (
    <div className="container py-8 px-4">
      <h1 className="text-3xl font-bold mb-2">Invite Team Members</h1>
      <p className="text-muted-foreground mb-8">Invite collaborators to join {team.name}</p>
      <TeamInvite team={team} members={members} userRole="owner" />
    </div>
  )
}
