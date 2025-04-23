"use client"

import React from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import type { ProgramCategory, ApplicationStatus } from "@/lib/types"

interface FilterDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  activeFilters: {
    categories: ProgramCategory[]
    statuses: ApplicationStatus[]
  }
  onApplyFilters: (categories: ProgramCategory[], statuses: ApplicationStatus[]) => void
}

export function FilterDialog({ open, onOpenChange, activeFilters, onApplyFilters }: FilterDialogProps) {
  const [selectedCategories, setSelectedCategories] = React.useState<ProgramCategory[]>(activeFilters.categories)

  const [selectedStatuses, setSelectedStatuses] = React.useState<ApplicationStatus[]>(activeFilters.statuses)

  React.useEffect(() => {
    setSelectedCategories(activeFilters.categories)
    setSelectedStatuses(activeFilters.statuses)
  }, [activeFilters, open])

  const handleCategoryChange = (category: ProgramCategory, checked: boolean) => {
    if (checked) {
      setSelectedCategories([...selectedCategories, category])
    } else {
      setSelectedCategories(selectedCategories.filter((c) => c !== category))
    }
  }

  const handleStatusChange = (status: ApplicationStatus, checked: boolean) => {
    if (checked) {
      setSelectedStatuses([...selectedStatuses, status])
    } else {
      setSelectedStatuses(selectedStatuses.filter((s) => s !== status))
    }
  }

  const handleApply = () => {
    onApplyFilters(selectedCategories, selectedStatuses)
  }

  const handleReset = () => {
    setSelectedCategories([])
    setSelectedStatuses([])
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Filter Programs</DialogTitle>
          <DialogDescription>Select filters to narrow down your program list.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Program Categories</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="category-cloud"
                  checked={selectedCategories.includes("CLOUD_CREDITS")}
                  onCheckedChange={(checked) => handleCategoryChange("CLOUD_CREDITS", checked as boolean)}
                />
                <Label htmlFor="category-cloud">Cloud Credits</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="category-accelerator"
                  checked={selectedCategories.includes("ACCELERATOR")}
                  onCheckedChange={(checked) => handleCategoryChange("ACCELERATOR", checked as boolean)}
                />
                <Label htmlFor="category-accelerator">Accelerator</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="category-incubator"
                  checked={selectedCategories.includes("INCUBATOR")}
                  onCheckedChange={(checked) => handleCategoryChange("INCUBATOR", checked as boolean)}
                />
                <Label htmlFor="category-incubator">Incubator</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="category-grant"
                  checked={selectedCategories.includes("GRANT")}
                  onCheckedChange={(checked) => handleCategoryChange("GRANT", checked as boolean)}
                />
                <Label htmlFor="category-grant">Grant</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="category-venture"
                  checked={selectedCategories.includes("VENTURE")}
                  onCheckedChange={(checked) => handleCategoryChange("VENTURE", checked as boolean)}
                />
                <Label htmlFor="category-venture">Venture</Label>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-medium">Application Status</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="status-not-started"
                  checked={selectedStatuses.includes("NOT_STARTED")}
                  onCheckedChange={(checked) => handleStatusChange("NOT_STARTED", checked as boolean)}
                />
                <Label htmlFor="status-not-started">Not Started</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="status-in-progress"
                  checked={selectedStatuses.includes("IN_PROGRESS")}
                  onCheckedChange={(checked) => handleStatusChange("IN_PROGRESS", checked as boolean)}
                />
                <Label htmlFor="status-in-progress">In Progress</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="status-submitted"
                  checked={selectedStatuses.includes("SUBMITTED")}
                  onCheckedChange={(checked) => handleStatusChange("SUBMITTED", checked as boolean)}
                />
                <Label htmlFor="status-submitted">Submitted</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="status-accepted"
                  checked={selectedStatuses.includes("ACCEPTED")}
                  onCheckedChange={(checked) => handleStatusChange("ACCEPTED", checked as boolean)}
                />
                <Label htmlFor="status-accepted">Accepted</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="status-rejected"
                  checked={selectedStatuses.includes("REJECTED")}
                  onCheckedChange={(checked) => handleStatusChange("REJECTED", checked as boolean)}
                />
                <Label htmlFor="status-rejected">Rejected</Label>
              </div>
            </div>
          </div>
        </div>
        <DialogFooter className="flex justify-between sm:justify-between">
          <Button type="button" variant="outline" onClick={handleReset}>
            Reset Filters
          </Button>
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="button" onClick={handleApply}>
              Apply Filters
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
