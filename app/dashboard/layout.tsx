import type React from "react"
import { Sidebar, SidebarProvider } from "@/components/ui/sidebar"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { MockDataToggle } from "@/components/dev/mock-data-toggle"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Mock user ID for testing
  const userId = "test-user-id"

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar>
          <DashboardNav userId={userId} />
        </Sidebar>
        <div className="flex flex-1 flex-col">
          <DashboardHeader userId={userId} />
          <main className="flex-1 p-4 md:p-6">{children}</main>
        </div>
      </div>
      <MockDataToggle />
    </SidebarProvider>
  )
}
