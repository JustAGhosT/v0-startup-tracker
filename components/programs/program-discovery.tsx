"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/components/ui/use-toast"
import type { Tables } from "@/lib/database.types"
import { searchStartupPrograms, type StartupProgram } from "@/lib/deep-infra"
import { Loader2, Search, ExternalLink, Plus } from "lucide-react"

interface ProgramDiscoveryProps {
  teams: Tables<"teams">[]
}

export function ProgramDiscovery({ teams }: ProgramDiscoveryProps) {
  const [query, setQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [results, setResults] = useState<StartupProgram[]>([])
  const [selectedTeam, setSelectedTeam] = useState(teams[0]?.id || "")
  const router = useRouter()
  const { toast } = useToast()
  const supabase = createClient()

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!query.trim()) return

    setIsSearching(true)
    setResults([])

    try {
      const programs = await searchStartupPrograms(query)
      setResults(programs)
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to search for programs. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSearching(false)
    }
  }

  const handleAddProgram = async (program: StartupProgram) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        throw new Error("You must be logged in to add a program")
      }

      const { error } = await supabase.from("programs").insert({
        team_id: selectedTeam,
        name: program.name,
        provider: program.provider,
        description: program.description,
        category: program.category,
        benefits: program.benefits,
        application_url: program.applicationUrl,
        deadline: program.deadline ? new Date(program.deadline).toISOString() : null,
        status: "NOT_STARTED",
        created_by: user.id,
      })

      if (error) {
        throw error
      }

      toast({
        title: "Program added",
        description: `${program.name} has been added to your programs.`,
      })

      router.refresh()
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to add program. Please try again.",
        variant: "destructive",
      })
    }
  }

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case "CLOUD_CREDITS":
        return (
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            Cloud Credits
          </Badge>
        )
      case "ACCELERATOR":
        return (
          <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
            Accelerator
          </Badge>
        )
      case "INCUBATOR":
        return (
          <Badge variant="outline" className="bg-pink-50 text-pink-700 border-pink-200">
            Incubator
          </Badge>
        )
      case "GRANT":
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            Grant
          </Badge>
        )
      case "VENTURE":
        return (
          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
            Venture
          </Badge>
        )
      default:
        return <Badge variant="outline">Other</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Search for Startup Programs</CardTitle>
          <CardDescription>
            Use AI to find relevant startup programs, accelerators, grants, and resources
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="e.g., AI startups in healthcare, cloud credits for SaaS companies..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                disabled={isSearching}
              />
            </div>
            <div>
              <Select value={selectedTeam} onValueChange={setSelectedTeam} disabled={isSearching}>
                <SelectTrigger className="w-[180px]">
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
            <Button type="submit" disabled={isSearching || !query.trim()}>
              {isSearching ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="mr-2 h-4 w-4" />
                  Search
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {isSearching && (
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
          <p className="text-muted-foreground">Searching for programs...</p>
        </div>
      )}

      {!isSearching && results.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Search Results</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {results.map((program, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{program.name}</CardTitle>
                      <CardDescription>{program.provider}</CardDescription>
                    </div>
                    {getCategoryBadge(program.category)}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm mb-4">{program.description}</p>
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Benefits:</h4>
                    <p className="text-sm text-muted-foreground">{program.benefits}</p>
                  </div>
                  {program.deadline && (
                    <div className="mt-2">
                      <p className="text-sm">
                        <span className="font-medium">Deadline:</span> {new Date(program.deadline).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex justify-between">
                  {program.applicationUrl && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={program.applicationUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Visit Website
                      </a>
                    </Button>
                  )}
                  <Button size="sm" onClick={() => handleAddProgram(program)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Program
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      )}

      {!isSearching && query && results.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No programs found. Try a different search query.</p>
        </div>
      )}
    </div>
  )
}
