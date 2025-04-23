import { PageContainer } from "@/components/dashboard/page-container"
import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import { DeadlineReminders } from "@/components/calendar/deadline-reminders"
import { getTeamPrograms, getUserProfile } from "@/lib/data-service"
import { getActiveTeamId } from "@/lib/mock-data"

export default async function Dashboard() {
  // Mock user ID for testing
  const userId = "test-user-id"

  // Get active team ID - this is safe to call on the server since it has a fallback
  const teamId = getActiveTeamId()

  // Get user profile
  const { data: userProfile } = await getUserProfile(userId)

  // Get team programs
  const { data: programs } = await getTeamPrograms(teamId, userId)

  // Mock team data (in a real app, you'd fetch this from the database)
  const team = {
    id: teamId,
    name: "Test Team",
    description: "This is a test team for development",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  return (
    <PageContainer title="Dashboard" description="Overview of your startup program applications.">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="md:col-span-2">
          <DashboardOverview programs={programs || []} team={team} />
        </div>
        <div>
          <DeadlineReminders teamId={teamId} userId={userId} />
        </div>
      </div>
    </PageContainer>
  )
}
