import { CreateProgramForm } from "@/components/programs/create-program-form"
import { getMockTeams, MOCK_USER_ID } from "@/lib/mock-data"

export default async function CreateProgramPage() {
  // For testing, use mock data
  const teams = await getMockTeams()
  const userId = MOCK_USER_ID

  return (
    <div className="container py-8 px-4">
      <h1 className="text-3xl font-bold mb-2">Add New Program</h1>
      <p className="text-muted-foreground mb-8">Track a new startup program or application</p>
      <CreateProgramForm teams={teams} userId={userId} />
    </div>
  )
}
