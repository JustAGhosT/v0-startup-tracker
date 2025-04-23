"use client"

import { useState } from "react"
import { Search, Plus, Filter, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { ProgramTable } from "@/components/program-table"
import { AddProgramDialog } from "@/components/add-program-dialog"
import { FilterDialog } from "@/components/filter-dialog"
import type { Program, ProgramCategory, ApplicationStatus } from "@/lib/types"
import { initialPrograms } from "@/lib/data"

export function ProgramDashboard() {
  const [programs, setPrograms] = useState<Program[]>(initialPrograms)
  const [searchQuery, setSearchQuery] = useState("")
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [showFilterDialog, setShowFilterDialog] = useState(false)
  const [activeCategory, setActiveCategory] = useState<"ALL" | ProgramCategory>("ALL")
  const [showEnrolledOnly, setShowEnrolledOnly] = useState(true)
  const [activeFilters, setActiveFilters] = useState<{
    categories: ProgramCategory[]
    statuses: ApplicationStatus[]
  }>({
    categories: [],
    statuses: [],
  })
  const [sortConfig, setSortConfig] = useState<{
    key: keyof Program
    direction: "asc" | "desc"
  } | null>(null)

  const handleAddProgram = (program: Program) => {
    setPrograms([...programs, program])
    setShowAddDialog(false)
  }

  const handleUpdateProgram = (updatedProgram: Program) => {
    setPrograms(programs.map((p) => (p.id === updatedProgram.id ? updatedProgram : p)))
  }

  const handleDeleteProgram = (id: string) => {
    setPrograms(programs.filter((p) => p.id !== id))
  }

  const handleApplyFilters = (categories: ProgramCategory[], statuses: ApplicationStatus[]) => {
    setActiveFilters({ categories, statuses })
    setShowFilterDialog(false)
  }

  const handleSort = (key: keyof Program) => {
    let direction: "asc" | "desc" = "asc"

    if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc"
    }

    setSortConfig({ key, direction })
  }

  const filteredPrograms = programs.filter((program) => {
    // Search filter
    const matchesSearch =
      program.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      program.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
      program.description.toLowerCase().includes(searchQuery.toLowerCase())

    // Category filter (from tabs)
    const matchesTabCategory = activeCategory === "ALL" || program.category === activeCategory

    // Additional category filters (from filter dialog)
    const matchesCategory = activeFilters.categories.length === 0 || activeFilters.categories.includes(program.category)

    // Status filter
    const matchesStatus = activeFilters.statuses.length === 0 || activeFilters.statuses.includes(program.status)

    // Enrolled only filter
    const matchesEnrolled = !showEnrolledOnly || program.status === "ACCEPTED"

    return matchesSearch && matchesTabCategory && matchesCategory && matchesStatus && matchesEnrolled
  })

  // Sort programs
  const sortedPrograms = [...filteredPrograms].sort((a, b) => {
    if (!sortConfig) return 0

    const { key, direction } = sortConfig

    if (a[key] < b[key]) return direction === "asc" ? -1 : 1
    if (a[key] > b[key]) return direction === "asc" ? 1 : -1
    return 0
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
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
          <Button variant="outline" className="flex-1 sm:flex-none" onClick={() => setShowFilterDialog(true)}>
            <Filter className="mr-2 h-4 w-4" />
            Filter
            {(activeFilters.categories.length > 0 || activeFilters.statuses.length > 0) && (
              <span className="ml-1 rounded-full bg-primary w-5 h-5 text-xs flex items-center justify-center text-primary-foreground">
                {activeFilters.categories.length + activeFilters.statuses.length}
              </span>
            )}
          </Button>
          <Button className="flex-1 sm:flex-none" onClick={() => setShowAddDialog(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Program
          </Button>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Switch id="enrolled-only" checked={showEnrolledOnly} onCheckedChange={setShowEnrolledOnly} />
        <Label htmlFor="enrolled-only" className="flex items-center">
          <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />
          Show enrolled programs only
        </Label>
      </div>

      <Tabs defaultValue="ALL" onValueChange={(value) => setActiveCategory(value as "ALL" | ProgramCategory)}>
        <TabsList className="mb-4 w-full flex flex-wrap h-auto">
          <TabsTrigger value="ALL">All Categories</TabsTrigger>
          <TabsTrigger value="CLOUD_CREDITS">Cloud Credits</TabsTrigger>
          <TabsTrigger value="ACCELERATOR">Accelerator</TabsTrigger>
          <TabsTrigger value="INCUBATOR">Incubator</TabsTrigger>
          <TabsTrigger value="GRANT">Grant</TabsTrigger>
          <TabsTrigger value="VENTURE">Venture</TabsTrigger>
        </TabsList>

        <TabsContent value="ALL" className="mt-0">
          <ProgramTable
            programs={sortedPrograms}
            onUpdateProgram={handleUpdateProgram}
            onDeleteProgram={handleDeleteProgram}
            sortConfig={sortConfig}
            onSort={handleSort}
          />
        </TabsContent>

        {/* The same table is used for all tabs, filtering is handled in the filteredPrograms logic */}
        <TabsContent value="CLOUD_CREDITS" className="mt-0">
          <ProgramTable
            programs={sortedPrograms}
            onUpdateProgram={handleUpdateProgram}
            onDeleteProgram={handleDeleteProgram}
            sortConfig={sortConfig}
            onSort={handleSort}
          />
        </TabsContent>

        <TabsContent value="ACCELERATOR" className="mt-0">
          <ProgramTable
            programs={sortedPrograms}
            onUpdateProgram={handleUpdateProgram}
            onDeleteProgram={handleDeleteProgram}
            sortConfig={sortConfig}
            onSort={handleSort}
          />
        </TabsContent>

        <TabsContent value="INCUBATOR" className="mt-0">
          <ProgramTable
            programs={sortedPrograms}
            onUpdateProgram={handleUpdateProgram}
            onDeleteProgram={handleDeleteProgram}
            sortConfig={sortConfig}
            onSort={handleSort}
          />
        </TabsContent>

        <TabsContent value="GRANT" className="mt-0">
          <ProgramTable
            programs={sortedPrograms}
            onUpdateProgram={handleUpdateProgram}
            onDeleteProgram={handleDeleteProgram}
            sortConfig={sortConfig}
            onSort={handleSort}
          />
        </TabsContent>

        <TabsContent value="VENTURE" className="mt-0">
          <ProgramTable
            programs={sortedPrograms}
            onUpdateProgram={handleUpdateProgram}
            onDeleteProgram={handleDeleteProgram}
            sortConfig={sortConfig}
            onSort={handleSort}
          />
        </TabsContent>
      </Tabs>

      <AddProgramDialog open={showAddDialog} onOpenChange={setShowAddDialog} onAddProgram={handleAddProgram} />

      <FilterDialog
        open={showFilterDialog}
        onOpenChange={setShowFilterDialog}
        activeFilters={activeFilters}
        onApplyFilters={handleApplyFilters}
      />
    </div>
  )
}
