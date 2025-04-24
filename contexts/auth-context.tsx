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
          console.log("Initial session found:", currentSession.user.email)
          setSession(currentSession)
          setUser(currentSession.user)
        } else {
          console.log("No initial session found")
        }

        // Set up auth state change listener
        const {
          data: { subscription },
        } = supabase.auth.onAuthStateChange(async (event, newSession) => {
          console.log("Auth state changed:", event, newSession?.user?.email)

          // Update auth state when it changes
          setSession(newSession)
          setUser(newSession?.user || null)

          // Handle different auth events
          if (event === "SIGNED_IN") {
            console.log("User signed in:", newSession?.user?.email)
            // For OAuth logins, ensure profile is created
            if (newSession?.user) {
              await createOrUpdateUserProfile(newSession.user)
            }
          } else if (event === "SIGNED_OUT") {
            console.log("User signed out")
            // Clear session
            setSession(null)
            setUser(null)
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
  }, [supabase])

  // Sign in function with session persistence
  const signIn = async (email: string, password: string) => {
    try {
      console.log("Attempting to sign in:", email)
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (!error && data.session) {
        console.log("Sign in successful:", email)
        setSession(data.session)
        setUser(data.user)
      } else if (error) {
        console.error("Sign in error:", error)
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
