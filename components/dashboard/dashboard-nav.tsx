"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client" // Updated import
import type { Team } from "@/lib/database.types"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { useToast } from "@/components/ui/use-toast"
import {
  Activity,
  BarChart4,
  Calendar,
  ChevronDown,
  Home,
  LayoutDashboard,
  LogOut,
  Plus,
  Search,
  Settings,
  Users,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"

interface DashboardNavProps {
  userId: string
  userTeams?: Array<{ id?: string; name?: string }>
}

export function DashboardNav({ userId, userTeams = [] }: DashboardNavProps) {
  const [teams, setTeams] = useState<Team[]>([])
  const [activeTeam, setActiveTeam] = useState<string | null>(null)
  const [userProfile, setUserProfile] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const pathname = usePathname()
  const router = useRouter()
  const { toast } = useToast()
  const supabase = createClient() // Updated to use createClient

  useEffect(() => {
    async function loadUserData() {
      try {
        setIsLoading(true)

        // Load user profile
        const { data: profileData, error: profileError } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", userId)
          .single()

        if (profileError) throw profileError
        setUserProfile(profileData)

        // Load teams if not provided
        if (userTeams.length === 0) {
          const { data: teamData, error: teamError } = await supabase.from("teams").select("*").order("name")

          if (teamError) throw teamError
          setTeams(teamData || [])
        } else {
          setTeams(userTeams.filter((team) => team.id) as Team[])
        }

        // Set active team from localStorage or use first team
        const savedTeamId = localStorage.getItem("activeTeamId")
        if (savedTeamId && teams.some((team) => team.id === savedTeamId)) {
          setActiveTeam(savedTeamId)
        } else if (teams.length > 0 && teams[0].id) {
          setActiveTeam(teams[0].id)
          localStorage.setItem("activeTeamId", teams[0].id)
        }
      } catch (error) {
        console.error("Error loading user data:", error)
        toast({
          title: "Error",
          description: "Failed to load user data. Please try again.",
          variant: "destructive",
        })
      } finally {
        setIsLoading(false)
      }
    }

    loadUserData()
  }, [supabase, toast, userId, userTeams])

  const handleTeamChange = (teamId: string) => {
    setActiveTeam(teamId)
    localStorage.setItem("activeTeamId", teamId)
    // Optionally refresh data or redirect
  }

  async function handleSignOut() {
    try {
      await supabase.auth.signOut()
      router.push("/")
    } catch (error) {
      console.error("Error signing out:", error)
      toast({
        title: "Error",
        description: "Failed to sign out. Please try again.",
        variant: "destructive",
      })
    }
  }

  // Check if path starts with the given route
  const isRouteActive = (route: string) => {
    return pathname === route || pathname.startsWith(`${route}/`)
  }

  return (
    <>
      <SidebarHeader className="flex flex-col gap-2 px-4 py-2">
        <div className="flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2">
            <LayoutDashboard className="h-6 w-6 text-primary" />
            <span className="font-bold">Program Tracker</span>
          </Link>
        </div>

        {/* Team Selector */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-full justify-between" disabled={isLoading || teams.length === 0}>
              {isLoading ? (
                <Skeleton className="h-4 w-[100px]" />
              ) : (
                teams.find((team) => team.id === activeTeam)?.name || "Select Team"
              )}
              <ChevronDown className="ml-2 h-4 w-4 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="start">
            <DropdownMenuLabel>Your Teams</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {teams.map((team) => (
              <DropdownMenuItem
                key={team.id}
                onClick={() => team.id && handleTeamChange(team.id)}
                className={activeTeam === team.id ? "bg-muted" : ""}
              >
                {team.name}
                {activeTeam === team.id && (
                  <Badge variant="outline" className="ml-auto">
                    Active
                  </Badge>
                )}
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/dashboard/teams/create">
                <Plus className="mr-2 h-4 w-4" />
                Create New Team
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarHeader>

      <SidebarSeparator />

      {/* Main Navigation */}
      <SidebarGroup>
        <SidebarGroupLabel>Navigation</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname === "/dashboard"}>
                <Link href="/dashboard">
                  <Home className="h-4 w-4" />
                  <span>Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isRouteActive("/dashboard/programs")}>
                <Link href="/dashboard/programs">
                  <LayoutDashboard className="h-4 w-4" />
                  <span>Programs</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isRouteActive("/dashboard/discover")}>
                <Link href="/dashboard/discover">
                  <Search className="h-4 w-4" />
                  <span>Discover</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isRouteActive("/dashboard/calendar")}>
                <Link href="/dashboard/calendar">
                  <Calendar className="h-4 w-4" />
                  <span>Deadlines</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      {/* Team Management */}
      <SidebarGroup>
        <SidebarGroupLabel>Team</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isRouteActive("/dashboard/teams")}>
                <Link href="/dashboard/teams">
                  <Users className="h-4 w-4" />
                  <span>Team Management</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isRouteActive("/dashboard/activity")}>
                <Link href="/dashboard/activity">
                  <Activity className="h-4 w-4" />
                  <span>Activity Feed</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      {/* Analytics */}
      <SidebarGroup>
        <SidebarGroupLabel>Analytics</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isRouteActive("/dashboard/statistics")}>
                <Link href="/dashboard/statistics">
                  <BarChart4 className="h-4 w-4" />
                  <span>Statistics</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      {/* User Profile & Settings - Bottom Section */}
      <div className="mt-auto">
        <SidebarSeparator />
        <div className="p-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="w-full justify-start px-2">
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={userProfile?.avatar_url || ""} alt={userProfile?.full_name || "User"} />
                    <AvatarFallback>{userProfile?.full_name?.charAt(0) || "U"}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-medium">
                      {isLoading ? <Skeleton className="h-4 w-[80px]" /> : userProfile?.full_name || "User"}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {isLoading ? <Skeleton className="h-3 w-[120px]" /> : userProfile?.email || ""}
                    </span>
                  </div>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/dashboard/settings">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleSignOut}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </>
  )
}
