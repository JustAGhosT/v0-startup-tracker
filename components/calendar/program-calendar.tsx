"use client"

import { useState, useEffect, useMemo } from "react"
import { Calendar, dateFnsLocalizer } from "react-big-calendar"
import { format, parse, startOfWeek, getDay, addMonths } from "date-fns"
import { enUS } from "date-fns/locale"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { useToast } from "@/components/ui/use-toast"
import { ProgramCalendarEvent } from "./program-calendar-event"
import { ProgramCalendarToolbar } from "./program-calendar-toolbar"
import { ProgramCalendarFilters } from "./program-calendar-filters"
import type { Program } from "@/lib/database.types"
import { isMockMode, getMockTeams, getMockCalendarEvents, getActiveTeamId } from "@/lib/mock-data"

import "react-big-calendar/lib/css/react-big-calendar.css"

interface ProgramCalendarProps {
  userId: string
}

// Setup localizer for the calendar
const locales = {
  "en-US": enUS,
}

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
})

// Define event types for the calendar
interface CalendarEvent {
  id: string
  title: string
  start: Date
  end: Date
  program: Program
  allDay?: boolean
}

export function ProgramCalendar({ userId }: ProgramCalendarProps) {
  const [events, setEvents] = useState<CalendarEvent[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeTeamId, setActiveTeamId] = useState<string | null>(null)
  const [teams, setTeams] = useState<Array<{ id: string; name: string }>>([])
  const [view, setView] = useState<"month" | "week" | "day" | "agenda">("month")
  const [date, setDate] = useState(new Date())
  const [filters, setFilters] = useState({
    categories: [] as string[],
    statuses: [] as string[],
  })

  const { toast } = useToast()
  const supabase = createClient()

  // Load teams and set active team
  useEffect(() => {
    async function loadTeams() {
      try {
        // Check if we're using mock data
        if (isMockMode(userId)) {
          // Use mock teams
          const mockTeams = getMockTeams()
          setTeams(mockTeams)

          // Set active team
          const activeTeamId = getActiveTeamId()
          setActiveTeamId(activeTeamId)
        } else {
          // Get user's teams from database
          const { data: teamMembers, error: teamError } = await supabase
            .from("team_members")
            .select("team_id, teams(id, name)")
            .eq("user_id", userId)

          if (teamError) throw teamError

          const userTeams =
            teamMembers?.map((item) => ({
              id: item.teams?.id as string,
              name: item.teams?.name as string,
            })) || []

          setTeams(userTeams)

          // Set active team from localStorage or use first team
          const savedTeamId = localStorage.getItem("activeTeamId")
          if (savedTeamId && userTeams.some((team) => team.id === savedTeamId)) {
            setActiveTeamId(savedTeamId)
          } else if (userTeams.length > 0) {
            setActiveTeamId(userTeams[0].id)
            localStorage.setItem("activeTeamId", userTeams[0].id)
          }
        }
      } catch (error) {
        console.error("Error loading teams:", error)
        toast({
          title: "Error",
          description: "Failed to load teams. Please try again.",
          variant: "destructive",
        })
      }
    }

    loadTeams()
  }, [supabase, toast, userId])

  // Load programs when active team changes
  useEffect(() => {
    async function loadPrograms() {
      if (!activeTeamId) return

      try {
        setIsLoading(true)

        // Check if we're using mock data
        if (isMockMode(userId)) {
          // Use mock calendar events
          const mockEvents = getMockCalendarEvents(activeTeamId)
          setEvents(mockEvents)
        } else {
          // Get programs from database
          const { data: programs, error } = await supabase
            .from("programs")
            .select("*")
            .eq("team_id", activeTeamId)
            .not("deadline", "is", null)

          if (error) throw error

          // Convert programs to calendar events
          const calendarEvents =
            programs
              ?.filter((program) => program.deadline)
              .map((program) => {
                const deadlineDate = new Date(program.deadline as string)
                return {
                  id: program.id,
                  title: program.name,
                  start: deadlineDate,
                  end: deadlineDate,
                  program,
                  allDay: true,
                }
              }) || []

          setEvents(calendarEvents)
        }
      } catch (error) {
        console.error("Error loading programs:", error)
        toast({
          title: "Error",
          description: "Failed to load program deadlines. Please try again.",
          variant: "destructive",
        })
      } finally {
        setIsLoading(false)
      }
    }

    loadPrograms()
  }, [activeTeamId, supabase, toast, userId])

  // Handle team change
  const handleTeamChange = (teamId: string) => {
    setActiveTeamId(teamId)
    setActiveTeamId(teamId)
  }

  // Filter events based on selected filters
  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const categoryMatch = filters.categories.length === 0 || filters.categories.includes(event.program.category)
      const statusMatch = filters.statuses.length === 0 || filters.statuses.includes(event.program.status)
      return categoryMatch && statusMatch
    })
  }, [events, filters])

  // Handle filter changes
  const handleFilterChange = (type: "categories" | "statuses", values: string[]) => {
    setFilters((prev) => ({
      ...prev,
      [type]: values,
    }))
  }

  // Navigate to program details
  const handleSelectEvent = (event: CalendarEvent) => {
    window.location.href = `/dashboard/programs/${event.id}`
  }

  // Navigate to date to add program
  const handleSelectSlot = ({ start }: { start: Date }) => {
    // Format date for the URL
    const formattedDate = format(start, "yyyy-MM-dd")
    window.location.href = `/dashboard/programs/create?deadline=${formattedDate}`
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          {teams.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Team:</span>
              <div className="flex flex-wrap gap-2">
                {teams.map((team) => (
                  <Button
                    key={team.id}
                    variant={activeTeamId === team.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleTeamChange(team.id)}
                  >
                    {team.name}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setDate(new Date())
            }}
          >
            Today
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setDate(addMonths(date, -1))
            }}
          >
            Previous Month
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setDate(addMonths(date, 1))
            }}
          >
            Next Month
          </Button>
        </div>
      </div>

      <ProgramCalendarFilters
        onFilterChange={handleFilterChange}
        selectedCategories={filters.categories}
        selectedStatuses={filters.statuses}
      />

      <Tabs defaultValue="month" onValueChange={(value) => setView(value as any)}>
        <TabsList>
          <TabsTrigger value="month">Month</TabsTrigger>
          <TabsTrigger value="week">Week</TabsTrigger>
          <TabsTrigger value="day">Day</TabsTrigger>
          <TabsTrigger value="agenda">Agenda</TabsTrigger>
        </TabsList>
        <TabsContent value="month" className="mt-2">
          <Card>
            <CardContent className="p-0 sm:p-6">
              {isLoading ? (
                <div className="flex h-[600px] items-center justify-center">
                  <div className="space-y-4">
                    <Skeleton className="h-8 w-[250px]" />
                    <Skeleton className="h-[500px] w-full" />
                  </div>
                </div>
              ) : (
                <div className="h-[600px] w-full">
                  <Calendar
                    localizer={localizer}
                    events={filteredEvents}
                    startAccessor="start"
                    endAccessor="end"
                    style={{ height: 600 }}
                    views={["month", "week", "day", "agenda"]}
                    view={view}
                    date={date}
                    onView={(newView) => setView(newView as any)}
                    onNavigate={(newDate) => setDate(newDate)}
                    onSelectEvent={handleSelectEvent}
                    onSelectSlot={handleSelectSlot}
                    selectable
                    components={{
                      event: ProgramCalendarEvent,
                      toolbar: ProgramCalendarToolbar,
                    }}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="week" className="mt-2">
          <Card>
            <CardContent className="p-0 sm:p-6">
              {isLoading ? (
                <div className="flex h-[600px] items-center justify-center">
                  <div className="space-y-4">
                    <Skeleton className="h-8 w-[250px]" />
                    <Skeleton className="h-[500px] w-full" />
                  </div>
                </div>
              ) : (
                <div className="h-[600px] w-full">
                  <Calendar
                    localizer={localizer}
                    events={filteredEvents}
                    startAccessor="start"
                    endAccessor="end"
                    style={{ height: 600 }}
                    views={["month", "week", "day", "agenda"]}
                    view={view}
                    date={date}
                    onView={(newView) => setView(newView as any)}
                    onNavigate={(newDate) => setDate(newDate)}
                    onSelectEvent={handleSelectEvent}
                    onSelectSlot={handleSelectSlot}
                    selectable
                    components={{
                      event: ProgramCalendarEvent,
                      toolbar: ProgramCalendarToolbar,
                    }}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="day" className="mt-2">
          <Card>
            <CardContent className="p-0 sm:p-6">
              {isLoading ? (
                <div className="flex h-[600px] items-center justify-center">
                  <div className="space-y-4">
                    <Skeleton className="h-8 w-[250px]" />
                    <Skeleton className="h-[500px] w-full" />
                  </div>
                </div>
              ) : (
                <div className="h-[600px] w-full">
                  <Calendar
                    localizer={localizer}
                    events={filteredEvents}
                    startAccessor="start"
                    endAccessor="end"
                    style={{ height: 600 }}
                    views={["month", "week", "day", "agenda"]}
                    view={view}
                    date={date}
                    onView={(newView) => setView(newView as any)}
                    onNavigate={(newDate) => setDate(newDate)}
                    onSelectEvent={handleSelectEvent}
                    onSelectSlot={handleSelectSlot}
                    selectable
                    components={{
                      event: ProgramCalendarEvent,
                      toolbar: ProgramCalendarToolbar,
                    }}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="agenda" className="mt-2">
          <Card>
            <CardContent className="p-0 sm:p-6">
              {isLoading ? (
                <div className="flex h-[600px] items-center justify-center">
                  <div className="space-y-4">
                    <Skeleton className="h-8 w-[250px]" />
                    <Skeleton className="h-[500px] w-full" />
                  </div>
                </div>
              ) : (
                <div className="h-[600px] w-full">
                  <Calendar
                    localizer={localizer}
                    events={filteredEvents}
                    startAccessor="start"
                    endAccessor="end"
                    style={{ height: 600 }}
                    views={["month", "week", "day", "agenda"]}
                    view={view}
                    date={date}
                    onView={(newView) => setView(newView as any)}
                    onNavigate={(newDate) => setDate(newDate)}
                    onSelectEvent={handleSelectEvent}
                    onSelectSlot={handleSelectSlot}
                    selectable
                    components={{
                      event: ProgramCalendarEvent,
                      toolbar: ProgramCalendarToolbar,
                    }}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="mt-4">
        <h3 className="mb-2 text-lg font-medium">Upcoming Deadlines</h3>
        <div className="space-y-2">
          {isLoading ? (
            <>
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </>
          ) : filteredEvents.length === 0 ? (
            <p className="text-muted-foreground">No upcoming deadlines found.</p>
          ) : (
            filteredEvents
              .sort((a, b) => a.start.getTime() - b.start.getTime())
              .slice(0, 5)
              .map((event) => (
                <Card key={event.id} className="overflow-hidden">
                  <CardContent className="flex items-center justify-between p-4">
                    <div className="flex flex-col">
                      <span className="font-medium">{event.title}</span>
                      <span className="text-sm text-muted-foreground">{format(event.start, "MMMM d, yyyy")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {event.program.category}
                      </Badge>
                      <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                        {event.program.status}
                      </Badge>
                      <Button variant="outline" size="sm" onClick={() => handleSelectEvent(event)}>
                        View
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
          )}
        </div>
      </div>
    </div>
  )
}
