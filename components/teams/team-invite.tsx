"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/components/ui/use-toast"
import type { Tables } from "@/lib/database.types"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { UserPlus, Mail, Trash2 } from "lucide-react"

interface TeamMember {
  user_id: string
  role: "owner" | "admin" | "member"
  profiles: Tables<"profiles">
}

interface TeamInviteProps {
  team: Tables<"teams">
  members: TeamMember[]
  userRole: "owner" | "admin" | "member"
}

export function TeamInvite({ team, members, userRole }: TeamInviteProps) {
  const [email, setEmail] = useState("")
  const [role, setRole] = useState<"admin" | "member">("member")
  const [isInviting, setIsInviting] = useState(false)
  const router = useRouter()
  const { toast } = useToast()
  const supabase = createClient()

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsInviting(true)

    try {
      // Check if user exists
      const { data: existingUser } = await supabase.from("profiles").select("id").eq("email", email).single()

      if (!existingUser) {
        throw new Error("User not found. Please ensure the email is registered.")
      }

      // Check if user is already a member
      const { data: existingMember } = await supabase
        .from("team_members")
        .select("id")
        .eq("team_id", team.id)
        .eq("user_id", existingUser.id)
        .single()

      if (existingMember) {
        throw new Error("User is already a member of this team.")
      }

      // Add user to team
      const { error } = await supabase.from("team_members").insert({
        team_id: team.id,
        user_id: existingUser.id,
        role,
      })

      if (error) {
        throw error
      }

      toast({
        title: "User invited",
        description: `${email} has been added to the team.`,
      })

      setEmail("")
      router.refresh()
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to invite user. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsInviting(false)
    }
  }

  const handleRemoveMember = async (userId: string) => {
    try {
      // Check if trying to remove owner
      const isOwner = members.some((m) => m.user_id === userId && m.role === "owner")

      if (isOwner) {
        throw new Error("Cannot remove the team owner.")
      }

      // Check if current user has permission
      if (userRole !== "owner" && userRole !== "admin") {
        throw new Error("You do not have permission to remove team members.")
      }

      const { error } = await supabase.from("team_members").delete().eq("team_id", team.id).eq("user_id", userId)

      if (error) {
        throw error
      }

      toast({
        title: "Member removed",
        description: "The team member has been removed.",
      })

      router.refresh()
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to remove member. Please try again.",
        variant: "destructive",
      })
    }
  }

  const getInitials = (name: string | null) => {
    if (!name) return "??"
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2)
  }

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "owner":
        return <Badge className="bg-purple-500">Owner</Badge>
      case "admin":
        return <Badge className="bg-blue-500">Admin</Badge>
      case "member":
        return <Badge>Member</Badge>
      default:
        return <Badge>Unknown</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Invite New Member</CardTitle>
          <CardDescription>Invite a user to join your team by email</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleInvite} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Label htmlFor="email" className="sr-only">
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter email address"
                  className="pl-9"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <Label htmlFor="role" className="sr-only">
                Role
              </Label>
              <Select value={role} onValueChange={(value: "admin" | "member") => setRole(value)}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  {userRole === "owner" && <SelectItem value="admin">Admin</SelectItem>}
                  <SelectItem value="member">Member</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" disabled={isInviting || !email.trim()}>
              <UserPlus className="mr-2 h-4 w-4" />
              {isInviting ? "Inviting..." : "Invite"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Team Members</CardTitle>
          <CardDescription>Manage members of {team.name}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {members.map((member) => (
              <div key={member.user_id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={member.profiles.avatar_url || undefined} />
                    <AvatarFallback>{getInitials(member.profiles.full_name)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{member.profiles.full_name || member.profiles.email}</p>
                    <p className="text-sm text-muted-foreground">{member.profiles.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {getRoleBadge(member.role)}
                  {(userRole === "owner" || (userRole === "admin" && member.role === "member")) &&
                    member.role !== "owner" && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveMember(member.user_id)}
                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Remove member</span>
                      </Button>
                    )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
