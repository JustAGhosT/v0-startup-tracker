import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { TeamInvite } from "@/components/teams/team-invite"

export default async function TeamInvitePage({
  params,
}: {
  params: { teamId: string }
}) {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Check if user is a member of the team
  const { data: teamMember } = await supabase
    .from("team_members")
    .select("role")
    .eq("team_id", params.teamId)
    .eq("user_id", user.id)
    .single()

  // If user is not a member or not an admin/owner, redirect
  if (!teamMember || (teamMember.role !== "owner" && teamMember.role !== "admin")) {
    redirect("/dashboard/teams")
  }

  // Get team details
  const { data: team } = await supabase.from("teams").select("*").eq("id", params.teamId).single()

  if (!team) {
    redirect("/dashboard/teams")
  }

  // Get team members
  const { data: members } = await supabase
    .from("team_members")
    .select("user_id, role, profiles(*)")
    .eq("team_id", params.teamId)

  return (
    <div className="container py-8 px-4">
      <h1 className="text-3xl font-bold mb-2">Invite Team Members</h1>
      <p className="text-muted-foreground mb-8">Invite collaborators to join {team.name}</p>
      <TeamInvite team={team} members={members || []} userRole={teamMember.role} />
    </div>
  )
}
