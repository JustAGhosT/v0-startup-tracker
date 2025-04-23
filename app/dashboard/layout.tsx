import type React from "react"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server" // Updated import
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { Sidebar, SidebarContent, SidebarProvider, SidebarInset } from "@/components/ui/sidebar"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = createClient() // Updated to use createClient
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session) {
    redirect("/login")
  }

  // Get user's teams for the navigation
  const { data: userTeams } = await supabase
    .from("team_members")
    .select("team_id, teams(id, name)")
    .eq("user_id", session.user.id)

  const teams =
    userTeams?.map((item) => ({
      id: item.teams?.id,
      name: item.teams?.name,
    })) || []

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar className="border-r">
          <SidebarContent>
            <DashboardNav userId={session.user.id} userTeams={teams} />
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="flex w-full flex-col">
          <DashboardHeader userId={session.user.id} />
          <main className="flex-1 overflow-auto">
            <div className="container py-6">{children}</div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
