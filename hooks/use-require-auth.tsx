"use client"

import { useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"

export function useRequireAuth(redirectTo = "/login") {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!isLoading && !user) {
      // Store the current path to redirect back after login
      if (typeof window !== "undefined") {
        sessionStorage.setItem("redirectAfterLogin", pathname || "/dashboard")
      }
      router.push(`${redirectTo}?redirect=${encodeURIComponent(pathname || "/dashboard")}`)
    }
  }, [user, isLoading, router, redirectTo, pathname])

  return { user, isLoading }
}
