// This file provides a safe way to get the appropriate Supabase client
// based on the execution context (server or client)

// DO NOT import next/headers here
// DO NOT import lib/supabase/server here

// Function to determine if we're running on the server
const isServer = () => typeof window === "undefined"

// Create and return the appropriate Supabase client
export async function createClient() {
  if (isServer()) {
    // We're on the server, use the server client
    // Use dynamic import to avoid importing next/headers in client components
    try {
      const { createClient: createServerClient } = await import("./server")
      return createServerClient()
    } catch (error) {
      console.error("Error creating server client:", error)
      // Fallback to client implementation if server import fails
      const { createClient: createBrowserClient } = await import("./client")
      return createBrowserClient()
    }
  } else {
    // We're on the client, use the client client
    const { createClient: createBrowserClient } = await import("./client")
    return createBrowserClient()
  }
}

// Export type for convenience
export type SupabaseClient = Awaited<ReturnType<typeof createClient>>
