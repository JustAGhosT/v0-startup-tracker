import { redirect } from "next/navigation"
import { LandingPage } from "@/components/landing-page"

export default async function Home() {
  // Comment out authentication check and redirect for testing
  /*
  const supabase = getSupabaseServer()
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (session) {
    redirect("/dashboard")
  }
  */

  // Always redirect to dashboard for testing
  redirect("/dashboard")

  // This won't be reached due to the redirect
  return <LandingPage />
}
