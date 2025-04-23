"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Bell, LogOut, Plus, Settings } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import { isMockMode, getMockUserProfile, getMockNotifications } from "@/lib/mock-data"
// Add the import for MockDataStatus
import { MockDataStatus } from "@/components/dev/mock-data-status"

interface DashboardHeaderProps {
  userId: string
}

export function DashboardHeader({ userId }: DashboardHeaderProps) {
  const [userProfile, setUserProfile] = useState<any>(null)
  const [notifications, setNotifications] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const pathname = usePathname()
  const supabase = createClient()

  useEffect(() => {
    async function loadUserData() {
      try {
        setIsLoading(true)

        // Check if we're using mock data
        if (isMockMode(userId)) {
          try {
            // Use mock data - properly await the async functions
            const userProfileData = await getMockUserProfile()
            setUserProfile(userProfileData)

            const notificationsData = await getMockNotifications()
            setNotifications(Array.isArray(notificationsData) ? notificationsData : [])
          } catch (error) {
            console.error("Error loading mock data:", error)
            // Set defaults in case of error
            setUserProfile({})
            setNotifications([])
          }
        } else {
          // Real data flow - query the database
          // Load user profile
          const { data: profileData, error: profileError } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", userId)
            .single()

          if (profileError) throw profileError
          setUserProfile(profileData)

          // Load notifications
          const { data: notificationData, error: notificationError } = await supabase
            .from("program_activities")
            .select("*")
            .order("created_at", { ascending: false })
            .limit(5)

          if (notificationError) throw notificationError
          setNotifications(notificationData || [])
        }
      } catch (error) {
        console.error("Error loading user data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadUserData()
  }, [supabase, userId])

  // Get page title based on current path
  const getPageTitle = () => {
    if (pathname === "/dashboard") return "Dashboard"
    if (pathname === "/dashboard/programs") return "Programs"
    if (pathname === "/dashboard/discover") return "Discover"
    if (pathname === "/dashboard/teams") return "Teams"
    if (pathname === "/dashboard/statistics") return "Statistics"
    if (pathname === "/dashboard/activity") return "Activity"
    if (pathname === "/dashboard/settings") return "Settings"
    if (pathname.startsWith("/dashboard/programs/")) return "Program Details"
    if (pathname === "/dashboard/calendar") return "Calendar"
    return "Dashboard"
  }

  async function handleSignOut() {
    try {
      await supabase.auth.signOut()
      window.location.href = "/"
    } catch (error) {
      console.error("Error signing out:", error)
    }
  }

  return (
    <div className="flex h-14 items-center justify-between border-b bg-background px-4 lg:px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="lg:hidden" />
        {/* Add the MockDataStatus component to the header */}
        {/* Find the line with <h1 className="text-lg font-semibold">{getPageTitle()}</h1> */}
        {/* and replace it with: */}
        <div className="flex items-center gap-2">
          <h1 className="text-lg font-semibold">{getPageTitle()}</h1>
          <MockDataStatus />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Quick Actions */}
        <Button variant="outline" size="sm" asChild className="hidden sm:flex">
          <Link href="/dashboard/programs/create">
            <Plus className="mr-2 h-4 w-4" />
            Add Program
          </Link>
        </Button>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              {notifications.length > 0 && (
                <Badge variant="destructive" className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-[10px]">
                  {notifications.length}
                </Badge>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notifications.length === 0 ? (
              <div className="p-4 text-center text-sm text-muted-foreground">No new notifications</div>
            ) : Array.isArray(notifications) ? (
              notifications.map((notification) => (
                <DropdownMenuItem key={notification.id} className="cursor-pointer">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-medium">
                      {notification.action} - {notification.details?.program?.name || "Program"}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(notification.created_at).toLocaleString()}
                    </span>
                  </div>
                </DropdownMenuItem>
              ))
            ) : (
              <div className="p-4 text-center text-sm text-muted-foreground">Error loading notifications</div>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/dashboard/activity" className="cursor-pointer justify-center">
                View all notifications
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage src={userProfile?.avatar_url || ""} alt={userProfile?.full_name || "User"} />
                <AvatarFallback>
                  {isLoading ? (
                    <Skeleton className="h-full w-full rounded-full" />
                  ) : (
                    userProfile?.full_name?.charAt(0) || "U"
                  )}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>
              {isLoading ? <Skeleton className="h-4 w-[100px]" /> : userProfile?.full_name || "User"}
            </DropdownMenuLabel>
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
  )
}
