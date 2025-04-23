import { createClient } from "@/lib/supabase/server" // Updated import
import { redirect } from "next/navigation"
import { PageContainer } from "@/components/dashboard/page-container"
import { ProgramCalendar } from "@/components/calendar/program-calendar"
import "./calendar.css"

export default async function CalendarPage() {
  const supabase = createClient() // Updated to use createClient
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session) {
    redirect("/login")
  }

  return (
    <PageContainer
      title="Program Deadlines"
      description="View and manage all your program deadlines in a calendar format."
    >
      <ProgramCalendar userId={session.user.id} />
    </PageContainer>
  )
}
