"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [isInitializing, setIsInitializing] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const initializeSession = async () => {
      try {
        // Check and refresh session if needed
        const { data, error } = await supabase.auth.getSession()

        if (error) {
          console.error("Error initializing session:", error)
        }

        // Set up auth state change listener for session changes
        const {
          data: { subscription },
        } = supabase.auth.onAuthStateChange((event, session) => {
          if (event === "TOKEN_REFRESHED" || event === "SIGNED_IN" || event === "SIGNED_OUT") {
            // Force a router refresh to update server components
            router.refresh()
          }
        })

        return () => {
          subscription.unsubscribe()
        }
      } catch (error) {
        console.error("Unexpected error initializing session:", error)
      } finally {
        setIsInitializing(false)
      }
    }

    initializeSession()
  }, [router, supabase])

  // You could add a loading state here if needed
  if (isInitializing) {
    return null // Or return a loading spinner
  }

  return <>{children}</>
}
