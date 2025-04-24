"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/components/ui/use-toast"
import type { Tables } from "@/lib/database.types"
import type { StartupProgram } from "@/lib/types"
import { Loader2, Search, ExternalLink, Plus, AlertCircle, Clock, History, Settings } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { SearchFilters } from "@/components/search/search-filters"
import { getSearchProviders, type SearchOptions } from "@/lib/search-providers"
import { cacheSearchResult, getCachedSearchResult, getSearchHistory, clearSearchHistory } from "@/lib/search-cache"
import { searchPrograms } from "@/lib/actions/search-actions"
import Image from "next/image"
import { ScrollArea } from "@/components/ui/scroll-area"

interface ProgramDiscoveryProps {
  teams: Tables<"teams">[]
}

export function ProgramDiscovery({ teams }: ProgramDiscoveryProps) {
  const [query, setQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [results, setResults] = useState<StartupProgram[]>([])
  const [selectedTeam, setSelectedTeam] = useState(teams[0]?.id || "")
  const [searchError, setSearchError] = useState<string | null>(null)
  const [selectedProviderId, setSelectedProviderId] = useState<string>("openai") // Default to OpenAI
  const [isCacheHit, setIsCacheHit] = useState(false)
  const [filters, setFilters] = useState<SearchOptions["filters"]>({
    category: [],
    deadline: "all",
  })
  const [providers, setProviders] = useState<any[]>([])
  const [searchHistory, setSearchHistory] = useState<any[]>([])
  const [showHistory, setShowHistory] = useState(false)

  const router = useRouter()
  const { toast } = useToast()
  const supabase = createClient()

  // Initialize providers and search history
  useEffect(() => {
    const initializeProviders = async () => {
      try {
        const availableProviders = getSearchProviders()

        // Check which providers are configured
        const providersWithStatus = await Promise.all(
          availableProviders.map(async (provider) => {
            const isConfigured = await provider.isConfigured()
            return { ...provider, isConfigured }
          }),
        )

        setProviders(providersWithStatus)

        // Set the first configured provider as default
        const configuredProvider = providersWithStatus.find((p) => p.isConfigured)
        if (configuredProvider) {
          setSelectedProviderId(configuredProvider.id)
        }
      } catch (error) {
        console.error("Error initializing providers:", error)
      }
    }

    const loadSearchHistory = () => {
      const history = getSearchHistory()
      setSearchHistory(history)
    }

    initializeProviders()
    loadSearchHistory()
  }, [])

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!query.trim()) return

    setIsSearching(true)
    setResults([])
    setSearchError(null)
    setIsCacheHit(false)
    setShowHistory(false)

    try {
      // Check cache first
      const cachedResult = getCachedSearchResult(query, filters)

      if (cachedResult && cachedResult.provider === selectedProviderId) {
        setResults(cachedResult.programs)
        setIsCacheHit(true)
        setIsSearching(false)
        return
      }

      // Use server action to perform the search
      const programs = await searchPrograms(selectedProviderId, { query, filters })

      // Cache the result
      cacheSearchResult({
        programs,
        provider: selectedProviderId,
        timestamp: Date.now(),
        query,
        filters,
      })

      if (programs.length === 0) {
        setSearchError("No matching programs found. Try a different search query or be more specific.")
      } else {
        setResults(programs)
      }

      // Refresh search history
      setSearchHistory(getSearchHistory())
    } catch (error: any) {
      // Check for API key configuration errors
      if (error.message?.includes("API key")) {
        setSearchError(error.message)
      } else {
        setSearchError(error.message || "Failed to search for programs. Please try again.")
      }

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

  const handleSelectFromHistory = (historyItem: any) => {
    setQuery(historyItem.query)
    if (historyItem.filters) {
      setFilters(historyItem.filters)
    }
    setShowHistory(false)

    // Trigger search automatically
    setTimeout(() => {
      const form = document.getElementById("search-form") as HTMLFormElement
      if (form) form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }))
    }, 100)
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
            Find relevant and current startup programs, accelerators, grants, and resources
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* AI Provider Selection */}
          <div className="bg-muted/50 p-4 rounded-lg">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-sm font-medium">AI Search Engine</h3>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-2 text-xs"
                onClick={() => setShowHistory(!showHistory)}
              >
                {showHistory ? <Settings className="h-4 w-4 mr-1" /> : <History className="h-4 w-4 mr-1" />}
                {showHistory ? "Settings" : "History"}
              </Button>
            </div>

            {showHistory ? (
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium">Recent Searches</h4>
                  {searchHistory.length > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 px-2 text-xs"
                      onClick={() => {
                        clearSearchHistory()
                        setSearchHistory([])
                      }}
                    >
                      Clear History
                    </Button>
                  )}
                </div>

                <ScrollArea className="h-[200px] rounded-md border">
                  {searchHistory.length === 0 ? (
                    <div className="p-4 text-center text-sm text-muted-foreground">No search history yet</div>
                  ) : (
                    <div className="p-2">
                      {searchHistory.map((item, index) => (
                        <div
                          key={index}
                          className="p-2 hover:bg-muted rounded-md cursor-pointer"
                          onClick={() => handleSelectFromHistory(item)}
                        >
                          <div className="font-medium text-sm">{item.query}</div>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-muted-foreground">
                              {new Date(item.timestamp).toLocaleString()}
                            </span>
                            <Badge variant="outline" className="text-xs">
                              {item.provider}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{item.resultCount} results</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </ScrollArea>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {providers.map((provider) => (
                  <div
                    key={provider.id}
                    className={`
                      flex items-center gap-2 p-2 rounded-md cursor-pointer border
                      ${selectedProviderId === provider.id ? "border-primary bg-primary/5" : "border-transparent hover:bg-muted/50"}
                      ${!provider.isConfigured ? "opacity-50" : ""}
                    `}
                    onClick={() => {
                      if (provider.isConfigured) {
                        setSelectedProviderId(provider.id)
                      } else {
                        toast({
                          title: "Provider not configured",
                          description: `Please set up the ${provider.name} API key in your environment variables.`,
                          variant: "destructive",
                        })
                      }
                    }}
                  >
                    <div className="h-8 w-8 rounded-md bg-background flex items-center justify-center">
                      <Image src={provider.icon || "/placeholder.svg"} alt={provider.name} width={24} height={24} />
                    </div>
                    <div>
                      <div className="font-medium text-sm">{provider.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {provider.description.split(" ").slice(0, 4).join(" ")}...
                      </div>
                    </div>
                    {!provider.isConfigured && (
                      <div className="absolute top-1 right-1">
                        <AlertCircle className="h-3 w-3 text-destructive" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <form id="search-form" onSubmit={handleSearch} className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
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
            </div>

            <div>
              <SearchFilters filters={filters} onFiltersChange={setFilters} />
            </div>
          </form>

          <div className="text-sm text-muted-foreground">
            <p>
              This search uses AI with web browsing capabilities to find current startup programs matching your query.
              Results include active programs with application details and benefits.
            </p>
          </div>
        </CardContent>
      </Card>

      {isSearching && (
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
          <p className="text-muted-foreground">Searching for programs...</p>
          <p className="text-xs text-muted-foreground mt-2">This may take up to 30 seconds</p>
        </div>
      )}

      {isCacheHit && !isSearching && results.length > 0 && (
        <Alert>
          <Clock className="h-4 w-4" />
          <AlertTitle>Using cached results</AlertTitle>
          <AlertDescription>
            These results were retrieved from cache. They were last updated within the past 24 hours.
          </AlertDescription>
        </Alert>
      )}

      {searchError && !isSearching && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{searchError}</AlertDescription>
        </Alert>
      )}

      {!isSearching && results.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Search Results</h2>
            <p className="text-sm text-muted-foreground">Found {results.length} programs</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {results.map((program, index) => (
              <Card key={index} className="flex flex-col">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{program.name}</CardTitle>
                      <CardDescription>{program.provider}</CardDescription>
                    </div>
                    {getCategoryBadge(program.category)}
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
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
                  {program.estimatedFunding && (
                    <div className="mt-2">
                      <p className="text-sm">
                        <span className="font-medium">Estimated Funding:</span> $
                        {program.estimatedFunding.toLocaleString()}
                      </p>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex justify-between pt-4 border-t">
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

      {!isSearching && query && results.length === 0 && !searchError && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No programs found. Try a different search query.</p>
        </div>
      )}
    </div>
  )
}
