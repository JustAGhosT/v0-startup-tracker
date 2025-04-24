"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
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
import { useAuth } from "@/contexts/auth-context"
import { getMockTeams, getActiveTeamId } from "@/lib/mock-data"

export function DashboardNav() {
  const [teams, setTeams] = useState<any[]>([])
  const [activeTeam, setActiveTeam] = useState<string | null>(null)
  const pathname = usePathname()
  const { user, signOut } = useAuth()

  useEffect(() => {
    async function loadTeams() {
      try {
        // For now, use mock teams
        const mockTeams = await getMockTeams()
        setTeams(mockTeams)

        // Set active team from localStorage or use first team
        const savedTeamId = getActiveTeamId()
        if (savedTeamId && mockTeams.some((team) => team.id === savedTeamId)) {
          setActiveTeam(savedTeamId)
        } else if (mockTeams.length > 0) {
          setActiveTeam(mockTeams[0].id)
          // Only set in localStorage, don't call the function that might trigger effects
          if (typeof window !== "undefined") {
            localStorage.setItem("activeTeamId", mockTeams[0].id)
          }
        }
      } catch (error) {
        console.error("Error loading teams:", error)
      }
    }

    loadTeams()
  }, [])

  const handleTeamChange = (teamId: string) => {
    setActiveTeam(teamId)
    // Directly update localStorage instead of calling setActiveTeamId
    if (typeof window !== "undefined") {
      localStorage.setItem("activeTeamId", teamId)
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
            <Button variant="outline" className="w-full justify-between">
              {teams.find((team) => team.id === activeTeam)?.name || "Select Team"}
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
                    <AvatarImage
                      src={user?.user_metadata?.avatar_url || ""}
                      alt={user?.user_metadata?.full_name || "User"}
                    />
                    <AvatarFallback>
                      {user?.user_metadata?.full_name?.charAt(0) || user?.email?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-medium">
                      {user?.user_metadata?.full_name || user?.email?.split("@")[0] || "User"}
                    </span>
                    <span className="text-xs text-muted-foreground">{user?.email || ""}</span>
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
              <DropdownMenuItem onClick={() => signOut()}>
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
