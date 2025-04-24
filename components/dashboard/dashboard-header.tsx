"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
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
import { Badge } from "@/components/ui/badge"
import { MockDataStatus } from "@/components/dev/mock-data-status"
import { useAuth } from "@/contexts/auth-context"

export function DashboardHeader() {
  const [notifications, setNotifications] = useState<any[]>([])
  const pathname = usePathname()
  const { user, signOut } = useAuth()

  // Get page title based on current path
  const getPageTitle = () => {
    if (pathname === "/dashboard") return "Dashboard"
    if (pathname === "/dashboard/programs") return "Programs"
    if (pathname === "/dashboard/discover") return "Discover"
    if (pathname === "/dashboard/teams") return "Teams"
    if (pathname === "/dashboard/statistics") return "Statistics"
    if (pathname === "/dashboard/activity") return "Activity"
    if (pathname === "/dashboard/settings") return "Settings"
    if (pathname?.startsWith("/dashboard/programs/")) return "Program Details"
    if (pathname === "/dashboard/calendar") return "Calendar"
    return "Dashboard"
  }

  return (
    <div className="flex h-14 items-center justify-between border-b bg-background px-4 lg:px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="lg:hidden" />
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
            <div className="p-4 text-center text-sm text-muted-foreground">No new notifications</div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src={user?.user_metadata?.avatar_url || ""}
                  alt={user?.user_metadata?.full_name || "User"}
                />
                <AvatarFallback>
                  {user?.user_metadata?.full_name?.charAt(0) || user?.email?.charAt(0) || "U"}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{user?.user_metadata?.full_name || user?.email || "User"}</DropdownMenuLabel>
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
  )
}
