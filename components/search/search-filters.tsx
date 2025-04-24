"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Filter, ChevronDown, ChevronUp } from "lucide-react"

interface SearchFiltersProps {
  filters: {
    category: string[]
    deadline: "upcoming" | "past" | "none" | "all"
    fundingMin?: number
    fundingMax?: number
  }
  onFiltersChange: (filters: SearchFiltersProps["filters"]) => void
}

export function SearchFilters({ filters, onFiltersChange }: SearchFiltersProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [fundingRange, setFundingRange] = useState<[number, number]>([
    filters.fundingMin || 0,
    filters.fundingMax || 1000000,
  ])

  const categories = [
    { id: "CLOUD_CREDITS", label: "Cloud Credits" },
    { id: "ACCELERATOR", label: "Accelerator" },
    { id: "INCUBATOR", label: "Incubator" },
    { id: "GRANT", label: "Grant" },
    { id: "VENTURE", label: "Venture" },
  ]

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    const updatedCategories = checked
      ? [...filters.category, categoryId]
      : filters.category.filter((id) => id !== categoryId)

    onFiltersChange({
      ...filters,
      category: updatedCategories,
    })
  }

  const handleDeadlineChange = (value: string) => {
    onFiltersChange({
      ...filters,
      deadline: value as "upcoming" | "past" | "none" | "all",
    })
  }

  const handleFundingRangeChange = (value: number[]) => {
    setFundingRange([value[0], value[1]])
  }

  const handleFundingRangeCommit = () => {
    onFiltersChange({
      ...filters,
      fundingMin: fundingRange[0],
      fundingMax: fundingRange[1],
    })
  }

  const handleReset = () => {
    setFundingRange([0, 1000000])
    onFiltersChange({
      category: [],
      deadline: "all",
      fundingMin: undefined,
      fundingMax: undefined,
    })
  }

  const hasActiveFilters =
    filters.category.length > 0 ||
    filters.deadline !== "all" ||
    filters.fundingMin !== undefined ||
    filters.fundingMax !== undefined

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <div className="flex items-center justify-between mb-2">
        <CollapsibleTrigger asChild>
          <Button variant="outline" size="sm" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            <span>Advanced Filters</span>
            {hasActiveFilters && (
              <span className="ml-1 rounded-full bg-primary w-5 h-5 text-xs flex items-center justify-center text-primary-foreground">
                {filters.category.length +
                  (filters.deadline !== "all" ? 1 : 0) +
                  (filters.fundingMin !== undefined || filters.fundingMax !== undefined ? 1 : 0)}
              </span>
            )}
            {isOpen ? <ChevronUp className="h-4 w-4 ml-2" /> : <ChevronDown className="h-4 w-4 ml-2" />}
          </Button>
        </CollapsibleTrigger>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={handleReset}>
            Reset filters
          </Button>
        )}
      </div>
      <CollapsibleContent>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Filter Search Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="mb-4 text-sm font-medium">Program Categories</h3>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((category) => (
                    <div key={category.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`category-${category.id}`}
                        checked={filters.category.includes(category.id)}
                        onCheckedChange={(checked) => handleCategoryChange(category.id, checked as boolean)}
                      />
                      <Label htmlFor={`category-${category.id}`} className="text-sm">
                        {category.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-4 text-sm font-medium">Application Deadlines</h3>
                <RadioGroup value={filters.deadline} onValueChange={handleDeadlineChange} className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="all" id="deadline-all" />
                    <Label htmlFor="deadline-all" className="text-sm">
                      All deadlines
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="upcoming" id="deadline-upcoming" />
                    <Label htmlFor="deadline-upcoming" className="text-sm">
                      Upcoming deadlines
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="past" id="deadline-past" />
                    <Label htmlFor="deadline-past" className="text-sm">
                      Past deadlines
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="none" id="deadline-none" />
                    <Label htmlFor="deadline-none" className="text-sm">
                      No deadline specified
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="sm:col-span-2">
                <h3 className="mb-4 text-sm font-medium">Funding Amount (USD)</h3>
                <div className="px-2">
                  <Slider
                    defaultValue={[fundingRange[0], fundingRange[1]]}
                    max={1000000}
                    step={10000}
                    value={[fundingRange[0], fundingRange[1]]}
                    onValueChange={handleFundingRangeChange}
                    onValueCommit={handleFundingRangeCommit}
                    className="mb-6"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <div>${fundingRange[0].toLocaleString()}</div>
                    <div>${fundingRange[1].toLocaleString()}</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </CollapsibleContent>
    </Collapsible>
  )
}
