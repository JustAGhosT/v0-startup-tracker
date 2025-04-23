import { createClient } from "@/lib/supabase/server"
import { ProgramDiscovery } from "@/components/programs/program-discovery"
import { redirect } from "next/navigation"

export default async function DiscoverPage() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Get user's teams
  const { data: teams } = await supabase.from("team_members").select("team_id, teams(*)").eq("user_id", user.id)

  // If user has no teams, redirect to team creation
  if (!teams || teams.length === 0) {
    redirect("/dashboard/teams/create")
  }

  return (
    <div className="container py-8 px-4">
      <h1 className="text-3xl font-bold mb-2">Discover Programs</h1>
      <p className="text-muted-foreground mb-8">Search for startup programs, accelerators, and resources using AI</p>
      <ProgramDiscovery teams={teams.map((t) => t.teams)} />
    </div>
  )
}
