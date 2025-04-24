import { PageContainer } from "@/components/dashboard/page-container"
import { ProgramDiscovery } from "@/components/programs/program-discovery"
import { getMockTeams } from "@/lib/mock-data"

export default async function DiscoverPage() {
  // For testing, use mock teams
  const teams = await getMockTeams()

  return (
    <PageContainer
      title="Discover Programs"
      description="Search for startup programs, accelerators, and resources using AI with web browsing capabilities"
    >
      <ProgramDiscovery teams={teams} />
    </PageContainer>
  )
}
