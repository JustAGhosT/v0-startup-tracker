"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/ui/use-toast"
import { createClient } from "@/lib/supabase/client"
import { Share2, Loader2 } from "lucide-react"
import type { StartupProgram } from "@/lib/types"

interface ShareSearchDialogProps {
  teamId: string
  query: string
  provider: string
  filters?: any
  results: StartupProgram[]
}

export function ShareSearchDialog({ teamId, query, provider, filters, results }: ShareSearchDialogProps) {
  const [open, setOpen] = useState(false)
  const [isSharing, setIsSharing] = useState(false)
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const { toast } = useToast()
  const supabase = createClient()

  const handleShare = async () => {
    if (!query || results.length === 0) {
      toast({
        title: "Cannot share",
        description: "You need to perform a search first before sharing.",
        variant: "destructive",
      })
      return
    }

    setIsSharing(true)

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        throw new Error("You must be logged in to share a search")
      }

      // Save the search to the database
      const { error } = await supabase.from("shared_searches").insert({
        team_id: teamId,
        user_id: user.id,
        query,
        provider,
        filters,
        results,
        name: name || `Search for "${query.substring(0, 30)}${query.length > 30 ? "..." : ""}"`,
        description,
      })

      if (error) {
        throw error
      }

      toast({
        title: "Search shared",
        description: "Your search has been shared with your team.",
      })

      setOpen(false)
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to share search. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSharing(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" disabled={!query || results.length === 0}>
          <Share2 className="mr-2 h-4 w-4" />
          Share with Team
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Share Search with Team</DialogTitle>
          <DialogDescription>Share this search and its results with your team members.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="search-name">Search Name (Optional)</Label>
            <Input
              id="search-name"
              placeholder={`Search for "${query.substring(0, 30)}${query.length > 30 ? "..." : ""}"`}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="search-description">Description (Optional)</Label>
            <Textarea
              id="search-description"
              placeholder="Add notes about this search..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label>Search Details</Label>
            <div className="rounded-md bg-muted p-3 text-sm">
              <p>
                <strong>Query:</strong> {query}
              </p>
              <p>
                <strong>Provider:</strong> {provider}
              </p>
              <p>
                <strong>Results:</strong> {results.length} programs found
              </p>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleShare} disabled={isSharing}>
            {isSharing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sharing...
              </>
            ) : (
              "Share with Team"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
