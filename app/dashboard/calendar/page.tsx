import { PageContainer } from "@/components/dashboard/page-container"
import { ProgramCalendar } from "@/components/calendar/program-calendar"
import { MOCK_USER_ID } from "@/lib/mock-data"
import "./calendar.css"

export default async function CalendarPage() {
  // Mock user ID for testing
  const userId = MOCK_USER_ID

  return (
    <PageContainer
      title="Program Deadlines"
      description="View and manage all your program deadlines in a calendar format."
    >
      <ProgramCalendar userId={userId} />
    </PageContainer>
  )
}
