import { redirect } from "next/navigation"
import { LandingPage } from "@/components/landing-page"
import { createClient } from "@/lib/supabase/server"

export default async function Home() {
  // Comment out authentication check and redirect for testing
  try {
    const supabase = createClient()
    const {
      data: { session },
    } = await supabase.auth.getSession()

    if (session) {
      redirect("/dashboard")
    }
  } catch (error) {
    console.error("Error checking session:", error)
    // Continue to render landing page if there's an error
  }

  // For testing, we'll just render the landing page instead of redirecting
  return <LandingPage />
}
