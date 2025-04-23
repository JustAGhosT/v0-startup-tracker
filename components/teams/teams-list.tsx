"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/ui/use-toast"
import type { Tables } from "@/lib/database.types"
import { Plus, Users, UserPlus } from "lucide-react"

interface TeamMember {
  team_id: string
  role: "owner" | "admin" | "member"
  teams: Tables<"teams">
}

interface TeamsListProps {
  teamMembers: TeamMember[]
  userId: string
}

export function TeamsList({ teamMembers, userId }: TeamsListProps) {
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  })
  const router = useRouter()
  const { toast } = useToast()
  const supabase = createClient()

  const handleCreateTeam = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsCreating(true)

    try {
      // Create the team
      const { data: team, error: teamError } = await supabase
        .from("teams")
        .insert({
          name: formData.name,
          description: formData.description,
        })
        .select()
        .single()

      if (teamError) {
        throw teamError
      }

      // Add the current user as the owner
      const { error: memberError } = await supabase.from("team_members").insert({
        team_id: team.id,
        user_id: userId,
        role: "owner",
      })

      if (memberError) {
        throw memberError
      }

      toast({
        title: "Team created",
        description: `${formData.name} has been created successfully.`,
      })

      setShowCreateDialog(false)
      setFormData({ name: "", description: "" })
      router.refresh()
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create team. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsCreating(false)
    }
  }

  const getRoleLabel = (role: string) => {
    switch (role) {
      case "owner":
        return "Owner"
      case "admin":
        return "Admin"
      case "member":
        return "Member"
      default:
        return "Unknown"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setShowCreateDialog(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Create Team
        </Button>
      </div>

      {teamMembers.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>No Teams</CardTitle>
            <CardDescription>You are not a member of any teams yet.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-center py-4">Create a team to start collaborating on startup program applications.</p>
          </CardContent>
          <CardFooter className="flex justify-center">
            <Button onClick={() => setShowCreateDialog(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create Your First Team
            </Button>
          </CardFooter>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member) => (
            <Card key={member.team_id}>
              <CardHeader>
                <CardTitle>{member.teams.name}</CardTitle>
                <CardDescription>Role: {getRoleLabel(member.role)}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {member.teams.description || "No description provided."}
                </p>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" asChild>
                  <Link href={`/dashboard/teams/${member.team_id}`}>
                    <Users className="mr-2 h-4 w-4" />
                    Manage Team
                  </Link>
                </Button>
                <Button asChild>
                  <Link href={`/dashboard/teams/${member.team_id}/invite`}>
                    <UserPlus className="mr-2 h-4 w-4" />
                    Invite Members
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Team</DialogTitle>
            <DialogDescription>Create a new team to collaborate on startup program applications.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateTeam}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Team Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter team name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Enter team description (optional)"
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setShowCreateDialog(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isCreating || !formData.name.trim()}>
                {isCreating ? "Creating..." : "Create Team"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
