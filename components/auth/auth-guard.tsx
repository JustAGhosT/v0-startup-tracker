"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Loader2 } from "lucide-react"

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [isClient, setIsClient] = useState(false)
  const [isMockMode, setIsMockMode] = useState(false)

  useEffect(() => {
    setIsClient(true)
    // Check if we're using mock data in development
    setIsMockMode(process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_USE_MOCK_DATA === "true")
  }, [])

  // Only redirect if we're on the client, not loading, not in mock mode, and the user is not authenticated
  useEffect(() => {
    if (isClient && !isLoading && !user && !isMockMode) {
      // Get the current path for redirect after login
      const currentPath = window.location.pathname

      // Only redirect if not already on auth pages
      if (!currentPath.startsWith("/login") && !currentPath.startsWith("/signup")) {
        console.log("AuthGuard: Redirecting to login from", currentPath)
        router.push(`/login?redirect=${encodeURIComponent(currentPath)}`)
      }
    }
  }, [user, isLoading, router, isClient, isMockMode])

  // Show loading state
  if (isLoading && !isMockMode) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  // If not authenticated and on a protected route, don't render children
  // But allow in mock mode
  if (!user && isClient && !isMockMode) {
    return null
  }

  // User is authenticated or we're in mock mode, render children
  return <>{children}</>
}
