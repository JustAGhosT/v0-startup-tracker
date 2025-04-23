import { createClient } from "@/lib/supabase/server"
import { PageContainer } from "@/components/dashboard/page-container"
import { ProgramsPage as ProgramsPageComponent } from "@/components/programs/programs-page"

export default async function ProgramsPage() {
  const supabase = createClient()

  // Comment out authentication check for testing
  /*
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session) {
    redirect("/login")
  }
  */

  // Mock user ID for testing
  const mockUserId = "test-user-id"

  // Mock data for testing
  const mockPrograms = [
    {
      id: "1",
      name: "Test Program 1",
      provider: "Test Provider",
      description: "Test description",
      category: "CLOUD_CREDITS",
      benefits: "Test benefits",
      application_url: "https://example.com",
      deadline: new Date().toISOString(),
      status: "IN_PROGRESS",
      team_id: "team-1",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      created_by: mockUserId,
      notes: "Test notes",
    },
    {
      id: "2",
      name: "Test Program 2",
      provider: "Test Provider 2",
      description: "Test description 2",
      category: "ACCELERATOR",
      benefits: "Test benefits 2",
      application_url: "https://example.com",
      deadline: new Date().toISOString(),
      status: "ACCEPTED",
      team_id: "team-1",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      created_by: mockUserId,
      notes: "Test notes 2",
    },
  ]

  const mockTeams = [
    {
      id: "team-1",
      name: "Test Team 1",
      description: "Test description",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "team-2",
      name: "Test Team 2",
      description: "Test description 2",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ]

  return (
    <PageContainer title="Programs" description="Manage and track all your startup program applications.">
      <ProgramsPageComponent initialPrograms={mockPrograms} teams={mockTeams} initialTeamId="team-1" />
    </PageContainer>
  )
}
