import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { TeamsList } from "@/components/teams/teams-list"

export default async function TeamsPage() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Get user's teams with role information
  const { data: teamMembers } = await supabase
    .from("team_members")
    .select("team_id, role, teams(*)")
    .eq("user_id", user.id)

  return (
    <div className="container py-8 px-4">
      <h1 className="text-3xl font-bold mb-2">Teams</h1>
      <p className="text-muted-foreground mb-8">Manage your teams and collaborators</p>
      <TeamsList teamMembers={teamMembers || []} userId={user.id} />
    </div>
  )
}
