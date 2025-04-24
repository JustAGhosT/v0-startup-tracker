"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

// IMPORTANT: This page should only be accessible in development environments
// Add proper authorization checks in production

export default function AdminResetPassword() {
  const [email, setEmail] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isDevEnvironment, setIsDevEnvironment] = useState(false)
  const { toast } = useToast()
  const supabase = createClient()

  // Check if we're in a development environment
  useState(() => {
    if (process.env.NODE_ENV === "development") {
      setIsDevEnvironment(true)
    }
  })

  async function handleResetPassword() {
    if (!email || !newPassword) {
      toast({
        title: "Error",
        description: "Please enter both email and new password.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      // Note: This approach requires admin privileges and should only be used in development
      // In production, you should use the email-based reset flow

      // First, get the user ID from the email
      const { data: userData, error: userError } = await supabase
        .from("profiles")
        .select("id")
        .eq("email", email)
        .single()

      if (userError || !userData) {
        throw new Error("User not found with this email address")
      }

      // For development purposes only - this would require admin API access
      // This is a placeholder - you would need to implement this with proper admin access
      toast({
        title: "Development Mode",
        description: "In a real admin panel, this would reset the password for " + email,
      })

      // In production with admin access, you would use:
      // const { error } = await supabaseAdmin.auth.admin.updateUserById(
      //   userData.id,
      //   { password: newPassword }
      // )
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to reset password.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (!isDevEnvironment) {
    return (
      <div className="container py-10">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>This page is only available in development environments.</AlertDescription>
        </Alert>
      </div>
    )
  }

  return (
    <div className="container py-10 max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Admin: Reset User Password</CardTitle>
          <CardDescription>Development tool to reset user passwords</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              User Email
            </label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium">
              New Password
            </label>
            <Input
              id="password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New password"
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleResetPassword} disabled={isLoading || !email || !newPassword} className="w-full">
            {isLoading ? "Resetting..." : "Reset Password"}
          </Button>
        </CardFooter>
      </Card>

      <div className="mt-4">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Note: This is a development tool. In production, password resets should be done via email.
          </AlertDescription>
        </Alert>
      </div>
    </div>
  )
}
