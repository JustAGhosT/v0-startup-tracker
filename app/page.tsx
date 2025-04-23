import { redirect } from "next/navigation"
import { getSupabaseServer } from "@/lib/supabase/server"
import { LandingPage } from "@/components/landing-page"

export default async function Home() {
  const supabase = getSupabaseServer()
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (session) {
    redirect("/dashboard")
  }

  return <LandingPage />
}
