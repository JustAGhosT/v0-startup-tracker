"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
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
import { isMockMode, getMockTeams, getActiveTeamId, getMockUserProfile } from "@/lib/mock-data"
import { useAuth } from "@/contexts/auth-context"

interface DashboardNavProps {
  userId: string
  userProfile?: any
  userTeams?: Array<{ id?: string; name?: string }>
}

export function DashboardNav({ userId, userProfile: initialProfile, userTeams = [] }: DashboardNavProps) {
  const [teams, setTeams] = useState<Team[]>([])
  const [activeTeam, setActiveTeam] = useState<string | null>(null)
  const [userProfile, setUserProfile] = useState<any>(initialProfile || null)
  const [isLoading, setIsLoading] = useState(!initialProfile)
  const pathname = usePathname()
  const { toast } = useToast()
  const supabase = createClient()
  const { signOut } = useAuth()

  useEffect(() => {
    async function loadUserData() {
      try {
        // If we already have the profile from server props, skip loading profile
        if (!initialProfile) {
          setIsLoading(true)
        }

        // Check if we're using mock data
        if (isMockMode(userId)) {
          try {
            // Use mock data - properly await the async functions
            if (!initialProfile) {
              // Only load profile if not provided
              const profileData = await getMockUserProfile()
              setUserProfile(profileData)
            }

            // Use provided teams or create mock teams
            if (userTeams && userTeams.length > 0) {
              const filteredTeams = userTeams.filter((team) => team.id) as Team[]
              setTeams(filteredTeams)

              // Set active team
              const activeTeamId = getActiveTeamId()
              if (activeTeamId && filteredTeams.some((team) => team.id === activeTeamId)) {
                setActiveTeam(activeTeamId)
              } else if (filteredTeams.length > 0) {
                setActiveTeam(filteredTeams[0].id)
                // Only set in localStorage, don't call the function that might trigger effects
                if (typeof window !== "undefined") {
                  localStorage.setItem("activeTeamId", filteredTeams[0].id)
                }
              }
            } else {
              const mockTeams = await getMockTeams()
              setTeams(mockTeams)

              // Set active team
              const activeTeamId = getActiveTeamId()
              if (activeTeamId && mockTeams.some((team) => team.id === activeTeamId)) {
                setActiveTeam(activeTeamId)
              } else if (mockTeams.length > 0) {
                setActiveTeam(mockTeams[0].id)
                // Only set in localStorage, don't call the function that might trigger effects
                if (typeof window !== "undefined") {
                  localStorage.setItem("activeTeamId", mockTeams[0].id)
                }
              }
            }
          } catch (error) {
            console.error("Error loading mock data:", error)
            // Set defaults in case of error
            if (!initialProfile) {
              setUserProfile({})
            }
            setTeams([])
          }
        } else {
          // Real data flow - query the database
          // Load user profile if not provided
          if (!initialProfile) {
            const { data: profileData, error: profileError } = await supabase
              .from("profiles")
              .select("*")
              .eq("id", userId)
              .single()

            if (profileError) throw profileError
            setUserProfile(profileData)
          }

          // Load teams if not provided
          let teamData: Team[] = []
          if (!userTeams || userTeams.length === 0) {
            const { data, error: teamError } = await supabase.from("teams").select("*").order("name")

            if (teamError) throw teamError
            teamData = data || []
            setTeams(teamData)
          } else {
            teamData = userTeams.filter((team) => team.id) as Team[]
            setTeams(teamData)
          }

          // Set active team from localStorage or use first team
          const savedTeamId = localStorage.getItem("activeTeamId")
          if (savedTeamId && teamData.some((team) => team.id === savedTeamId)) {
            setActiveTeam(savedTeamId)
          } else if (teamData.length > 0 && teamData[0].id) {
            setActiveTeam(teamData[0].id)
            localStorage.setItem("activeTeamId", teamData[0].id)
          }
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
    // Only include stable dependencies to prevent infinite loops
  }, [userId, supabase, toast, userTeams, initialProfile])

  const handleTeamChange = (teamId: string) => {
    setActiveTeam(teamId)
    // Directly update localStorage instead of calling setActiveTeamId
    if (typeof window !== "undefined") {
      localStorage.setItem("activeTeamId", teamId)
    }
  }

  async function handleSignOut() {
    await signOut()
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
              ) : Array.isArray(teams) && teams.find ? (
                teams.find((team) => team.id === activeTeam)?.name || "Select Team"
              ) : (
                "Select Team"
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
