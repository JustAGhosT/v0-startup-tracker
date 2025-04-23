import { createClient } from "@/lib/supabase/server"
import { PageContainer } from "@/components/dashboard/page-container"
import { ProgramCalendar } from "@/components/calendar/program-calendar"
import "./calendar.css"

export default async function CalendarPage() {
  const supabase = createClient()

  // Comment out authentication check for testing
  /*
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session) {
    redirect("/login")
  }
  */

  // Mock user ID for testing
  const mockUserId = "test-user-id"

  return (
    <PageContainer
      title="Program Deadlines"
      description="View and manage all your program deadlines in a calendar format."
    >
      <ProgramCalendar userId={mockUserId} />
    </PageContainer>
  )
}
