"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/ui/use-toast"
import type { Tables } from "@/lib/database.types"
import { ProgramTable } from "@/components/programs/program-table"
import { Search, Plus, CheckCircle2 } from "lucide-react"

interface ProgramsPageProps {
  initialPrograms: Tables<"programs">[]
  teams: Tables<"teams">[]
  initialTeamId: string
}

export function ProgramsPage({ initialPrograms, teams, initialTeamId }: ProgramsPageProps) {
  const [programs, setPrograms] = useState<Tables<"programs">[]>(initialPrograms)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTeamId, setSelectedTeamId] = useState(initialTeamId)
  const [activeCategory, setActiveCategory] = useState<string>("ALL")
  const [showEnrolledOnly, setShowEnrolledOnly] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()
  const supabase = createClient()

  const handleTeamChange = async (teamId: string) => {
    setIsLoading(true)
    setSelectedTeamId(teamId)

    try {
      const { data, error } = await supabase
        .from("programs")
        .select("*")
        .eq("team_id", teamId)
        .order("created_at", { ascending: false })

      if (error) {
        throw error
      }

      setPrograms(data || [])
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to load programs. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Filter programs based on search, category, and enrolled status
  const filteredPrograms = programs.filter((program) => {
    // Search filter
    const matchesSearch =
      program.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      program.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (program.description && program.description.toLowerCase().includes(searchQuery.toLowerCase()))

    // Category filter (from tabs)
    const matchesTabCategory = activeCategory === "ALL" || program.category === activeCategory

    // Enrolled only filter
    const matchesEnrolled = !showEnrolledOnly || program.status === "ACCEPTED"

    return matchesSearch && matchesTabCategory && matchesEnrolled
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="w-full sm:w-auto">
          <Select value={selectedTeamId} onValueChange={handleTeamChange}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Select team" />
            </SelectTrigger>
            <SelectContent>
              {teams.map((team) => (
                <SelectItem key={team.id} value={team.id}>
                  {team.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            placeholder="Search programs..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Link href="/dashboard/programs/create">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Program
            </Button>
          </Link>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Switch id="enrolled-only" checked={showEnrolledOnly} onCheckedChange={setShowEnrolledOnly} />
        <Label htmlFor="enrolled-only" className="flex items-center">
          <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />
          Show enrolled programs only
        </Label>
      </div>

      <Tabs defaultValue="ALL" onValueChange={(value) => setActiveCategory(value)}>
        <TabsList className="mb-4 w-full flex flex-wrap h-auto">
          <TabsTrigger value="ALL">All Categories</TabsTrigger>
          <TabsTrigger value="CLOUD_CREDITS">Cloud Credits</TabsTrigger>
          <TabsTrigger value="ACCELERATOR">Accelerator</TabsTrigger>
          <TabsTrigger value="INCUBATOR">Incubator</TabsTrigger>
          <TabsTrigger value="GRANT">Grant</TabsTrigger>
          <TabsTrigger value="VENTURE">Venture</TabsTrigger>
        </TabsList>

        <TabsContent value="ALL" className="mt-0">
          <Card>
            <CardHeader>
              <CardTitle>All Programs</CardTitle>
              <CardDescription>
                {filteredPrograms.length} {filteredPrograms.length === 1 ? "program" : "programs"} found
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : (
                <ProgramTable programs={filteredPrograms} />
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* The same table is used for all tabs, filtering is handled in the filteredPrograms logic */}
        <TabsContent value="CLOUD_CREDITS">
          <Card>
            <CardHeader>
              <CardTitle>Cloud Credits Programs</CardTitle>
              <CardDescription>
                {filteredPrograms.length} {filteredPrograms.length === 1 ? "program" : "programs"} found
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : (
                <ProgramTable programs={filteredPrograms} />
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ACCELERATOR">
          <Card>
            <CardHeader>
              <CardTitle>Accelerator Programs</CardTitle>
              <CardDescription>
                {filteredPrograms.length} {filteredPrograms.length === 1 ? "program" : "programs"} found
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : (
                <ProgramTable programs={filteredPrograms} />
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="INCUBATOR">
          <Card>
            <CardHeader>
              <CardTitle>Incubator Programs</CardTitle>
              <CardDescription>
                {filteredPrograms.length} {filteredPrograms.length === 1 ? "program" : "programs"} found
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : (
                <ProgramTable programs={filteredPrograms} />
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="GRANT">
          <Card>
            <CardHeader>
              <CardTitle>Grant Programs</CardTitle>
              <CardDescription>
                {filteredPrograms.length} {filteredPrograms.length === 1 ? "program" : "programs"} found
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : (
                <ProgramTable programs={filteredPrograms} />
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="VENTURE">
          <Card>
            <CardHeader>
              <CardTitle>Venture Programs</CardTitle>
              <CardDescription>
                {filteredPrograms.length} {filteredPrograms.length === 1 ? "program" : "programs"} found
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : (
                <ProgramTable programs={filteredPrograms} />
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
