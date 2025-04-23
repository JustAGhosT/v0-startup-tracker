"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Filter } from "lucide-react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

interface ProgramCalendarFiltersProps {
  onFilterChange: (type: "categories" | "statuses", values: string[]) => void
  selectedCategories: string[]
  selectedStatuses: string[]
}

export function ProgramCalendarFilters({
  onFilterChange,
  selectedCategories,
  selectedStatuses,
}: ProgramCalendarFiltersProps) {
  const [isOpen, setIsOpen] = useState(false)

  const categories = [
    { id: "CLOUD_CREDITS", label: "Cloud Credits" },
    { id: "ACCELERATOR", label: "Accelerator" },
    { id: "INCUBATOR", label: "Incubator" },
    { id: "GRANT", label: "Grant" },
    { id: "VENTURE", label: "Venture" },
  ]

  const statuses = [
    { id: "NOT_STARTED", label: "Not Started" },
    { id: "IN_PROGRESS", label: "In Progress" },
    { id: "SUBMITTED", label: "Submitted" },
    { id: "ACCEPTED", label: "Accepted" },
    { id: "REJECTED", label: "Rejected" },
  ]

  const handleCategoryChange = (categoryId: string) => {
    const updatedCategories = selectedCategories.includes(categoryId)
      ? selectedCategories.filter((id) => id !== categoryId)
      : [...selectedCategories, categoryId]

    onFilterChange("categories", updatedCategories)
  }

  const handleStatusChange = (statusId: string) => {
    const updatedStatuses = selectedStatuses.includes(statusId)
      ? selectedStatuses.filter((id) => id !== statusId)
      : [...selectedStatuses, statusId]

    onFilterChange("statuses", updatedStatuses)
  }

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CollapsibleTrigger asChild>
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Filters
              {(selectedCategories.length > 0 || selectedStatuses.length > 0) && (
                <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                  {selectedCategories.length + selectedStatuses.length}
                </span>
              )}
            </Button>
          </CollapsibleTrigger>
          {(selectedCategories.length > 0 || selectedStatuses.length > 0) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                onFilterChange("categories", [])
                onFilterChange("statuses", [])
              }}
            >
              Clear filters
            </Button>
          )}
        </div>
      </div>
      <CollapsibleContent className="mt-2">
        <Card>
          <CardContent className="p-4">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="mb-4 text-sm font-medium">Categories</h3>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((category) => (
                    <div key={category.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`category-${category.id}`}
                        checked={selectedCategories.includes(category.id)}
                        onCheckedChange={() => handleCategoryChange(category.id)}
                      />
                      <Label htmlFor={`category-${category.id}`} className="text-sm">
                        {category.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-4 text-sm font-medium">Status</h3>
                <div className="grid grid-cols-2 gap-2">
                  {statuses.map((status) => (
                    <div key={status.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`status-${status.id}`}
                        checked={selectedStatuses.includes(status.id)}
                        onCheckedChange={() => handleStatusChange(status.id)}
                      />
                      <Label htmlFor={`status-${status.id}`} className="text-sm">
                        {status.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </CollapsibleContent>
    </Collapsible>
  )
}
