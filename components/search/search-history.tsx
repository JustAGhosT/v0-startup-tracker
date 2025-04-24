"use client"

import { useState, useEffect } from "react"
import { format } from "date-fns"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Trash2, Clock, Search, Filter } from "lucide-react"
import { getSearchHistory, clearSearchHistory, type SearchHistoryItem } from "@/lib/search-cache"

interface SearchHistoryProps {
  onSelectQuery: (query: string, filters?: any) => void
}

export function SearchHistory({ onSelectQuery }: SearchHistoryProps) {
  const [history, setHistory] = useState<SearchHistoryItem[]>([])

  useEffect(() => {
    // Load search history
    setHistory(getSearchHistory())

    // Set up event listener for history changes
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "startup-tracker:search-history") {
        setHistory(getSearchHistory())
      }
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const handleClearHistory = () => {
    clearSearchHistory()
    setHistory([])
  }

  if (history.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            <span>Search History</span>
          </CardTitle>
          <CardDescription>Your previous searches will appear here</CardDescription>
        </CardHeader>
        <CardContent className="text-center py-8 text-muted-foreground">
          <p>No search history yet</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            <span>Search History</span>
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={handleClearHistory}>
            <Trash2 className="h-4 w-4 mr-2" />
            Clear
          </Button>
        </div>
        <CardDescription>Your recent searches</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[300px]">
          <div className="px-4 py-2">
            {history.map((item, index) => (
              <div
                key={index}
                className="py-2 border-b last:border-0 cursor-pointer hover:bg-muted/50 px-2 rounded-md"
                onClick={() => onSelectQuery(item.query, item.filters)}
              >
                <div className="flex justify-between items-start mb-1">
                  <div className="font-medium truncate max-w-[70%]">{item.query}</div>
                  <div className="text-xs text-muted-foreground">
                    {format(new Date(item.timestamp), "MMM d, h:mm a")}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {item.provider}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{item.resultCount} results</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {item.filters && Object.keys(item.filters).length > 0 && (
                      <Filter className="h-3 w-3 text-muted-foreground" />
                    )}
                    <Search className="h-3 w-3 text-muted-foreground" />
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
