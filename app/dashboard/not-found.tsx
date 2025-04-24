import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FileQuestion, Home } from "lucide-react"

export default function DashboardNotFound() {
  return (
    <div className="container py-8">
      <div className="flex flex-col items-center justify-center space-y-4 text-center py-16">
        <div className="rounded-full bg-muted p-3">
          <FileQuestion className="h-8 w-8 text-muted-foreground" />
        </div>
        <h1 className="text-4xl font-bold">404</h1>
        <h2 className="text-2xl font-semibold">Page Not Found</h2>
        <p className="text-muted-foreground max-w-md">
          The dashboard page you are looking for doesn't exist or has been moved.
        </p>
        <Button asChild>
          <Link href="/dashboard">
            <Home className="mr-2 h-4 w-4" />
            Back to Dashboard Home
          </Link>
        </Button>
      </div>
    </div>
  )
}
