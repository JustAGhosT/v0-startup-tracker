import { createClient } from "@/lib/supabase/client"
import type { User } from "@supabase/supabase-js"

/**
 * Creates or updates a user profile after OAuth sign-in
 */
export async function createOrUpdateUserProfile(user: User) {
  if (!user) return null

  const supabase = createClient()

  try {
    // Check if profile exists
    const { data: existingProfile } = await supabase.from("profiles").select().eq("id", user.id).single()

    if (!existingProfile) {
      // Create new profile
      await supabase.from("profiles").insert({
        id: user.id,
        email: user.email,
        full_name: user.user_metadata.full_name || user.user_metadata.name,
        avatar_url: user.user_metadata.avatar_url,
        updated_at: new Date().toISOString(),
      })
    } else {
      // Update existing profile with latest OAuth data
      await supabase
        .from("profiles")
        .update({
          email: user.email,
          full_name: user.user_metadata.full_name || user.user_metadata.name || existingProfile.full_name,
          avatar_url: user.user_metadata.avatar_url || existingProfile.avatar_url,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id)
    }

    return true
  } catch (error) {
    console.error("Error creating/updating user profile:", error)
    return null
  }
}
