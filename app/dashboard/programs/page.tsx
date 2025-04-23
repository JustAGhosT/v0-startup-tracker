import { getSupabaseServer } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { PageContainer } from "@/components/dashboard/page-container"
import { ProgramsPage as ProgramsPageComponent } from "@/components/programs/programs-page"

export default async function ProgramsPage() {
  const supabase = getSupabaseServer()
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session) {
    redirect("/login")
  }

  return (
    <PageContainer title="Programs" description="Manage and track all your startup program applications.">
      <ProgramsPageComponent userId={session.user.id} />
    </PageContainer>
  )
}
