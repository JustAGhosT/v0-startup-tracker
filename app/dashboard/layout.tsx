"use client"

import type React from "react"
import { useRequireAuth } from "@/hooks/use-require-auth"
import { Sidebar, SidebarProvider } from "@/components/ui/sidebar"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { MockDataToggle } from "@/components/dev/mock-data-toggle"
import { Loader2 } from "lucide-react"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Protect this route - redirect to login if not authenticated
  const { user, isLoading } = useRequireAuth()

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  // If authenticated, render the dashboard
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar>
          <DashboardNav userId={user?.id || "test-user-id"} />
        </Sidebar>
        <div className="flex flex-1 flex-col">
          <DashboardHeader userId={user?.id || "test-user-id"} />
          <main className="flex-1 p-4 md:p-6">{children}</main>
        </div>
      </div>
      <MockDataToggle />
    </SidebarProvider>
  )
}
