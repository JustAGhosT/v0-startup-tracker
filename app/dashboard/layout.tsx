import type React from "react"
import { redirect } from "next/navigation"
import { Sidebar, SidebarProvider } from "@/components/ui/sidebar"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { MockDataToggle } from "@/components/dev/mock-data-toggle"
import { getServerSession, getUserProfile } from "@/lib/auth-utils"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Server-side authentication check
  const session = await getServerSession()

  // If not authenticated, redirect to login
  if (!session) {
    redirect("/login?redirect=/dashboard")
  }

  // Get user profile
  const userId = session.user.id
  const userProfile = await getUserProfile(userId)

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar>
          <DashboardNav userId={userId} userProfile={userProfile} />
        </Sidebar>
        <div className="flex flex-1 flex-col">
          <DashboardHeader userId={userId} userProfile={userProfile} />
          <main className="flex-1 p-4 md:p-6">{children}</main>
        </div>
      </div>
      <MockDataToggle />
    </SidebarProvider>
  )
}
