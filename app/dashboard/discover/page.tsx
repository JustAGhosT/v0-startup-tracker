import { ProgramDiscovery } from "@/components/programs/program-discovery"
import { getMockTeams } from "@/lib/mock-data"

export default async function DiscoverPage() {
  // For testing, use mock teams
  const teams = await getMockTeams()

  return (
    <div className="container py-8 px-4">
      <h1 className="text-3xl font-bold mb-2">Discover Programs</h1>
      <p className="text-muted-foreground mb-8">Search for startup programs, accelerators, and resources using AI</p>
      <ProgramDiscovery teams={teams} />
    </div>
  )
}
