"use client"

import { useState, useEffect } from "react"
import { format } from "date-fns"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Skeleton } from "@/components/ui/skeleton"
import { Share2, Filter, Users } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useToast } from "@/components/ui/use-toast"
import type { SharedSearch } from "@/lib/types"

interface SharedSearchesProps {
  teamId: string
  onSelectSearch: (search: SharedSearch) => void
}

export function SharedSearches({ teamId, onSelectSearch }: SharedSearchesProps) {
  const [sharedSearches, setSharedSearches] = useState<SharedSearch[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [userProfiles, setUserProfiles] = useState<Record<string, { full_name?: string; email?: string }>>({})
  const { toast } = useToast()
  const supabase = createClient()

  useEffect(() => {
    async function loadSharedSearches() {
      if (!teamId) return

      setIsLoading(true)
      try {
        // Get shared searches for this team
        const { data: searches, error } = await supabase
          .from("shared_searches")
          .select("*")
          .eq("team_id", teamId)
          .order("created_at", { ascending: false })

        if (error) throw error

        if (searches && searches.length > 0) {
          setSharedSearches(searches as SharedSearch[])

          // Get unique user IDs
          const userIds = [...new Set(searches.map((search) => search.user_id))]

          // Fetch user profiles
          const { data: profiles, error: profilesError } = await supabase
            .from("profiles")
            .select("id, full_name, email")
            .in("id", userIds)

          if (profilesError) throw profilesError

          // Create a map of user profiles
          const profileMap: Record<string, { full_name?: string; email?: string }> = {}
          profiles?.forEach((profile) => {
            profileMap[profile.id] = {
              full_name: profile.full_name || undefined,
              email: profile.email,
            }
          })

          setUserProfiles(profileMap)
        } else {
          setSharedSearches([])
        }
      } catch (error: any) {
        console.error("Error loading shared searches:", error)
        toast({
          title: "Error",
          description: "Failed to load shared searches. Please try again.",
          variant: "destructive",
        })
      } finally {
        setIsLoading(false)
      }
    }

    loadSharedSearches()
  }, [teamId, supabase, toast])

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Share2 className="h-5 w-5" />
            <span>Team Shared Searches</span>
          </CardTitle>
          <CardDescription>Searches shared by your team members</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="p-4 space-y-4">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (sharedSearches.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Share2 className="h-5 w-5" />
            <span>Team Shared Searches</span>
          </CardTitle>
          <CardDescription>Searches shared by your team members</CardDescription>
        </CardHeader>
        <CardContent className="text-center py-8 text-muted-foreground">
          <p>No shared searches yet</p>
          <p className="text-sm mt-2">When team members share searches, they will appear here.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <Share2 className="h-5 w-5" />
          <span>Team Shared Searches</span>
        </CardTitle>
        <CardDescription>Searches shared by your team members</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[400px]">
          <div className="px-4 py-2">
            {sharedSearches.map((search) => (
              <div
                key={search.id}
                className="py-3 border-b last:border-0 cursor-pointer hover:bg-muted/50 px-2 rounded-md"
                onClick={() => onSelectSearch(search)}
              >
                <div className="flex justify-between items-start mb-1">
                  <div className="font-medium">{search.name || `Search for "${search.query}"`}</div>
                  <div className="text-xs text-muted-foreground">
                    {format(new Date(search.created_at), "MMM d, h:mm a")}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground mb-2 line-clamp-2">
                  {search.description || `Query: ${search.query}`}
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {search.provider}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{search.results.length} results</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {userProfiles[search.user_id]?.full_name ||
                          userProfiles[search.user_id]?.email ||
                          "Team member"}
                      </span>
                    </div>
                    {search.filters && Object.keys(search.filters).length > 0 && (
                      <Filter className="h-3 w-3 text-muted-foreground" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
