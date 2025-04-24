"use client"

import { Button } from "@/components/ui/button"
import { AlertTriangle, RefreshCw } from "lucide-react"

interface GlobalErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center bg-red-50 p-4 dark:bg-red-950/20">
          <div className="w-full max-w-md space-y-4 text-center">
            <div className="flex justify-center">
              <div className="rounded-full bg-red-100 p-3 dark:bg-red-900/20">
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Application Error</h1>
            <p className="text-red-700">A critical error has occurred. We apologize for the inconvenience.</p>
            <div className="rounded-md bg-red-100 p-4 dark:bg-red-900/20">
              <p className="text-sm font-medium text-red-800">{error.message || "Unknown error"}</p>
              {error.digest && <p className="mt-2 text-xs text-red-700">Error ID: {error.digest}</p>}
            </div>
            <Button onClick={reset} className="mx-auto">
              <RefreshCw className="mr-2 h-4 w-4" />
              Try again
            </Button>
          </div>
        </div>
      </body>
    </html>
  )
}
