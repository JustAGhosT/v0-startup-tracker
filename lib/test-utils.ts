import { createClient } from "@/lib/supabase/client"

// IMPORTANT: Only use this in development environments
export async function createTestUser() {
  if (process.env.NODE_ENV !== "development") {
    console.error("Test user creation is only available in development mode")
    return null
  }

  const supabase = createClient()

  try {
    // Create a test user with known credentials
    const { data, error } = await supabase.auth.signUp({
      email: "test@example.com",
      password: "password123",
      options: {
        data: {
          full_name: "Test User",
        },
      },
    })

    if (error) {
      throw error
    }

    // If email confirmation is required, we need to manually confirm the user
    // This would require admin access in a real environment

    console.log("Test user created:", data.user)
    return data.user
  } catch (error) {
    console.error("Error creating test user:", error)
    return null
  }
}
