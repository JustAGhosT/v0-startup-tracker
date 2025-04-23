"use client"

import { useState, useEffect } from "react"
import { format, isWithinInterval, addDays, startOfDay } from "date-fns"
import { createClient } from "@/lib/supabase/client" // Updated import
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Bell, Calendar, ExternalLink } from "lucide-react"
import Link from "next/link"
import type { Program } from "@/lib/database.types"

interface DeadlineRemindersProps {
  teamId: string
}

export function DeadlineReminders({ teamId }: DeadlineRemindersProps) {
  const [upcomingDeadlines, setUpcomingDeadlines] = useState<Program[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const supabase = createClient() // Updated to use createClient

  useEffect(() => {
    async function loadUpcomingDeadlines() {
      if (!teamId) return

      try {
        setIsLoading(true)

        const today = startOfDay(new Date())
        const nextTwoWeeks = addDays(today, 14)

        // Get programs with deadlines in the next two weeks
        const { data: programs, error } = await supabase
          .from("programs")
          .select("*")
          .eq("team_id", teamId)
          .not("deadline", "is", null)
          .order("deadline", { ascending: true })

        if (error) throw error

        // Filter programs with deadlines in the next two weeks
        const upcoming =
          programs?.filter((program) => {
            const deadlineDate = new Date(program.deadline as string)
            return isWithinInterval(deadlineDate, {
              start: today,
              end: nextTwoWeeks,
            })
          }) || []

        setUpcomingDeadlines(upcoming)
      } catch (error) {
        console.error("Error loading upcoming deadlines:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadUpcomingDeadlines()
  }, [teamId, supabase])

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            <span>Upcoming Deadlines</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (upcomingDeadlines.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            <span>Upcoming Deadlines</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No upcoming deadlines in the next two weeks.</p>
          <Button variant="outline" className="mt-4" asChild>
            <Link href="/dashboard/programs/create">
              <Calendar className="mr-2 h-4 w-4" />
              Add Program with Deadline
            </Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          <span>Upcoming Deadlines</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {upcomingDeadlines.map((program) => (
            <div key={program.id} className="flex items-center justify-between rounded-md border p-3">
              <div className="space-y-1">
                <div className="font-medium">{program.name}</div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{format(new Date(program.deadline as string), "MMMM d, yyyy")}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  {program.status}
                </Badge>
                <Button variant="ghost" size="icon" asChild>
                  <Link href={`/dashboard/programs/${program.id}`}>
                    <ExternalLink className="h-4 w-4" />
                    <span className="sr-only">View program</span>
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
        <Button variant="outline" className="mt-4 w-full" asChild>
          <Link href="/dashboard/calendar">
            <Calendar className="mr-2 h-4 w-4" />
            View Full Calendar
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
