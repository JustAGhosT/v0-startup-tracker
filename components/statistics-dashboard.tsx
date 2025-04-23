"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Tables } from "@/lib/database.types"
import { CheckCircle2, HelpCircle, Calendar } from "lucide-react"
import { format, isAfter, addDays } from "date-fns"

// Import the Chart component from react-chartjs-2
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from "chart.js"
import { Bar, Pie } from "react-chartjs-2"

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement)

interface StatisticsDashboardProps {
  programs: Tables<"programs">[]
}

export function StatisticsDashboard({ programs = [] }: StatisticsDashboardProps) {
  const [categoryData, setCategoryData] = useState<any>({})
  const [statusData, setStatusData] = useState<any>({})
  const [timelineData, setTimelineData] = useState<any>({})

  useEffect(() => {
    // Process data for category chart
    const categoryCount: Record<string, number> = {
      CLOUD_CREDITS: 0,
      ACCELERATOR: 0,
      INCUBATOR: 0,
      GRANT: 0,
      VENTURE: 0,
    }

    // Process data for status chart
    const statusCount: Record<string, number> = {
      NOT_STARTED: 0,
      IN_PROGRESS: 0,
      SUBMITTED: 0,
      ACCEPTED: 0,
      REJECTED: 0,
    }

    // Count programs by category and status
    programs.forEach((program) => {
      if (program.category in categoryCount) {
        categoryCount[program.category]++
      }

      if (program.status in statusCount) {
        statusCount[program.status]++
      }
    })

    // Prepare data for category chart
    setCategoryData({
      labels: ["Cloud Credits", "Accelerator", "Incubator", "Grant", "Venture"],
      datasets: [
        {
          label: "Programs by Category",
          data: [
            categoryCount.CLOUD_CREDITS,
            categoryCount.ACCELERATOR,
            categoryCount.INCUBATOR,
            categoryCount.GRANT,
            categoryCount.VENTURE,
          ],
          backgroundColor: [
            "rgba(54, 162, 235, 0.6)",
            "rgba(153, 102, 255, 0.6)",
            "rgba(255, 99, 132, 0.6)",
            "rgba(75, 192, 192, 0.6)",
            "rgba(255, 159, 64, 0.6)",
          ],
          borderColor: [
            "rgba(54, 162, 235, 1)",
            "rgba(153, 102, 255, 1)",
            "rgba(255, 99, 132, 1)",
            "rgba(75, 192, 192, 1)",
            "rgba(255, 159, 64, 1)",
          ],
          borderWidth: 1,
        },
      ],
    })

    // Prepare data for status chart
    setStatusData({
      labels: ["Not Started", "In Progress", "Submitted", "Accepted", "Rejected"],
      datasets: [
        {
          label: "Application Status",
          data: [
            statusCount.NOT_STARTED,
            statusCount.IN_PROGRESS,
            statusCount.SUBMITTED,
            statusCount.ACCEPTED,
            statusCount.REJECTED,
          ],
          backgroundColor: [
            "rgba(201, 203, 207, 0.6)",
            "rgba(255, 159, 64, 0.6)",
            "rgba(54, 162, 235, 0.6)",
            "rgba(75, 192, 192, 0.6)",
            "rgba(255, 99, 132, 0.6)",
          ],
          borderColor: [
            "rgba(201, 203, 207, 1)",
            "rgba(255, 159, 64, 1)",
            "rgba(54, 162, 235, 1)",
            "rgba(75, 192, 192, 1)",
            "rgba(255, 99, 132, 1)",
          ],
          borderWidth: 1,
        },
      ],
    })

    // Create timeline data for upcoming deadlines
    const today = new Date()
    const next90Days = addDays(today, 90)

    // Filter programs with deadlines in the next 90 days
    const upcomingDeadlines = programs
      .filter(
        (program) =>
          program.deadline &&
          isAfter(new Date(program.deadline), today) &&
          !isAfter(new Date(program.deadline), next90Days),
      )
      .sort((a, b) => new Date(a.deadline!).getTime() - new Date(b.deadline!).getTime())

    // Prepare timeline data
    setTimelineData({
      labels: upcomingDeadlines.map((program) => program.name),
      datasets: [
        {
          label: "Days Until Deadline",
          data: upcomingDeadlines.map((program) => {
            const deadlineDate = new Date(program.deadline!)
            const diffTime = Math.abs(deadlineDate.getTime() - today.getTime())
            return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
          }),
          backgroundColor: "rgba(75, 192, 192, 0.6)",
          borderColor: "rgba(75, 192, 192, 1)",
          borderWidth: 1,
        },
      ],
    })
  }, [programs])

  // Calculate metrics
  const totalPrograms = programs.length
  const enrolledPrograms = programs.filter((program) => program.status === "ACCEPTED").length
  const pendingPrograms = programs.filter((program) => program.status === "SUBMITTED").length
  const acceptanceRate = totalPrograms > 0 ? Math.round((enrolledPrograms / totalPrograms) * 100) : 0

  // Find upcoming deadlines
  const today = new Date()
  const upcomingDeadlines = programs
    .filter((program) => program.deadline && isAfter(new Date(program.deadline), today))
    .sort((a, b) => new Date(a.deadline!).getTime() - new Date(b.deadline!).getTime())
    .slice(0, 3)

  return (
    <div className="space-y-6">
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
            <div className="text-2xl font-bold">{totalPrograms}</div>
            <p className="text-xs text-muted-foreground">Tracking {totalPrograms} startup programs</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Enrolled Programs</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{enrolledPrograms}</div>
            <p className="text-xs text-muted-foreground">{enrolledPrograms} programs with accepted status</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Applications</CardTitle>
            <HelpCircle className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingPrograms}</div>
            <p className="text-xs text-muted-foreground">{pendingPrograms} applications awaiting decision</p>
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
            <div className="text-2xl font-bold">{acceptanceRate}%</div>
            <p className="text-xs text-muted-foreground">
              {enrolledPrograms} accepted out of {totalPrograms} applications
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Programs by Category</CardTitle>
            <CardDescription>Distribution of programs across different categories</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            {Object.keys(categoryData).length > 0 ? (
              <Bar data={categoryData} height={300} options={{ maintainAspectRatio: false }} />
            ) : (
              <div className="flex h-[300px] items-center justify-center">
                <p className="text-muted-foreground">No program data available</p>
              </div>
            )}
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Application Status</CardTitle>
            <CardDescription>Current status of all program applications</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            {Object.keys(statusData).length > 0 ? (
              <Pie data={statusData} width={300} height={300} options={{ maintainAspectRatio: false }} />
            ) : (
              <div className="flex h-[300px] items-center justify-center">
                <p className="text-muted-foreground">No program data available</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Upcoming Deadlines</CardTitle>
            <CardDescription>Programs with approaching application deadlines</CardDescription>
          </CardHeader>
          <CardContent>
            {upcomingDeadlines.length > 0 ? (
              <div className="space-y-4">
                {upcomingDeadlines.map((program) => (
                  <div key={program.id} className="flex items-center">
                    <div className="mr-4 flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                      <Calendar className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">{program.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {format(new Date(program.deadline!), "MMMM d, yyyy")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No upcoming deadlines in the next 90 days.</p>
            )}
          </CardContent>
        </Card>
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Days Until Deadline</CardTitle>
            <CardDescription>Timeline of upcoming application deadlines</CardDescription>
          </CardHeader>
          <CardContent>
            {Object.keys(timelineData).length > 0 && timelineData.labels && timelineData.labels.length > 0 ? (
              <Bar
                data={timelineData}
                height={300}
                options={{
                  maintainAspectRatio: false,
                  indexAxis: "y",
                  scales: {
                    x: {
                      title: {
                        display: true,
                        text: "Days Remaining",
                      },
                    },
                  },
                }}
              />
            ) : (
              <div className="flex h-[300px] items-center justify-center">
                <p className="text-muted-foreground">No upcoming deadlines to display.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
