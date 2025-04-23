"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { format } from "date-fns"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Calendar, Clock } from "lucide-react"
import { getUpcomingDeadlines } from "@/lib/data-service"

interface DeadlineRemindersProps {
  teamId: string
  userId: string
}

export function DeadlineReminders({ teamId, userId }: DeadlineRemindersProps) {
  const [upcomingDeadlines, setUpcomingDeadlines] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadDeadlines() {
      try {
        setIsLoading(true)
        const { data, error } = await getUpcomingDeadlines(teamId, userId)

        if (error) throw error
        setUpcomingDeadlines(data || [])
      } catch (error) {
        console.error("Error loading deadlines:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadDeadlines()
  }, [teamId, userId])

  // Calculate days remaining
  const getDaysRemaining = (deadline: string) => {
    const today = new Date()
    const deadlineDate = new Date(deadline)
    const diffTime = deadlineDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          <span>Upcoming Deadlines</span>
        </CardTitle>
        <CardDescription>Programs with approaching deadlines</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {isLoading ? (
          // Loading skeletons
          <>
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
          </>
        ) : upcomingDeadlines.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <Calendar className="mb-2 h-10 w-10 text-muted-foreground" />
            <h3 className="text-lg font-medium">No upcoming deadlines</h3>
            <p className="text-sm text-muted-foreground">Add programs with deadlines to see them here.</p>
          </div>
        ) : (
          upcomingDeadlines.map((program) => (
            <div key={program.id} className="rounded-lg border p-3">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-medium">{program.name}</h4>
                  <p className="text-sm text-muted-foreground">{program.provider}</p>
                </div>
                <div
                  className={`rounded-full px-2 py-1 text-xs font-medium ${
                    getDaysRemaining(program.deadline) <= 7
                      ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                      : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
                  }`}
                >
                  {getDaysRemaining(program.deadline)} days left
                </div>
              </div>
              <div className="mt-2 flex items-center text-xs text-muted-foreground">
                <Clock className="mr-1 h-3 w-3" />
                <span>Due {format(new Date(program.deadline), "MMM d, yyyy")}</span>
              </div>
            </div>
          ))
        )}

        <Button asChild variant="outline" className="mt-2">
          <Link href="/dashboard/calendar">View All Deadlines</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
