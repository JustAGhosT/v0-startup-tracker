import { createClient } from "@/lib/supabase/server" // Updated import
import { redirect } from "next/navigation"
import { PageContainer } from "@/components/dashboard/page-container"
import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import { DeadlineReminders } from "@/components/calendar/deadline-reminders"

export default async function Dashboard() {
  const supabase = createClient() // Updated to use createClient
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session) {
    redirect("/login")
  }

  // Get user's teams
  const { data: teams } = await supabase
    .from("team_members")
    .select("team_id, teams(id, name)")
    .eq("user_id", session.user.id)

  // If user has no teams, redirect to team creation
  if (!teams || teams.length === 0) {
    redirect("/dashboard/teams/create")
  }

  // Get the first team's id
  const teamId = teams[0].team_id

  return (
    <PageContainer title="Dashboard" description="Overview of your startup program applications.">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="md:col-span-2">
          <DashboardOverview teamId={teamId} />
        </div>
        <div>
          <DeadlineReminders teamId={teamId} />
        </div>
      </div>
    </PageContainer>
  )
}
