"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Tables } from "@/lib/database.types"
import { ProgramTable } from "@/components/programs/program-table"
import { StatisticsDashboard } from "@/components/statistics-dashboard"

interface DashboardOverviewProps {
  programs: Tables<"programs">[]
  team: Tables<"teams">
}

export function DashboardOverview({ programs, team }: DashboardOverviewProps) {
  const [activeTab, setActiveTab] = useState("overview")

  // Make sure programs is always an array, even if it's undefined
  const safePrograms = programs || []

  const enrolledPrograms = safePrograms.filter((program) => program.status === "ACCEPTED")
  const pendingPrograms = safePrograms.filter((program) => program.status === "SUBMITTED")
  const upcomingDeadlines = safePrograms
    .filter((program) => program.deadline && new Date(program.deadline) > new Date())
    .sort((a, b) => new Date(a.deadline!).getTime() - new Date(b.deadline!).getTime())
    .slice(0, 3)

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">{team.name}</h2>
          <p className="text-muted-foreground">{team.description}</p>
        </div>
        <div className="flex gap-2">
          <Link href="/dashboard/programs/create">
            <Button>Add Program</Button>
          </Link>
          <Link href="/dashboard/discover">
            <Button variant="outline">Discover Programs</Button>
          </Link>
        </div>
      </div>

      <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="programs">Programs</TabsTrigger>
          <TabsTrigger value="statistics">Statistics</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Programs</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-muted-foreground"
                >
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{safePrograms.length}</div>
                <p className="text-xs text-muted-foreground">Tracking {safePrograms.length} startup programs</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Enrolled Programs</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-muted-foreground"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{enrolledPrograms.length}</div>
                <p className="text-xs text-muted-foreground">{enrolledPrograms.length} programs with accepted status</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Applications</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-muted-foreground"
                >
                  <rect width="20" height="14" x="2" y="5" rx="2" />
                  <path d="M2 10h20" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{pendingPrograms.length}</div>
                <p className="text-xs text-muted-foreground">{pendingPrograms.length} applications awaiting decision</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Acceptance Rate</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-muted-foreground"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {safePrograms.length > 0 ? Math.round((enrolledPrograms.length / safePrograms.length) * 100) : 0}%
                </div>
                <p className="text-xs text-muted-foreground">
                  {enrolledPrograms.length} accepted out of {safePrograms.length} applications
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Recent Programs</CardTitle>
                <CardDescription>Your most recently added programs</CardDescription>
              </CardHeader>
              <CardContent>
                {safePrograms.length > 0 ? (
                  <ProgramTable programs={safePrograms.slice(0, 5)} />
                ) : (
                  <p className="text-center py-4 text-muted-foreground">No programs added yet</p>
                )}
                <div className="mt-4 flex justify-end">
                  <Link href="/dashboard/programs">
                    <Button variant="outline" size="sm">
                      View all programs
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Upcoming Deadlines</CardTitle>
                <CardDescription>Programs with approaching application deadlines</CardDescription>
              </CardHeader>
              <CardContent>
                {upcomingDeadlines.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingDeadlines.map((program) => (
                      <div key={program.id} className="flex items-center">
                        <div className="mr-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            className="h-5 w-5 text-primary"
                          >
                            <path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14" />
                            <path d="M16.5 9.4 7.55 4.24" />
                            <polyline points="3.29 7 12 12 20.71 7" />
                            <line x1="12" x2="12" y1="22" y2="12" />
                            <circle cx="18.5" cy="15.5" r="2.5" />
                            <path d="M20.27 17.27 22 19" />
                          </svg>
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-medium leading-none">{program.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(program.deadline!).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center py-4 text-muted-foreground">No upcoming deadlines</p>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="programs">
          <Card>
            <CardHeader>
              <CardTitle>All Programs</CardTitle>
              <CardDescription>Manage all your startup program applications</CardDescription>
            </CardHeader>
            <CardContent>
              {safePrograms.length > 0 ? (
                <ProgramTable programs={safePrograms} />
              ) : (
                <div className="text-center py-8">
                  <h3 className="text-lg font-medium">No programs added yet</h3>
                  <p className="text-muted-foreground mb-4">Get started by adding your first program</p>
                  <Link href="/dashboard/programs/create">
                    <Button>Add Program</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="statistics">
          <Card>
            <CardHeader>
              <CardTitle>Program Statistics</CardTitle>
              <CardDescription>Analytics and insights about your program applications</CardDescription>
            </CardHeader>
            <CardContent>
              <StatisticsDashboard programs={safePrograms} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
