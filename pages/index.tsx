"use client"

import { useEffect } from "react"
import { useRouter } from "next/router"

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    // Use a client-side navigation instead of a redirect
    router.push("/dashboard")
  }, [router])

  // Return a loading state while redirecting
  return (
    <div className="flex min-h-screen items-center justify-center">
      <p>Redirecting to dashboard...</p>
    </div>
  )
}
