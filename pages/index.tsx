"use client"

// If this file exists, it might be causing the issue
// Let's create a simple version that doesn't import anything problematic
import { useEffect } from "react"
import { useRouter } from "next/router"

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to the app directory version
    router.replace("/app")
  }, [router])

  return <div>Redirecting...</div>
}
