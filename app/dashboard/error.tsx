"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, RefreshCw } from "lucide-react"

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function DashboardError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Dashboard error:", error)
  }, [error])

  return (
    <div className="container py-8">
      <Card className="border-red-200 bg-red-50 dark:bg-red-950/20">
        <CardHeader>
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <CardTitle>Dashboard Error</CardTitle>
          </div>
          <CardDescription className="text-red-700">An error occurred while loading the dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-red-700">
            <p>Error details:</p>
            <pre className="mt-2 rounded bg-red-100 p-2 dark:bg-red-900/20 overflow-auto max-h-[200px]">
              {error.message || "Unknown error"}
              {error.digest && <span className="block mt-2 text-xs">Error ID: {error.digest}</span>}
            </pre>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={reset}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Try again
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
