"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { createOrUpdateUserProfile } from "@/lib/auth-helpers"
import type { User, Session } from "@supabase/supabase-js"

interface AuthContextType {
  user: User | null
  session: Session | null
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: Error | null }>
  signInWithGoogle: () => Promise<{ error: Error | null }>
  signOut: () => Promise<void>
  refreshSession: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  // Initialize auth state and set up session persistence
  useEffect(() => {
    const initializeAuth = async () => {
      setIsLoading(true)

      try {
        // Get current session - this will use the stored session from cookies
        const {
          data: { session: currentSession },
          error: sessionError,
        } = await supabase.auth.getSession()

        if (sessionError) {
          console.error("Error getting session:", sessionError)
        }

        if (currentSession) {
          setSession(currentSession)
          setUser(currentSession.user)

          // If session is expired but refresh token is valid, this will refresh it
          const { data: refreshedSession, error: refreshError } = await supabase.auth.refreshSession()

          if (refreshError) {
            console.error("Error refreshing session:", refreshError)
          } else if (refreshedSession && refreshedSession.session) {
            setSession(refreshedSession.session)
            setUser(refreshedSession.session.user)
          }
        }

        // Set up auth state change listener
        const {
          data: { subscription },
        } = supabase.auth.onAuthStateChange(async (event, newSession) => {
          console.log("Auth state changed:", event)

          // Update auth state when it changes
          setSession(newSession)
          setUser(newSession?.user || null)

          // Handle different auth events
          if (event === "INITIAL_SESSION" && newSession) {
            // If we have an initial session and we're on a login page, redirect to dashboard
            const currentPath = window.location.pathname
            if (currentPath === "/login" || currentPath === "/signup") {
              // Get the redirect path from URL or default to dashboard
              const urlParams = new URLSearchParams(window.location.search)
              const redirectTo = urlParams.get("redirect") || "/dashboard"
              router.push(redirectTo)
            }
          } else if (event === "SIGNED_IN") {
            // For OAuth logins, ensure profile is created
            if (newSession?.user) {
              await createOrUpdateUserProfile(newSession.user)
            }

            // Force a router refresh to update server components
            router.refresh()
          } else if (event === "TOKEN_REFRESHED") {
            // Force a router refresh to update server components
            router.refresh()
          } else if (event === "SIGNED_OUT") {
            // Clear session and redirect to login
            setSession(null)
            setUser(null)
            router.push("/login")
            router.refresh()
          }
        })

        return () => {
          subscription.unsubscribe()
        }
      } catch (error) {
        console.error("Error initializing auth:", error)
      } finally {
        setIsLoading(false)
      }
    }

    initializeAuth()
  }, [supabase, router])

  // Sign in function with session persistence
  const signIn = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (!error && data.session) {
        setSession(data.session)
        setUser(data.user)
        router.refresh()
      }

      return { error }
    } catch (error) {
      console.error("Error signing in:", error)
      return { error: error as Error }
    }
  }

  // Sign in with Google
  const signInWithGoogle = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      })

      return { error }
    } catch (error) {
      console.error("Error signing in with Google:", error)
      return { error: error as Error }
    }
  }

  // Sign up function with profile creation
  const signUp = async (email: string, password: string, fullName: string) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      })

      // If email confirmation is not required, set the session
      if (!error && data.session) {
        setSession(data.session)
        setUser(data.user)

        // Create profile record
        if (data.user) {
          await supabase.from("profiles").upsert({
            id: data.user.id,
            email: data.user.email || email,
            full_name: fullName,
            updated_at: new Date().toISOString(),
          })
        }
      }

      return { error }
    } catch (error) {
      console.error("Error signing up:", error)
      return { error: error as Error }
    }
  }

  // Sign out function that clears session
  const signOut = async () => {
    try {
      await supabase.auth.signOut()
      setSession(null)
      setUser(null)
      router.push("/login")
      router.refresh()
    } catch (error) {
      console.error("Error signing out:", error)
    }
  }

  // Refresh session function
  const refreshSession = async () => {
    try {
      const { data, error } = await supabase.auth.refreshSession()

      if (error) {
        console.error("Error refreshing session:", error)
        return
      }

      if (data.session) {
        setSession(data.session)
        setUser(data.session.user)
      }
    } catch (error) {
      console.error("Error refreshing session:", error)
    }
  }

  const value = {
    user,
    session,
    isLoading,
    signIn,
    signUp,
    signInWithGoogle,
    signOut,
    refreshSession,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
