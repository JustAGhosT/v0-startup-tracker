import { PageContainer } from "@/components/dashboard/page-container"
import { ProgramsPage as ProgramsPageComponent } from "@/components/programs/programs-page"
import { getTeamPrograms, getUserTeams } from "@/lib/data-service"
import { getActiveTeamId, MOCK_USER_ID } from "@/lib/mock-data"

export default async function ProgramsPage() {
  // Mock user ID for testing
  const userId = MOCK_USER_ID

  // Get active team ID
  const teamId = getActiveTeamId()

  // Get teams and programs using our data service
  const { data: teams } = await getUserTeams(userId)
  const { data: programs } = await getTeamPrograms(teamId, userId)

  return (
    <PageContainer title="Programs" description="Manage and track all your startup program applications.">
      <ProgramsPageComponent initialPrograms={programs || []} teams={teams || []} initialTeamId={teamId} />
    </PageContainer>
  )
}
